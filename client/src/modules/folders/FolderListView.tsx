import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCreateFolder, useDeleteFolder, useFolders, useRenameFolder } from './useFolderQueries'
import { FolderFormModal } from './FolderFormModal'
import { formatDate } from '../../utils/formatDate'
import type { Folder } from '../../types/folder'

export function FolderListView({ workspaceId, canEdit }: { workspaceId: string; canEdit: boolean }) {
  const { data: folders, isLoading } = useFolders(workspaceId)
  const createFolder = useCreateFolder(workspaceId)
  const renameFolder = useRenameFolder(workspaceId)
  const deleteFolder = useDeleteFolder(workspaceId)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [renamingFolder, setRenamingFolder] = useState<Folder | null>(null)

  async function handleDelete(folder: Folder) {
    if (!window.confirm(`Delete folder "${folder.name}" and everything in it?`)) return
    await deleteFolder.mutateAsync(folder._id)
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Folders</h2>
        {canEdit && (
          <button
            onClick={() => setIsCreateOpen(true)}
            className="rounded-md border border-gray-200 px-2 py-1 text-xs hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
          >
            New folder
          </button>
        )}
      </div>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {!isLoading && folders?.length === 0 && (
        <p className="text-sm text-gray-400">No folders yet.</p>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {folders?.map((folder) => (
          <div
            key={folder._id}
            className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-800"
          >
            <Link to={`/workspaces/${workspaceId}/folders/${folder._id}`} className="flex-1 min-w-0">
              <p className="text-sm font-medium hover:underline">📁 {folder.name}</p>
              <p className="text-xs text-gray-400">
                Added by {folder.createdBy?.name ?? 'Unknown'} · {formatDate(folder.createdAt)}
              </p>
            </Link>
            {canEdit && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setRenamingFolder(folder)}
                  className="text-xs text-gray-500 hover:underline dark:text-gray-400"
                >
                  Rename
                </button>
                <button
                  onClick={() => handleDelete(folder)}
                  className="text-xs text-red-600 hover:underline dark:text-red-400"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {isCreateOpen && (
        <FolderFormModal
          title="New folder"
          isPending={createFolder.isPending}
          onSubmit={(name) => createFolder.mutateAsync(name)}
          onClose={() => setIsCreateOpen(false)}
        />
      )}

      {renamingFolder && (
        <FolderFormModal
          title="Rename folder"
          initialName={renamingFolder.name}
          isPending={renameFolder.isPending}
          onSubmit={(name) => renameFolder.mutateAsync({ folderId: renamingFolder._id, name })}
          onClose={() => setRenamingFolder(null)}
        />
      )}
    </section>
  )
}
