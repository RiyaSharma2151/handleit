import { useAuth } from '../../context/AuthContext'

export function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Signed in as {user?.name} ({user?.email})
        </p>
      </div>

      <section>
        <h2 className="mb-2 text-sm font-medium text-gray-600 dark:text-gray-400">Workspaces</h2>
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500 dark:border-gray-700">
          No workspaces yet. Workspace creation is coming in the next phase.
        </div>
      </section>
    </div>
  )
}
