import { apiClient } from './client'

export interface PublicShareMeta {
  valid: boolean
  expired: boolean
  revoked: boolean
  requiresPassword: boolean
  allowDownload?: boolean
  viewOnly?: boolean
  file?: { originalName: string; mimeType: string; sizeBytes: number }
}

export function getPublicShareMetaRequest(token: string) {
  return apiClient.get<PublicShareMeta>(`/public/share/${token}`).then((res) => res.data)
}

export function unlockPublicShareRequest(token: string, password: string) {
  return apiClient
    .post<{ accessToken: string }>(`/public/share/${token}/unlock`, { password })
    .then((res) => res.data.accessToken)
}

export function getPublicShareContentUrl(token: string, accessToken: string | null, download: boolean) {
  const params = new URLSearchParams()
  if (accessToken) params.set('access', accessToken)
  if (download) params.set('download', '1')
  const query = params.toString()
  return `/api/public/share/${token}/content${query ? `?${query}` : ''}`
}
