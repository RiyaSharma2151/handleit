import { apiClient } from './client'
import type { WorkspaceMember } from '../types/member'
import type { WorkspaceRole } from '../types/workspace'

export function listMembersRequest(workspaceId: string) {
  return apiClient.get<{ members: WorkspaceMember[] }>(`/workspaces/${workspaceId}/members`).then((res) => res.data.members)
}

export function inviteMemberRequest(workspaceId: string, payload: { email: string; role: WorkspaceRole }) {
  return apiClient
    .post<{ member: WorkspaceMember }>(`/workspaces/${workspaceId}/members`, payload)
    .then((res) => res.data.member)
}

export function changeMemberRoleRequest(workspaceId: string, memberId: string, role: WorkspaceRole) {
  return apiClient
    .patch<{ member: WorkspaceMember }>(`/workspaces/${workspaceId}/members/${memberId}`, { role })
    .then((res) => res.data.member)
}

export function removeMemberRequest(workspaceId: string, memberId: string) {
  return apiClient.delete(`/workspaces/${workspaceId}/members/${memberId}`)
}
