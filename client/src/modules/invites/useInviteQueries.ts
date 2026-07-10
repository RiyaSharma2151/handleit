import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { acceptInviteRequest, declineInviteRequest, listMyInvitesRequest } from '../../api/invites.api'

export function useMyInvites() {
  return useQuery({ queryKey: ['invites'], queryFn: listMyInvitesRequest })
}

export function useAcceptInvite() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (memberId: string) => acceptInviteRequest(memberId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invites'] })
      queryClient.invalidateQueries({ queryKey: ['workspaces'] })
    },
  })
}

export function useDeclineInvite() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (memberId: string) => declineInviteRequest(memberId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['invites'] }),
  })
}
