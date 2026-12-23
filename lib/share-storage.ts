import { writeFile, readFile, mkdir } from "fs/promises"
import { existsSync } from "fs"
import path from "path"

const DEBUG_ENABLED = process.env.DEBUG_ENABLED || false
const log = DEBUG_ENABLED ? console.log : () => {}
const logError = DEBUG_ENABLED ? console.error : () => {}

const STORAGE_DIR = path.join(process.cwd(), ".secure-shares")
const STORAGE_FILE = path.join(STORAGE_DIR, "shares.json")

export interface ShareData {
  id: string
  title: string
  encryptedContent: string
  iv: string
  expiresAt: string
  maxViews: number
  currentViews: number
  requirePassword: boolean
  passwordHash?: string
  readCapabilityHash?: string
  deleteCapabilityHash?: string
  createdAt: string
}

export type ConsumeResult =
  | { status: "ok"; share: ShareData }
  | { status: "missing" }
  | { status: "exhausted" }

interface FileStorage {
  [key: string]: {
    data: ShareData
    expiresAt: number
  }
}

// ─── Choix du stockage ─────────────────────────────────────────────────────
// Un seul stockage fait foi : Redis s'il est configuré, sinon le fichier local.
// Redis configuré mais injoignable est une erreur, jamais un repli silencieux
// sur le fichier : un partage supprimé ou épuisé ne doit pas pouvoir y survivre.

function redisCredentials(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_URL

  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN

  return url && token ? { url, token } : null
}

let redis: any = null

/**
 * Renvoie le client Redis, ou `null` si Redis n'est pas configuré.
 * Lève une erreur si Redis est configuré mais injoignable ; l'échec n'est pas
 * mémorisé, la connexion est retentée à l'appel suivant.
 */
async function getRedis(): Promise<any | null> {
  if (redis) return redis

  const credentials = redisCredentials()
  if (!credentials) return null

  const { Redis } = await import("@upstash/redis")
  const client = new Redis(credentials)
  await client.ping()
  log("✅ Redis initialized successfully")
  redis = client
  return redis
}

function redisTtl(ttlSeconds: number): number {
  return Math.max(300, Math.min(ttlSeconds, 7 * 24 * 60 * 60))
}

function parseShare(raw: unknown): ShareData {
  if (typeof raw === "string") return JSON.parse(raw) as ShareData
  if (typeof raw === "object" && raw !== null) return raw as ShareData
  throw new Error(`Unexpected Redis result type: ${typeof raw}`)
}

// Consomme une lecture en une seule opération côté Redis : vérifie l'existence
// et le compteur, incrémente, supprime à la dernière lecture. KEEPTTL conserve
// l'expiration, et une clé absente n'est jamais recréée.
const CONSUME_SCRIPT = `
local raw = redis.call('GET', KEYS[1])
if not raw then return {'missing'} end
local share = cjson.decode(raw)
local views = tonumber(share.currentViews) or 0
local max = tonumber(share.maxViews) or 1
if views >= max then
  redis.call('DEL', KEYS[1])
  return {'exhausted'}
end
share.currentViews = views + 1
local encoded = cjson.encode(share)
if share.currentViews >= max then
  redis.call('DEL', KEYS[1])
else
  redis.call('SET', KEYS[1], encoded, 'KEEPTTL')
end
return {'ok', encoded}
`

// ─── Stockage fichier ──────────────────────────────────────────────────────

// Toute lecture-modification-écriture du fichier passe par cette file, pour
// que deux requêtes simultanées ne se marchent pas dessus.
let fileQueue: Promise<unknown> = Promise.resolve()

function withFileLock<T>(task: () => Promise<T>): Promise<T> {
  const run = fileQueue.then(task, task)
  fileQueue = run.catch(() => undefined)
  return run
}

async function ensureStorageDir() {
  if (!existsSync(STORAGE_DIR)) {
    await mkdir(STORAGE_DIR, { recursive: true })
    log("📁 Created storage directory:", STORAGE_DIR)
  }
}

async function saveFileStorage(storage: FileStorage): Promise<void> {
  await ensureStorageDir()
  await writeFile(STORAGE_FILE, JSON.stringify(storage, null, 2))
}

/** À appeler sous `withFileLock`. Retire au passage les partages expirés. */
async function loadFileStorage(): Promise<FileStorage> {
  await ensureStorageDir()
  if (!existsSync(STORAGE_FILE)) return {}

  const storage = JSON.parse(await readFile(STORAGE_FILE, "utf-8")) as FileStorage
  const now = Date.now()
  const cleaned: FileStorage = {}
  let removedCount = 0

  for (const [key, value] of Object.entries(storage)) {
    if (value.expiresAt > now) {
      cleaned[key] = value
    } else {
      removedCount++
    }
  }

  if (removedCount > 0) {
    log(`🧹 Cleaned ${removedCount} expired shares from file storage`)
    await saveFileStorage(cleaned)
  }

  return cleaned
}

// ─── API ───────────────────────────────────────────────────────────────────

/** Enregistre un partage. Renvoie `false` si le stockage a échoué. */
export async function storeData(
  key: string,
  data: ShareData,
  ttlSeconds: number,
): Promise<boolean> {
  log(`📦 Storing data with key: ${key}, ID: ${data.id}, TTL: ${ttlSeconds}s`)

  try {
    const redisClient = await getRedis()

    if (redisClient) {
      await redisClient.setex(key, redisTtl(ttlSeconds), JSON.stringify(data))
      return true
    }

    await withFileLock(async () => {
      const fileStorage = await loadFileStorage()
      fileStorage[key] = { data, expiresAt: Date.now() + ttlSeconds * 1000 }
      await saveFileStorage(fileStorage)
    })
    return true
  } catch (error) {
    logError("❌ Storage failed:", error)
    return false
  }
}

/** Lit un partage sans le consommer. Lève une erreur si le stockage est injoignable. */
export async function getData(key: string): Promise<ShareData | null> {
  log(`🔍 Retrieving data with key: ${key}`)

  const redisClient = await getRedis()

  if (redisClient) {
    const result = await redisClient.get(key)
    return result ? parseShare(result) : null
  }

  return withFileLock(async () => {
    const fileStorage = await loadFileStorage()
    return fileStorage[key]?.data ?? null
  })
}

/** Supprime un partage. Lève une erreur si la suppression n'est pas confirmée. */
export async function deleteData(key: string): Promise<void> {
  log(`🗑️ Deleting data with key: ${key}`)

  const redisClient = await getRedis()

  if (redisClient) {
    await redisClient.del(key)
    return
  }

  await withFileLock(async () => {
    const fileStorage = await loadFileStorage()
    if (fileStorage[key]) {
      delete fileStorage[key]
      await saveFileStorage(fileStorage)
    }
  })
}

/**
 * Consomme une lecture de façon atomique : incrémente le compteur et supprime
 * le partage à la dernière lecture autorisée. Un partage absent (expiré,
 * supprimé, déjà épuisé) n'est jamais recréé.
 */
export async function consumeView(key: string): Promise<ConsumeResult> {
  log(`📈 Consuming one view for key: ${key}`)

  const redisClient = await getRedis()

  if (redisClient) {
    const reply = (await redisClient.eval(CONSUME_SCRIPT, [key], [])) as unknown[]
    const status = Array.isArray(reply) ? reply[0] : undefined

    if (status === "ok") return { status: "ok", share: parseShare(reply[1]) }
    if (status === "exhausted") return { status: "exhausted" }
    if (status === "missing") return { status: "missing" }
    throw new Error("Unexpected reply from the consume script")
  }

  return withFileLock(async (): Promise<ConsumeResult> => {
    const fileStorage = await loadFileStorage()
    const stored = fileStorage[key]

    if (!stored) return { status: "missing" }

    if (stored.data.currentViews >= stored.data.maxViews) {
      delete fileStorage[key]
      await saveFileStorage(fileStorage)
      return { status: "exhausted" }
    }

    const share: ShareData = { ...stored.data, currentViews: stored.data.currentViews + 1 }

    if (share.currentViews >= share.maxViews) {
      delete fileStorage[key]
    } else {
      fileStorage[key] = { ...stored, data: share }
    }
    await saveFileStorage(fileStorage)

    return { status: "ok", share }
  })
}
