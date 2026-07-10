import { apiClient } from './client'
import type { Folder } from '../types/folder'
import type { FileItem } from '../types/file'

export function searchWorkspaceRequest(workspaceId: string, query: string) {
  return apiClient
    .get<{ folders: Folder[]; files: FileItem[] }>(`/workspaces/${workspaceId}/search`, { params: { q: query } })
    .then((res) => res.data)
}
