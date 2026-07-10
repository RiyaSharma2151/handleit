import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'
import { ApiError } from '../utils/ApiError'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

export async function listFolders(workspaceId: string) {
  return Folder.find({ workspaceId }).sort({ name: 1 }).populate('createdBy', 'name email')
}

export async function createFolder(workspaceId: string, createdBy: string, name: string) {
  const folder = await Folder.create({ workspaceId, name, createdBy })
  await logActivity({
    actorId: createdBy,
    workspaceId,
    action: ActivityAction.FOLDER_CREATE,
    targetType: 'folder',
    targetId: String(folder._id),
    metadata: { name },
  })
  return folder
}

export async function getFolder(workspaceId: string, folderId: string) {
  const folder = await Folder.findOne({ _id: folderId, workspaceId })
  if (!folder) {
    throw new ApiError(404, 'Folder not found')
  }
  return folder
}

export async function renameFolder(workspaceId: string, actorId: string, folderId: string, name: string) {
  const folder = await getFolder(workspaceId, folderId)
  const previousName = folder.name
  folder.name = name
  await folder.save()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FOLDER_RENAME,
    targetType: 'folder',
    targetId: folderId,
    metadata: { from: previousName, to: name },
  })
  return folder
}

export async function deleteFolder(workspaceId: string, actorId: string, folderId: string) {
  const folder = await getFolder(workspaceId, folderId)
  await folder.softDelete()
  await File.updateMany({ workspaceId, folderId }, { deletedAt: new Date() })
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FOLDER_DELETE,
    targetType: 'folder',
    targetId: folderId,
    metadata: { name: folder.name },
  })
}

export async function restoreFolder(workspaceId: string, actorId: string, folderId: string) {
  const folder = await Folder.findOne({ workspaceId, _id: folderId }).setOptions({ includeDeleted: true })
  if (!folder) {
    throw new ApiError(404, 'Folder not found')
  }
  await folder.restore()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.FOLDER_RESTORE,
    targetType: 'folder',
    targetId: folderId,
    metadata: { name: folder.name },
  })
  return folder
}
