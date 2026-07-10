import { useState } from 'react'
import { useCreateShareLink, useRevokeShareLink, useShareLinks } from './useShareLinkQueries'
import { formatDate } from '../../utils/formatDate'

export function ShareLinkModal({
  workspaceId,
  fileId,
  fileName,
  onClose,
}: {
  workspaceId: string
  fileId: string
  fileName: string
  onClose: () => void
}) {
  const { data: links, isLoading } = useShareLinks(workspaceId, fileId)
  const createLink = useCreateShareLink(workspaceId, fileId)
  const revokeLink = useRevokeShareLink(workspaceId, fileId)

  const [usePassword, setUsePassword] = useState(false)
  const [password, setPassword] = useState('')
  const [useExpiry, setUseExpiry] = useState(false)
  const [expiresAt, setExpiresAt] = useState('')
  const [allowDownload, setAllowDownload] = useState(true)
  const [viewOnly, setViewOnly] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  async function handleCreate() {
    await createLink.mutateAsync({
      password: usePassword ? password : undefined,
      expiresAt: useExpiry && expiresAt ? new Date(expiresAt).toISOString() : undefined,
      allowDownload,
      viewOnly,
    })
    setPassword('')
    setUsePassword(false)
    setUseExpiry(false)
    setExpiresAt('')
  }

  function handleCopy(url: string, id: string) {
    navigator.clipboard.writeText(url)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md space-y-4 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Share "{fileName}"</h2>
          <button onClick={onClose} className="text-sm text-gray-400 hover:text-gray-600">
            ✕
          </button>
        </div>

        <div className="space-y-3 rounded-md border border-gray-200 p-3 dark:border-gray-800">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={usePassword} onChange={(e) => setUsePassword(e.target.checked)} />
            Password protect
          </label>
          {usePassword && (
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
            />
          )}

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={useExpiry} onChange={(e) => setUseExpiry(e.target.checked)} />
            Expires on
          </label>
          {useExpiry && (
            <input
              type="date"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
            />
          )}

          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={allowDownload} onChange={(e) => setAllowDownload(e.target.checked)} />
            Allow download
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={viewOnly} onChange={(e) => setViewOnly(e.target.checked)} />
            View only
          </label>

          <button
            onClick={handleCreate}
            disabled={createLink.isPending || (usePassword && !password)}
            className="w-full rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
          >
            {createLink.isPending ? 'Creating…' : 'Create share link'}
          </button>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-medium text-gray-500">Active links</h3>
          {isLoading && <p className="text-sm text-gray-500">Loading…</p>}
          {!isLoading && links?.length === 0 && <p className="text-sm text-gray-400">No active share links.</p>}
          {links?.map((link) => (
            <div key={link._id} className="flex items-center justify-between rounded-md border border-gray-200 px-3 py-2 text-xs dark:border-gray-800">
              <div className="min-w-0">
                <p className="truncate">{link.url}</p>
                <p className="mt-0.5 text-gray-400">
                  {link.hasPassword ? 'Password protected · ' : ''}
                  {link.expiresAt ? `Expires ${formatDate(link.expiresAt)} · ` : 'No expiry · '}
                  {link.allowDownload ? 'Download allowed' : 'View only'}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => handleCopy(link.url, link._id)} className="underline">
                  {copiedId === link._id ? 'Copied!' : 'Copy'}
                </button>
                <button
                  onClick={() => revokeLink.mutate(link._id)}
                  className="text-red-600 hover:underline dark:text-red-400"
                >
                  Revoke
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
