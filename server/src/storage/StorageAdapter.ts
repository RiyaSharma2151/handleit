import type { Readable } from 'node:stream'

export interface SaveFileInput {
  workspaceId: string
  ext: string
  buffer: Buffer
}

export interface SaveFileResult {
  storageKey: string
  sizeBytes: number
}

export interface StorageAdapter {
  save(input: SaveFileInput): Promise<SaveFileResult>
  getStream(storageKey: string): Promise<Readable>
  delete(storageKey: string): Promise<void>
  getSignedUrlOrPath(storageKey: string): Promise<string>
}
