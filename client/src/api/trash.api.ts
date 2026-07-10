import { apiClient } from './client'
import type { Folder } from '../types/folder'
import type { FileItem } from '../types/file'

export function listTrashRequest(workspaceId: string) {
  return apiClient
    .get<{ folders: Folder[]; files: FileItem[] }>(`/workspaces/${workspaceId}/trash`)
    .then((res) => res.data)
}

export function restoreFromTrashRequest(workspaceId: string, targetType: 'folder' | 'file', targetId: string) {
  return apiClient.post(`/workspaces/${workspaceId}/trash/${targetType}/${targetId}/restore`)
}

export function permanentlyDeleteRequest(workspaceId: string, targetType: 'folder' | 'file', targetId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}/trash/${targetType}/${targetId}`)
}
