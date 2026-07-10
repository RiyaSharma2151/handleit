import { useState, type FormEvent } from 'react'
import { useCreateWorkspace } from './useWorkspaceQueries'
import type { WorkspaceType } from '../../types/workspace'

const TYPE_OPTIONS: { value: WorkspaceType; label: string }[] = [
  { value: 'office', label: 'Office' },
  { value: 'home', label: 'Home' },
  { value: 'school', label: 'School' },
  { value: 'client', label: 'Client' },
  { value: 'other', label: 'Other' },
]

export function WorkspaceCreateModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('')
  const [type, setType] = useState<WorkspaceType>('office')
  const [error, setError] = useState<string | null>(null)
  const createWorkspace = useCreateWorkspace()

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await createWorkspace.mutateAsync({ name, type })
      onClose()
    } catch {
      setError('Could not create workspace')
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
      >
        <h2 className="text-lg font-semibold">New workspace</h2>
        {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">{error}</p>}
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">Name</label>
          <input
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as WorkspaceType)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={createWorkspace.isPending}
            className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
          >
            {createWorkspace.isPending ? 'Creating…' : 'Create'}
          </button>
        </div>
      </form>
    </div>
  )
}
