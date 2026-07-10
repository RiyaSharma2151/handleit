import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'
import { ApiError } from '../utils/ApiError'
import { storage } from '../storage'
import * as folderService from './folder.service'
import * as fileService from './file.service'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

export async function listTrash(workspaceId: string) {
  const [folders, files] = await Promise.all([
    Folder.findDeleted({ workspaceId }).sort({ updatedAt: -1 }).populate('createdBy', 'name email'),
    File.findDeleted({ workspaceId }).sort({ updatedAt: -1 }).populate('uploadedBy', 'name email'),
  ])
  return { folders, files }
}

export async function restore(workspaceId: string, actorId: string, targetType: 'folder' | 'file', targetId: string) {
  if (targetType === 'folder') {
    return folderService.restoreFolder(workspaceId, actorId, targetId)
  }
  return fileService.restoreFile(workspaceId, actorId, targetId)
}

export async function permanentlyDelete(
  workspaceId: string,
  actorId: string,
  targetType: 'folder' | 'file',
  targetId: string,
) {
  if (targetType === 'file') {
    const file = await File.findOne({ workspaceId, _id: targetId }).setOptions({ includeDeleted: true })
    if (!file) {
      throw new ApiError(404, 'File not found')
    }
    await storage.delete(file.storageKey)
    await file.deleteOne()
    await logActivity({
      actorId,
      workspaceId,
      action: ActivityAction.FILE_DELETE,
      targetType: 'file',
      targetId,
      metadata: { originalName: file.originalName, permanent: true },
    })
    return
  }

  const folder = await Folder.findOne({ workspaceId, _id: targetId }).setOptions({ includeDeleted: true })
  if (!folder) {
    throw new ApiError(404, 'Folder not found')
  }

  const files = await File.find({ workspaceId, folderId: targetId }).setOptions({ includeDeleted: true })
  for (const file of files) {
    await storage.delete(file.storageKey)
    await file.deleteOne()
  }

  await folder.deleteOne()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FOLDER_DELETE,
    targetType: 'folder',
    targetId,
    metadata: { name: folder.name, permanent: true },
  })
}
