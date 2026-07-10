import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createShareLinkRequest, listShareLinksRequest, revokeShareLinkRequest } from '../../api/shareLinks.api'

export function useShareLinks(workspaceId: string, fileId: string) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'share-links', fileId],
    queryFn: () => listShareLinksRequest(workspaceId, fileId),
  })
}

export function useCreateShareLink(workspaceId: string, fileId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: { password?: string; expiresAt?: string; allowDownload: boolean; viewOnly: boolean }) =>
      createShareLinkRequest(workspaceId, { fileId, ...payload }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'share-links', fileId] }),
  })
}

export function useRevokeShareLink(workspaceId: string, fileId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (linkId: string) => revokeShareLinkRequest(workspaceId, linkId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'share-links', fileId] }),
  })
}
