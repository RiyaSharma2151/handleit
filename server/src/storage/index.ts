import { LocalDiskStorageAdapter } from './LocalDiskStorageAdapter'
import type { StorageAdapter } from './StorageAdapter'

export const storage: StorageAdapter = new LocalDiskStorageAdapter()
