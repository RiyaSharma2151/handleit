import { useParams } from 'react-router-dom'
import { useCurrentWorkspace } from '../../context/WorkspaceContext'
import { formatDate } from '../../utils/formatDate'
import { useRestoreFromTrash, usePermanentlyDelete, useTrash } from './useTrashQueries'

export function TrashPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const { workspace } = useCurrentWorkspace()
  const { data, isLoading } = useTrash(workspaceId)
  const restore = useRestoreFromTrash(workspaceId!)
  const permanentlyDelete = usePermanentlyDelete(workspaceId!)

  const canEdit = workspace?.role === 'owner' || workspace?.role === 'admin' || workspace?.role === 'member'

  function handlePermanentDelete(targetType: 'folder' | 'file', targetId: string, label: string) {
    if (!window.confirm(`Permanently delete "${label}"? This cannot be undone.`)) return
    permanentlyDelete.mutate({ targetType, targetId })
  }

  const isEmpty = !isLoading && data && data.folders.length === 0 && data.files.length === 0

  return (
    <div className="space-y-6">
      <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Trash</h2>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {isEmpty && <p className="text-sm text-gray-400">Trash is empty.</p>}

      {data && data.folders.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-gray-500">Folders</h3>
          <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {data.folders.map((folder) => (
              <div key={folder._id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium">📁 {folder.name}</p>
                  <p className="text-xs text-gray-400">Deleted · {formatDate(folder.updatedAt)}</p>
                </div>
                {canEdit && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => restore.mutate({ targetType: 'folder', targetId: folder._id })}
                      className="text-xs underline"
                    >
                      Restore
                    </button>
                    <button
                      onClick={() => handlePermanentDelete('folder', folder._id, folder.name)}
                      className="text-xs text-red-600 hover:underline dark:text-red-400"
                    >
                      Delete permanently
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data && data.files.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-gray-500">Files</h3>
          <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {data.files.map((file) => (
              <div key={file._id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium">📄 {file.originalName}</p>
                  <p className="text-xs text-gray-400">Deleted · {formatDate(file.updatedAt)}</p>
                </div>
                {canEdit && (
                  <div className="flex gap-3">
                    <button
                      onClick={() => restore.mutate({ targetType: 'file', targetId: file._id })}
                      className="text-xs underline"
                    >
                      Restore
                    </button>
                    <button
                      onClick={() => handlePermanentDelete('file', file._id, file.originalName)}
                      className="text-xs text-red-600 hover:underline dark:text-red-400"
                    >
                      Delete permanently
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
