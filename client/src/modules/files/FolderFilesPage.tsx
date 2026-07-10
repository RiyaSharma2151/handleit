import { Link, useParams } from 'react-router-dom'
import { useCurrentWorkspace } from '../../context/WorkspaceContext'
import { useFolders } from '../folders/useFolderQueries'
import { FileUploadDropzone } from './FileUploadDropzone'
import { FileListView } from './FileListView'

export function FolderFilesPage() {
  const { workspaceId, folderId } = useParams<{ workspaceId: string; folderId: string }>()
  const { workspace } = useCurrentWorkspace()
  const { data: folders } = useFolders(workspaceId)
  const canEdit = workspace?.role === 'owner' || workspace?.role === 'admin' || workspace?.role === 'member'

  if (!workspaceId || !folderId) return null

  const folder = folders?.find((f) => f._id === folderId)

  return (
    <div className="space-y-6">
      <div>
        <Link to={`/workspaces/${workspaceId}`} className="text-sm text-gray-500 hover:underline dark:text-gray-400">
          ← All files
        </Link>
        <h2 className="text-lg font-medium">📁 {folder?.name ?? 'Folder'}</h2>
      </div>
      {canEdit && <FileUploadDropzone workspaceId={workspaceId} folderId={folderId} />}
      <FileListView workspaceId={workspaceId} folderId={folderId} canEdit={canEdit} />
    </div>
  )
}
