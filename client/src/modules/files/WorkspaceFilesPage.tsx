import { useParams } from 'react-router-dom'
import { useCurrentWorkspace } from '../../context/WorkspaceContext'
import { FolderListView } from '../folders/FolderListView'
import { FileUploadDropzone } from './FileUploadDropzone'
import { FileListView } from './FileListView'

export function WorkspaceFilesPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const { workspace } = useCurrentWorkspace()
  const canEdit = workspace?.role === 'owner' || workspace?.role === 'admin' || workspace?.role === 'member'

  if (!workspaceId) return null

  return (
    <div className="space-y-8">
      <FolderListView workspaceId={workspaceId} canEdit={canEdit} />
      {canEdit && <FileUploadDropzone workspaceId={workspaceId} folderId={null} />}
      <FileListView workspaceId={workspaceId} folderId={null} canEdit={canEdit} />
    </div>
  )
}
