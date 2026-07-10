import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createWorkspaceRequest,
  getWorkspaceRequest,
  listWorkspacesRequest,
} from '../../api/workspaces.api'
import type { WorkspaceType } from '../../types/workspace'

export function useWorkspaces() {
  return useQuery({ queryKey: ['workspaces'], queryFn: listWorkspacesRequest })
}

export function useWorkspace(workspaceId: string | undefined) {
  return useQuery({
    queryKey: ['workspaces', workspaceId],
    queryFn: () => getWorkspaceRequest(workspaceId!),
    enabled: Boolean(workspaceId),
  })
}

export function useCreateWorkspace() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (payload: { name: string; type: WorkspaceType }) => createWorkspaceRequest(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces'] })
    },
  })
}
