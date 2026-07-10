import type { WorkspaceRole } from './workspace'

export interface WorkspaceMember {
  id: string
  role: WorkspaceRole
  status: 'active'
  createdAt: string
  user: {
    _id: string
    name: string
    email: string
    avatarUrl?: string
  }
}
