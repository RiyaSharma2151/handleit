import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  createFolderRequest,
  deleteFolderRequest,
  listFoldersRequest,
  renameFolderRequest,
} from '../../api/folders.api'

export function useFolders(workspaceId: string | undefined) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'folders'],
    queryFn: () => listFoldersRequest(workspaceId!),
    enabled: Boolean(workspaceId),
  })
}

export function useCreateFolder(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (name: string) => createFolderRequest(workspaceId, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'folders'] }),
  })
}

export function useRenameFolder(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ folderId, name }: { folderId: string; name: string }) =>
      renameFolderRequest(workspaceId, folderId, name),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'folders'] }),
  })
}

export function useDeleteFolder(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (folderId: string) => deleteFolderRequest(workspaceId, folderId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'folders'] })
      queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files'] })
    },
  })
}
