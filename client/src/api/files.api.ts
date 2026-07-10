import { apiClient } from './client'
import type { FileItem } from '../types/file'

export function listFilesRequest(workspaceId: string, folderId: string | null) {
  return apiClient
    .get<{ files: FileItem[] }>(`/workspaces/${workspaceId}/files`, {
      params: folderId ? { folderId } : undefined,
    })
    .then((res) => res.data.files)
}

export function uploadFileRequest(workspaceId: string, file: File, folderId: string | null) {
  const formData = new FormData()
  formData.append('file', file)
  if (folderId) formData.append('folderId', folderId)

  return apiClient
    .post<{ file: FileItem }>(`/workspaces/${workspaceId}/files`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((res) => res.data.file)
}

export function renameFileRequest(workspaceId: string, fileId: string, originalName: string) {
  return apiClient
    .patch<{ file: FileItem }>(`/workspaces/${workspaceId}/files/${fileId}`, { originalName })
    .then((res) => res.data.file)
}

export function moveFileRequest(workspaceId: string, fileId: string, folderId: string | null) {
  return apiClient
    .patch<{ file: FileItem }>(`/workspaces/${workspaceId}/files/${fileId}`, { folderId })
    .then((res) => res.data.file)
}

export function deleteFileRequest(workspaceId: string, fileId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}/files/${fileId}`)
}

export async function downloadFile(workspaceId: string, file: FileItem) {
  const res = await apiClient.get(`/workspaces/${workspaceId}/files/${file._id}/content`, {
    params: { download: '1' },
    responseType: 'blob',
  })
  const url = URL.createObjectURL(res.data as Blob)
  const link = document.createElement('a')
  link.href = url
  link.download = file.originalName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
