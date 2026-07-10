import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useWorkspaces } from './useWorkspaceQueries'
import { WorkspaceCreateModal } from './WorkspaceCreateModal'

const TYPE_LABELS: Record<string, string> = {
  office: 'Office',
  home: 'Home',
  school: 'School',
  client: 'Client',
  other: 'Other',
}

export function WorkspaceListPage() {
  const { data: workspaces, isLoading } = useWorkspaces()
  const [isCreateOpen, setIsCreateOpen] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Workspaces</h1>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
        >
          New workspace
        </button>
      </div>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}

      {!isLoading && workspaces?.length === 0 && (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500 dark:border-gray-700">
          No workspaces yet. Create your first one to get started.
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {workspaces?.map((workspace) => (
          <Link
            key={workspace._id}
            to={`/workspaces/${workspace._id}`}
            className="rounded-lg border border-gray-200 p-4 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{workspace.name}</h3>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                {TYPE_LABELS[workspace.type] ?? workspace.type}
              </span>
            </div>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Your role: {workspace.role}</p>
          </Link>
        ))}
      </div>

      {isCreateOpen && <WorkspaceCreateModal onClose={() => setIsCreateOpen(false)} />}
    </div>
  )
}
