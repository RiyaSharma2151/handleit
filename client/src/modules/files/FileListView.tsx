import { useState } from 'react'
import { downloadFile } from '../../api/files.api'
import { formatBytes } from '../../utils/formatBytes'
import { formatDate } from '../../utils/formatDate'
import { useFolders } from '../folders/useFolderQueries'
import { useDeleteFile, useFiles, useMoveFile, useRenameFile } from './useFileQueries'
import { ShareLinkModal } from '../shareLinks/ShareLinkModal'
import type { FileItem } from '../../types/file'

export function FileListView({
  workspaceId,
  folderId,
  canEdit,
}: {
  workspaceId: string
  folderId: string | null
  canEdit: boolean
}) {
  const { data: files, isLoading } = useFiles(workspaceId, folderId)
  const { data: folders } = useFolders(workspaceId)
  const renameFile = useRenameFile(workspaceId)
  const moveFile = useMoveFile(workspaceId)
  const deleteFile = useDeleteFile(workspaceId)
  const [downloadingId, setDownloadingId] = useState<string | null>(null)
  const [sharingFile, setSharingFile] = useState<FileItem | null>(null)

  async function handleDownload(file: FileItem) {
    setDownloadingId(file._id)
    try {
      await downloadFile(workspaceId, file)
    } finally {
      setDownloadingId(null)
    }
  }

  function handleRename(file: FileItem) {
    const name = window.prompt('Rename file', file.originalName)
    if (!name || name === file.originalName) return
    renameFile.mutate({ fileId: file._id, originalName: name })
  }

  function handleDelete(file: FileItem) {
    if (!window.confirm(`Delete "${file.originalName}"?`)) return
    deleteFile.mutate(file._id)
  }

  return (
    <section className="space-y-3">
      <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Files</h2>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {!isLoading && files?.length === 0 && <p className="text-sm text-gray-400">No files here yet.</p>}

      <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {files?.map((file) => (
          <div key={file._id} className="flex items-center justify-between px-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">📄 {file.originalName}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {formatBytes(file.sizeBytes)} · {file.mimeType}
              </p>
              <p className="text-xs text-gray-400">
                Added by {file.uploadedBy?.name ?? 'Unknown'} · {formatDate(file.createdAt)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleDownload(file)}
                disabled={downloadingId === file._id}
                className="text-xs underline disabled:opacity-50"
              >
                {downloadingId === file._id ? 'Downloading…' : 'Download'}
              </button>
              {canEdit && (
                <>
                  <button onClick={() => setSharingFile(file)} className="text-xs underline">
                    Share
                  </button>
                  <select
                    value={file.folderId ?? ''}
                    onChange={(e) => moveFile.mutate({ fileId: file._id, folderId: e.target.value || null })}
                    className="rounded-md border border-gray-300 px-2 py-1 text-xs dark:border-gray-700 dark:bg-gray-900"
                  >
                    <option value="">Root</option>
                    {folders?.map((folder) => (
                      <option key={folder._id} value={folder._id}>
                        {folder.name}
                      </option>
                    ))}
                  </select>
                  <button onClick={() => handleRename(file)} className="text-xs text-gray-500 hover:underline dark:text-gray-400">
                    Rename
                  </button>
                  <button onClick={() => handleDelete(file)} className="text-xs text-red-600 hover:underline dark:text-red-400">
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {sharingFile && (
        <ShareLinkModal
          workspaceId={workspaceId}
          fileId={sharingFile._id}
          fileName={sharingFile.originalName}
          onClose={() => setSharingFile(null)}
        />
      )}
    </section>
  )
}
