import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useWorkspaces } from '../workspaces/useWorkspaceQueries'
import { InvitesBanner } from '../invites/InvitesBanner'

export function DashboardPage() {
  const { user } = useAuth()
  const { data: workspaces, isLoading } = useWorkspaces()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Signed in as {user?.name} ({user?.email})
        </p>
      </div>

      <InvitesBanner />

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Workspaces</h2>
          <Link to="/workspaces" className="text-sm underline">
            View all
          </Link>
        </div>

        {!isLoading && workspaces?.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500 dark:border-gray-700">
            No workspaces yet.{' '}
            <Link to="/workspaces" className="underline">
              Create your first one
            </Link>
            .
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workspaces?.slice(0, 3).map((workspace) => (
            <Link
              key={workspace._id}
              to={`/workspaces/${workspace._id}`}
              className="rounded-lg border border-gray-200 p-4 hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700"
            >
              <h3 className="font-medium">{workspace.name}</h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">Your role: {workspace.role}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
