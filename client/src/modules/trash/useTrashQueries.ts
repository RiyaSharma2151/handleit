import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listTrashRequest, permanentlyDeleteRequest, restoreFromTrashRequest } from '../../api/trash.api'

export function useTrash(workspaceId: string | undefined) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'trash'],
    queryFn: () => listTrashRequest(workspaceId!),
    enabled: Boolean(workspaceId),
  })
}

function useInvalidateAfterTrashChange(workspaceId: string) {
  const queryClient = useQueryClient()
  return () => {
    queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'trash'] })
    queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'folders'] })
    queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files'] })
  }
}

export function useRestoreFromTrash(workspaceId: string) {
  const invalidate = useInvalidateAfterTrashChange(workspaceId)
  return useMutation({
    mutationFn: ({ targetType, targetId }: { targetType: 'folder' | 'file'; targetId: string }) =>
      restoreFromTrashRequest(workspaceId, targetType, targetId),
    onSuccess: invalidate,
  })
}

export function usePermanentlyDelete(workspaceId: string) {
  const invalidate = useInvalidateAfterTrashChange(workspaceId)
  return useMutation({
    mutationFn: ({ targetType, targetId }: { targetType: 'folder' | 'file'; targetId: string }) =>
      permanentlyDeleteRequest(workspaceId, targetType, targetId),
    onSuccess: invalidate,
  })
}
