import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'
import { ApiError } from '../utils/ApiError'

export async function listFolders(workspaceId: string) {
  return Folder.find({ workspaceId }).sort({ name: 1 }).populate('createdBy', 'name email')
}

export async function createFolder(workspaceId: string, createdBy: string, name: string) {
  return Folder.create({ workspaceId, name, createdBy })
}

export async function getFolder(workspaceId: string, folderId: string) {
  const folder = await Folder.findOne({ _id: folderId, workspaceId })
  if (!folder) {
    throw new ApiError(404, 'Folder not found')
  }
  return folder
}

export async function renameFolder(workspaceId: string, folderId: string, name: string) {
  const folder = await getFolder(workspaceId, folderId)
  folder.name = name
  await folder.save()
  return folder
}

export async function deleteFolder(workspaceId: string, folderId: string) {
  const folder = await getFolder(workspaceId, folderId)
  await folder.softDelete()
  await File.updateMany({ workspaceId, folderId }, { deletedAt: new Date() })
}
