import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  deleteFileRequest,
  listFilesRequest,
  moveFileRequest,
  renameFileRequest,
  uploadFileRequest,
} from '../../api/files.api'

export function useFiles(workspaceId: string | undefined, folderId: string | null) {
  return useQuery({
    queryKey: ['workspaces', workspaceId, 'files', folderId],
    queryFn: () => listFilesRequest(workspaceId!, folderId),
    enabled: Boolean(workspaceId),
  })
}

export function useUploadFile(workspaceId: string, folderId: string | null) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (file: File) => uploadFileRequest(workspaceId, file, folderId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files', folderId] }),
  })
}

export function useRenameFile(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ fileId, originalName }: { fileId: string; originalName: string }) =>
      renameFileRequest(workspaceId, fileId, originalName),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files'] }),
  })
}

export function useMoveFile(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ fileId, folderId }: { fileId: string; folderId: string | null }) =>
      moveFileRequest(workspaceId, fileId, folderId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files'] }),
  })
}

export function useDeleteFile(workspaceId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (fileId: string) => deleteFileRequest(workspaceId, fileId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['workspaces', workspaceId, 'files'] }),
  })
}
