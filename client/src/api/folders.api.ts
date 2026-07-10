import { apiClient } from './client'
import type { Folder } from '../types/folder'

export function listFoldersRequest(workspaceId: string) {
  return apiClient.get<{ folders: Folder[] }>(`/workspaces/${workspaceId}/folders`).then((res) => res.data.folders)
}

export function createFolderRequest(workspaceId: string, name: string) {
  return apiClient
    .post<{ folder: Folder }>(`/workspaces/${workspaceId}/folders`, { name })
    .then((res) => res.data.folder)
}

export function renameFolderRequest(workspaceId: string, folderId: string, name: string) {
  return apiClient
    .patch<{ folder: Folder }>(`/workspaces/${workspaceId}/folders/${folderId}`, { name })
    .then((res) => res.data.folder)
}

export function deleteFolderRequest(workspaceId: string, folderId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}/folders/${folderId}`)
}
