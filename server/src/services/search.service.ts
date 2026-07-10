import { File } from '../models/File.model'
import { Folder } from '../models/Folder.model'

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export async function searchWorkspace(workspaceId: string, query: string) {
  const pattern = new RegExp(escapeRegExp(query), 'i')

  const [folders, files] = await Promise.all([
    Folder.find({ workspaceId, name: pattern }).sort({ name: 1 }).populate('createdBy', 'name email'),
    File.find({ workspaceId, originalName: pattern }).sort({ originalName: 1 }).populate('uploadedBy', 'name email'),
  ])

  return { folders, files }
}
