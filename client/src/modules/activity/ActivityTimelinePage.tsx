import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useActivity } from './useActivityQueries'
import { describeActivity } from './describeActivity'
import { formatDate } from '../../utils/formatDate'

export function ActivityTimelinePage() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const [page, setPage] = useState(1)
  const { data, isLoading } = useActivity(workspaceId, page)

  const totalPages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1

  return (
    <div className="space-y-4">
      <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Activity</h2>

      {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
      {!isLoading && data?.entries.length === 0 && <p className="text-sm text-gray-400">No activity yet.</p>}

      <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
        {data?.entries.map((entry) => (
          <div key={entry.id} className="px-4 py-3 text-sm">
            <span className="font-medium">{entry.actor?.name ?? 'Someone'}</span>{' '}
            <span className="text-gray-600 dark:text-gray-300">{describeActivity(entry)}</span>
            <p className="mt-0.5 text-xs text-gray-400">{formatDate(entry.createdAt)}</p>
          </div>
        ))}
      </div>

      {data && totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="rounded-md border border-gray-200 px-2 py-1 text-xs disabled:opacity-40 dark:border-gray-700"
          >
            Previous
          </button>
          <span className="text-xs text-gray-500">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="rounded-md border border-gray-200 px-2 py-1 text-xs disabled:opacity-40 dark:border-gray-700"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
