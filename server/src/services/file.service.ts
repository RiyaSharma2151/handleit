import path from 'node:path'
import { Types } from 'mongoose'
import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'
import { ApiError } from '../utils/ApiError'
import { storage } from '../storage'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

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

  const created = await File.create({
    workspaceId,
    folderId: folderId ?? null,
    originalName: file.originalname,
    storageKey,
    mimeType: file.mimetype,
    sizeBytes,
    uploadedBy,
  })

  await logActivity({
    actorId: uploadedBy,
    workspaceId,
    action: ActivityAction.FILE_UPLOAD,
    targetType: 'file',
    targetId: String(created._id),
    metadata: { originalName: file.originalname, folderId: folderId ?? null },
  })

  return created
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
  actorId: string,
  fileId: string,
  updates: { originalName?: string; folderId?: string | null },
) {
  const file = await getFile(workspaceId, fileId)
  const previousName = file.originalName
  const previousFolderId = file.folderId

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

  if (updates.originalName !== undefined && updates.originalName !== previousName) {
    await logActivity({
      actorId,
      workspaceId,
      action: ActivityAction.FILE_RENAME,
      targetType: 'file',
      targetId: fileId,
      metadata: { from: previousName, to: updates.originalName },
    })
  }
  if (updates.folderId !== undefined && String(previousFolderId ?? '') !== String(updates.folderId ?? '')) {
    await logActivity({
      actorId,
      workspaceId,
      action: ActivityAction.FILE_MOVE,
      targetType: 'file',
      targetId: fileId,
      metadata: { from: previousFolderId, to: updates.folderId },
    })
  }

  return file
}

export async function deleteFile(workspaceId: string, actorId: string, fileId: string) {
  const file = await getFile(workspaceId, fileId)
  await file.softDelete()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FILE_DELETE,
    targetType: 'file',
    targetId: fileId,
    metadata: { originalName: file.originalName },
  })
}

export async function restoreFile(workspaceId: string, actorId: string, fileId: string) {
  const file = await File.findOne({ workspaceId, _id: fileId }).setOptions({ includeDeleted: true })
  if (!file) {
    throw new ApiError(404, 'File not found')
  }
  await file.restore()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FILE_RESTORE,
    targetType: 'file',
    targetId: fileId,
    metadata: { originalName: file.originalName },
  })
  return file
}

export async function getFileStream(file: { storageKey: string }) {
  return storage.getStream(file.storageKey)
}
