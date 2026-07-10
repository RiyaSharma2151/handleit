export interface ShareLink {
  _id: string
  fileId: string
  url: string
  hasPassword: boolean
  expiresAt: string | null
  allowDownload: boolean
  viewOnly: boolean
  revokedAt: string | null
  createdAt: string
}
