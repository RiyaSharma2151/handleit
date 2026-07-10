import path from 'node:path'
import { Types } from 'mongoose'
import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'
import { ApiError } from '../utils/ApiError'
import { storage } from '../storage'

export async function assertFolderExists(workspaceId: string, folderId: string) {
  const folder = await Folder.findOne({ _id: folderId, workspaceId })
  if (!folder) {
    throw new ApiError(404, 'Folder not found')
  }
}

export async function listFiles(workspaceId: string, folderId: string | undefined) {
  return File.find({ workspaceId, folderId: folderId ?? null })
    .sort({ originalName: 1 })
    .populate('uploadedBy', 'name email')
}

export async function uploadFile(
  workspaceId: string,
  uploadedBy: string,
  folderId: string | undefined,
  file: { originalname: string; mimetype: string; buffer: Buffer },
) {
  if (folderId) {
    await assertFolderExists(workspaceId, folderId)
  }

  const ext = path.extname(file.originalname)
  const { storageKey, sizeBytes } = await storage.save({ workspaceId, ext, buffer: file.buffer })

  return File.create({
    workspaceId,
    folderId: folderId ?? null,
    originalName: file.originalname,
    storageKey,
    mimeType: file.mimetype,
    sizeBytes,
    uploadedBy,
  })
}

export async function getFile(workspaceId: string, fileId: string) {
  const file = await File.findOne({ _id: fileId, workspaceId })
  if (!file) {
    throw new ApiError(404, 'File not found')
  }
  return file
}

export async function updateFile(
  workspaceId: string,
  fileId: string,
  updates: { originalName?: string; folderId?: string | null },
) {
  const file = await getFile(workspaceId, fileId)

  if (updates.originalName !== undefined) {
    file.originalName = updates.originalName
  }
  if (updates.folderId !== undefined) {
    if (updates.folderId) {
      await assertFolderExists(workspaceId, updates.folderId)
      file.folderId = new Types.ObjectId(updates.folderId)
    } else {
      file.folderId = null
    }
  }

  await file.save()
  return file
}

export async function deleteFile(workspaceId: string, fileId: string) {
  const file = await getFile(workspaceId, fileId)
  await file.softDelete()
}

export async function getFileStream(file: { storageKey: string }) {
  return storage.getStream(file.storageKey)
}
