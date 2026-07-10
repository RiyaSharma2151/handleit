import { apiClient } from './client'
import type { ShareLink } from '../types/shareLink'

export function listShareLinksRequest(workspaceId: string, fileId: string) {
  return apiClient
    .get<{ shareLinks: ShareLink[] }>(`/workspaces/${workspaceId}/share-links`, { params: { fileId } })
    .then((res) => res.data.shareLinks)
}

export function createShareLinkRequest(
  workspaceId: string,
  payload: { fileId: string; password?: string; expiresAt?: string; allowDownload: boolean; viewOnly: boolean },
) {
  return apiClient
    .post<{ shareLink: ShareLink }>(`/workspaces/${workspaceId}/share-links`, payload)
    .then((res) => res.data.shareLink)
}

export function revokeShareLinkRequest(workspaceId: string, linkId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}/share-links/${linkId}`)
}
