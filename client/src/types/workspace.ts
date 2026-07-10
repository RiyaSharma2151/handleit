export type WorkspaceType = 'office' | 'home' | 'school' | 'client' | 'other'
export type WorkspaceRole = 'owner' | 'admin' | 'member' | 'viewer'

export interface Workspace {
  _id: string
  name: string
  type: WorkspaceType
  ownerId: string
  role: WorkspaceRole
  createdAt: string
  updatedAt: string
}
