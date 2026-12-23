/**
 * @jest-environment node
 */

import { mkdtempSync, rmSync } from 'fs'
import os from 'os'
import path from 'path'

export {}

// Le stockage fichier écrit sous process.cwd() : on l'isole dans un dossier temporaire.
const originalCwd = process.cwd()
const workDir = mkdtempSync(path.join(os.tmpdir(), 'deleto-storage-'))
const redisEnv = ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'KV_REST_API_URL', 'KV_REST_API_TOKEN', 'REDIS_URL']
const savedEnv: Record<string, string | undefined> = {}

function loadStorage() {
  let storage: any
  jest.isolateModules(() => {
    storage = require('../lib/share-storage')
  })
  return storage
}

function share(id: string, maxViews: number) {
  return {
    id,
    title: '',
    encryptedContent: 'encrypted-content',
    iv: 'initialization-vector',
    expiresAt: new Date(Date.now() + 60_000).toISOString(),
    maxViews,
    currentViews: 0,
    requirePassword: false,
    createdAt: new Date().toISOString(),
  }
}

beforeAll(() => {
  for (const name of redisEnv) {
    savedEnv[name] = process.env[name]
    delete process.env[name]
  }
  process.chdir(workDir)
})

afterAll(() => {
  process.chdir(originalCwd)
  for (const name of redisEnv) {
    if (savedEnv[name] !== undefined) process.env[name] = savedEnv[name]
  }
  rmSync(workDir, { recursive: true, force: true })
})

describe('File storage', () => {
  it('counts views and deletes the share on the last one', async () => {
    const storage = loadStorage()
    await storage.storeData('share:a', share('a', 2), 60)

    await expect(storage.consumeView('share:a')).resolves.toMatchObject({ status: 'ok', share: { currentViews: 1 } })
    await expect(storage.getData('share:a')).resolves.toMatchObject({ currentViews: 1 })
    await expect(storage.consumeView('share:a')).resolves.toMatchObject({ status: 'ok', share: { currentViews: 2 } })
    await expect(storage.getData('share:a')).resolves.toBeNull()
    await expect(storage.consumeView('share:a')).resolves.toEqual({ status: 'missing' })
  })

  it('never exceeds the view limit under concurrent reads', async () => {
    const storage = loadStorage()
    await storage.storeData('share:b', share('b', 3), 60)

    const results = await Promise.all(Array.from({ length: 20 }, () => storage.consumeView('share:b')))

    expect(results.filter((r: any) => r.status === 'ok')).toHaveLength(3)
    await expect(storage.getData('share:b')).resolves.toBeNull()
  })

  it('does not recreate a share deleted while reads are in flight', async () => {
    const storage = loadStorage()
    await storage.storeData('share:c', share('c', 5), 60)

    const [, afterDelete] = await Promise.all([storage.deleteData('share:c'), storage.consumeView('share:c')])

    expect(afterDelete).toEqual({ status: 'missing' })
    await expect(storage.getData('share:c')).resolves.toBeNull()
  })

  it('drops expired shares', async () => {
    const storage = loadStorage()
    await storage.storeData('share:d', share('d', 1), -1)

    await expect(storage.getData('share:d')).resolves.toBeNull()
  })
})

describe('Redis configured but unreachable', () => {
  it('fails loudly instead of falling back to the file', async () => {
    process.env.UPSTASH_REDIS_REST_URL = 'http://127.0.0.1:1'
    process.env.UPSTASH_REDIS_REST_TOKEN = 'unused'
    try {
      const storage = loadStorage()

      await expect(storage.storeData('share:e', share('e', 1), 60)).resolves.toBe(false)
      await expect(storage.deleteData('share:e')).rejects.toThrow()
      await expect(storage.consumeView('share:e')).rejects.toThrow()
    } finally {
      delete process.env.UPSTASH_REDIS_REST_URL
      delete process.env.UPSTASH_REDIS_REST_TOKEN
    }
  }, 60_000)
})
