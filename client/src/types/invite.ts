import type { WorkspaceRole, WorkspaceType } from './workspace'

export interface Invite {
  id: string
  role: WorkspaceRole
  workspace: { _id: string; name: string; type: WorkspaceType }
  invitedBy: { _id: string; name: string; email: string }
  createdAt: string
}
