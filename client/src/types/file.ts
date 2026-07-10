export interface FileItem {
  _id: string
  workspaceId: string
  folderId: string | null
  originalName: string
  mimeType: string
  sizeBytes: number
  uploadedBy: { _id: string; name: string; email: string }
  createdAt: string
  updatedAt: string
}
