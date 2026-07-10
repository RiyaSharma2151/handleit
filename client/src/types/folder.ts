export interface Folder {
  _id: string
  workspaceId: string
  name: string
  createdBy: { _id: string; name: string; email: string }
  createdAt: string
  updatedAt: string
}
