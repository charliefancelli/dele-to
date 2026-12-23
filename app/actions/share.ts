"use server"

import { createHash, randomUUID, randomBytes, scrypt, timingSafeEqual } from "crypto"
import { promisify } from "util"
import {
  storeData,
  getData,
  deleteData,
  consumeView,
  type ShareData,
} from "@/lib/share-storage"

// Logging utility
const DEBUG_ENABLED = process.env.DEBUG_ENABLED || false
const log = DEBUG_ENABLED ? console.log : () => {}
const logError = DEBUG_ENABLED ? console.error : () => {}
const logWarn = DEBUG_ENABLED ? console.warn : () => {}

const scryptAsync = promisify(scrypt) as (password: string, salt: Uint8Array, keyLength: number) => Promise<Buffer>
const PASSWORD_HASH_PREFIX = "scrypt"
const PASSWORD_KEY_LENGTH = 32

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  return a.length === b.length && timingSafeEqual(a, b)
}

// Format stocké : scrypt$<sel>$<dérivé>, sel aléatoire propre à chaque partage.
async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  const derived = await scryptAsync(password, new Uint8Array(salt), PASSWORD_KEY_LENGTH)
  return `${PASSWORD_HASH_PREFIX}$${salt.toString("base64url")}$${derived.toString("base64url")}`
}

async function verifyPassword(password: string, storedHash: string | undefined): Promise<boolean> {
  if (!storedHash || typeof password !== "string") return false

  const [scheme, salt, expected] = storedHash.split("$")
  if (scheme === PASSWORD_HASH_PREFIX && salt && expected) {
    const expectedBytes = new Uint8Array(Buffer.from(expected, "base64url"))
    const derived = await scryptAsync(password, new Uint8Array(Buffer.from(salt, "base64url")), expectedBytes.length)
    return constantTimeEqual(new Uint8Array(derived), expectedBytes)
  }

  // Ancien format (base64 du mot de passe et d'un sel global), encore présent
  // sur les partages créés avant ce changement. Ils expirent en 7 jours au plus :
  // cette branche pourra être retirée ensuite.
  const legacySalt = process.env.SALT || "default-salt-change-in-production"
  const legacyHash = Buffer.from(password + legacySalt).toString("base64")
  return constantTimeEqual(
    new Uint8Array(createHash("sha256").update(legacyHash).digest()),
    new Uint8Array(createHash("sha256").update(storedHash).digest()),
  )
}

function generateCapability(): string {
  return randomBytes(32).toString("base64url")
}

function hashCapability(capability: string): string {
  return createHash("sha256").update(capability).digest("base64url")
}

function verifyCapability(capability: string | undefined, expectedHash: string | undefined): boolean {
  if (!expectedHash) return true
  if (!capability || typeof capability !== "string") return false

  const actual = new Uint8Array(createHash("sha256").update(capability).digest())
  const expected = new Uint8Array(Buffer.from(expectedHash, "base64url"))
  return constantTimeEqual(actual, expected)
}

function generateShareId(linkType: string = "standard"): string {
  if (linkType === "shorter") {
    // Generate a shorter, URL-safe ID (8 characters)
    return randomBytes(6).toString('base64url')
  } else {
    // Use standard UUID for maximum security
    return randomUUID()
  }
}

function getExpirationTime(timeString: string): Date {
  const now = new Date()
  switch (timeString) {
    case "15m":
      return new Date(now.getTime() + 15 * 60 * 1000)
    case "1h":
      return new Date(now.getTime() + 60 * 60 * 1000)
    case "24h":
      return new Date(now.getTime() + 24 * 60 * 60 * 1000)
    case "7d":
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    default:
      return new Date(now.getTime() + 60 * 60 * 1000)
  }
}

export async function createSecureShare(data: {
  title: string
  encryptedContent: string
  iv: string
  expirationTime: string
  maxViews: number
  requirePassword: boolean
  password?: string
  linkType?: string
  readCapability?: string
}) {
  log("🚀 Creating secure share with data:", {
    title: data.title,
    hasContent: !!data.encryptedContent,
    hasIv: !!data.iv,
    expirationTime: data.expirationTime,
    maxViews: data.maxViews,
    requirePassword: data.requirePassword,
    linkType: data.linkType || "standard",
  })

  try {
    // Validate input data
    if (!data.encryptedContent || !data.iv) {
      logError("❌ Missing encrypted content or IV")
      return { success: false, error: "Contenu chiffré ou IV manquant" }
    }

    if (data.maxViews < 1 || data.maxViews > 100) {
      logError("❌ Invalid max views count:", data.maxViews)
      return { success: false, error: "Nombre maximal de lectures invalide" }
    }

    if (data.readCapability !== undefined && !/^[A-Za-z0-9_-]{43}$/.test(data.readCapability)) {
      return { success: false, error: "Capacité de lecture invalide" }
    }

    const id = generateShareId(data.linkType || "standard")
    const expiresAt = getExpirationTime(data.expirationTime)
    const now = new Date()

    log(`🆔 Generated ${data.linkType || "standard"} ID: ${id}`)
    log(`⏰ Expiration time: ${expiresAt.toISOString()}`)

    // Ensure expiration is in the future
    if (expiresAt <= now) {
      logError("❌ Invalid expiration time - in the past")
      return { success: false, error: "Durée d’expiration invalide" }
    }

    const readCapability = data.readCapability || generateCapability()
    const deleteCapability = generateCapability()

    const share: ShareData = {
      id,
      title: data.title || "",
      encryptedContent: data.encryptedContent,
      iv: data.iv,
      expiresAt: expiresAt.toISOString(),
      maxViews: data.maxViews,
      currentViews: 0,
      requirePassword: data.requirePassword,
      passwordHash: data.requirePassword && data.password ? await hashPassword(data.password) : undefined,
      readCapabilityHash: hashCapability(readCapability),
      deleteCapabilityHash: hashCapability(deleteCapability),
      createdAt: now.toISOString(),
    }

    // Calculate TTL in seconds
    const ttlSeconds = Math.floor((expiresAt.getTime() - now.getTime()) / 1000)
    log(`⏱️ Calculated TTL: ${ttlSeconds} seconds`)

    if (ttlSeconds <= 0) {
      logError("❌ Invalid TTL calculation:", ttlSeconds)
      return { success: false, error: "Calcul de la durée de vie (TTL) invalide" }
    }

    const key = `share:${id}`
    log(`🔑 Using storage key: ${key}`)

    const stored = await storeData(key, share, ttlSeconds)

    if (!stored) {
      logError("❌ Failed to store data in any storage system")
      return { success: false, error: "Impossible d’enregistrer le partage sécurisé" }
    }

    // Immediate verification - try to retrieve what we just stored
    log(`🔍 Verifying storage by retrieving key: ${key}`)
    const verification = await getData(key)
    if (verification && verification.id === id) {
      log(`✅ Storage verification successful for ID: ${id}`)
    } else {
      logError(`❌ Storage verification failed for ID: ${id}`)
      logError(`❌ Expected ID: ${id}, Got:`, verification?.id || "null")

      // Still return success since we stored it, but log the verification issue
      logWarn(`⚠️ Continuing despite verification failure - data may still be accessible`)
    }

    log(`🎉 Successfully created secure share with ID: ${id}`)
    return { success: true, id, readCapability, deleteCapability }
  } catch (error) {
    logError("❌ Error creating secure share:", error)
    return { success: false, error: "Impossible de créer le partage sécurisé" }
  }
}

export async function getSecureShare(id: string, password?: string, readCapability?: string) {
  log(`🔍 Getting secure share with ID: ${id}`)

  try {
    if (!id || typeof id !== "string") {
      logError("❌ Invalid share ID:", id)
      return { success: false, error: "Identifiant de partage invalide" }
    }

    const key = `share:${id}`
    log(`🔑 Looking for storage key: ${key}`)

    const share = await getData(key)

    if (!share) {
      logError(`❌ Share not found for ID: ${id}`)
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    if (!verifyCapability(readCapability, share.readCapabilityHash)) {
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    log(`✅ Found share: ${share.id}, views: ${share.currentViews}/${share.maxViews}`)

    // Check if max views reached
    if (share.currentViews >= share.maxViews) {
      log("⚠️ Max views reached, deleting share")
      await deleteData(key)
      return { success: false, error: "Ce partage a atteint son nombre maximal de lectures" }
    }

    // Check password if required
    if (share.requirePassword) {
      if (!password) {
        log("🔒 Password required but not provided")
        return { success: false, error: "Mot de passe requis" }
      }
      if (!(await verifyPassword(password, share.passwordHash))) {
        log("❌ Incorrect password provided")
        return { success: false, error: "Mot de passe incorrect" }
      }
    }

    // Consomme une lecture de façon atomique : deux lectures simultanées ne
    // peuvent pas dépasser la limite, et un partage supprimé entre-temps n'est
    // pas recréé. Si la suppression de la dernière lecture échoue, une erreur
    // est levée et le contenu n'est pas renvoyé.
    const consumed = await consumeView(key)

    if (consumed.status === "missing") {
      return { success: false, error: "Partage introuvable ou expiré" }
    }
    if (consumed.status === "exhausted") {
      return { success: false, error: "Ce partage a atteint son nombre maximal de lectures" }
    }

    const current = consumed.share
    log(`📈 View count is now: ${current.currentViews}/${current.maxViews}`)

    // Return encrypted data - decryption happens client-side
    return {
      success: true,
      data: {
        id: current.id,
        title: current.title,
        encryptedContent: current.encryptedContent,
        iv: current.iv,
        expiresAt: current.expiresAt,
        maxViews: current.maxViews,
        currentViews: current.currentViews,
        requirePassword: current.requirePassword,
      },
    }
  } catch (error) {
    logError("❌ Error getting secure share:", error)
    return { success: false, error: "Impossible de récupérer le partage sécurisé" }
  }
}

export async function getShareMetadata(id: string, readCapability?: string) {
  log(`📋 Getting metadata for share ID: ${id}`)

  try {
    if (!id || typeof id !== "string") {
      logError("❌ Invalid share ID for metadata:", id)
      return { success: false, error: "Identifiant de partage invalide" }
    }

    const key = `share:${id}`
    log(`🔑 Looking for metadata with storage key: ${key}`)

    const share = await getData(key)

    if (!share) {
      logError(`❌ Share metadata not found for ID: ${id}`)
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    if (!verifyCapability(readCapability, share.readCapabilityHash)) {
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    log(`✅ Found metadata for share: ${share.id}`)

    // Return only metadata (no encrypted content)
    return {
      success: true,
      data: {
        id: share.id,
        title: share.title,
        expiresAt: share.expiresAt,
        maxViews: share.maxViews,
        currentViews: share.currentViews,
        requirePassword: share.requirePassword,
      },
    }
  } catch (error) {
    logError("❌ Error getting share metadata:", error)
    return { success: false, error: "Impossible de récupérer les informations du partage" }
  }
}

export async function deleteSecureShare(id: string, deleteCapability: string) {
  try {
    if (!id || typeof id !== "string" || !deleteCapability || typeof deleteCapability !== "string") {
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    const key = `share:${id}`
    const share = await getData(key)

    if (!share?.deleteCapabilityHash || !verifyCapability(deleteCapability, share.deleteCapabilityHash)) {
      return { success: false, error: "Partage introuvable ou expiré" }
    }

    await deleteData(key)
    return { success: true }
  } catch (error) {
    logError("❌ Error deleting secure share:", error)
    return { success: false, error: "Impossible de supprimer le partage sécurisé" }
  }
}
