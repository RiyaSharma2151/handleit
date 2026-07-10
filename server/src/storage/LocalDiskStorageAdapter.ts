import { randomUUID } from 'node:crypto'
import { createReadStream } from 'node:fs'
import fs from 'node:fs/promises'
import path from 'node:path'
import { env } from '../config/env'
import type { SaveFileInput, SaveFileResult, StorageAdapter } from './StorageAdapter'

const ROOT = path.resolve(env.uploadDir)

export class LocalDiskStorageAdapter implements StorageAdapter {
  async save({ workspaceId, ext, buffer }: SaveFileInput): Promise<SaveFileResult> {
    const dir = path.join(ROOT, workspaceId)
    await fs.mkdir(dir, { recursive: true })

    const filename = `${randomUUID()}${ext}`
    const storageKey = path.join(workspaceId, filename)
    await fs.writeFile(path.join(ROOT, storageKey), buffer)

    return { storageKey, sizeBytes: buffer.length }
  }

  async getStream(storageKey: string) {
    return createReadStream(path.join(ROOT, storageKey))
  }

  async delete(storageKey: string) {
    await fs.rm(path.join(ROOT, storageKey), { force: true })
  }

  async getSignedUrlOrPath(storageKey: string) {
    return path.join(ROOT, storageKey)
  }
}
