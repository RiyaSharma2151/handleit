import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  changeMemberRoleRequest,
  inviteMemberRequest,
  listMembersRequest,
  removeMemberRequest,
} from '../../api/members.api'
import type { WorkspaceRole } from '../../types/workspace'

export function useMembers(workspaceId: string | undefined) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'members'],
    queryFn: () => listMembersRequest(workspaceId!),
    enabled: Boolean(workspaceId),
  })
}

export function useInviteMember(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: { email: string; role: WorkspaceRole }) => inviteMemberRequest(workspaceId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'members'] })
    },
  })
}

export function useChangeMemberRole(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ memberId, role }: { memberId: string; role: WorkspaceRole }) =>
      changeMemberRoleRequest(workspaceId, memberId, role),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'members'] })
    },
  })
}

export function useRemoveMember(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (memberId: string) => removeMemberRequest(workspaceId, memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'members'] })
    },
  })
}
