import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { searchWorkspaceRequest } from '../../api/search.api'

export function SearchResultsPage() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(initialQuery)

  const { data, isFetching } = useQuery({
    queryKey: ['workspaces', workspaceId, 'search', initialQuery],
    queryFn: () => searchWorkspaceRequest(workspaceId!, initialQuery),
    enabled: Boolean(workspaceId) && initialQuery.length > 0,
  })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSearchParams(query ? { q: query } : {})
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search this workspace…"
          className="w-full max-w-sm rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
        />
        <button
          type="submit"
          className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white dark:bg-white dark:text-gray-900"
        >
          Search
        </button>
      </form>

      {isFetching && <p className="text-sm text-gray-500">Searching…</p>}

      {!initialQuery && <p className="text-sm text-gray-400">Type something to search folders and files.</p>}

      {data && data.folders.length === 0 && data.files.length === 0 && initialQuery && (
        <p className="text-sm text-gray-400">No results for "{initialQuery}".</p>
      )}

      {data && data.folders.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-gray-500">Folders</h3>
          <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {data.folders.map((folder) => (
              <Link
                key={folder._id}
                to={`/workspaces/${workspaceId}/folders/${folder._id}`}
                className="block px-4 py-3 text-sm hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                📁 {folder.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {data && data.files.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-medium text-gray-500">Files</h3>
          <div className="divide-y divide-gray-200 rounded-lg border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {data.files.map((file) => (
              <div key={file._id} className="px-4 py-3 text-sm">
                📄 {file.originalName}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
