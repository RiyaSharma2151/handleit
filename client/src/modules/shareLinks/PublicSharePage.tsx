import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import {
  getPublicShareContentUrl,
  getPublicShareMetaRequest,
  unlockPublicShareRequest,
} from '../../api/publicShare.api'
import { formatBytes } from '../../utils/formatBytes'
import { PasswordInput } from '../../components/ui/PasswordInput'

function sessionKey(token: string) {
  return `docvault_share_access_${token}`
}

export function PublicSharePage() {
  const { token } = useParams<{ token: string }>()
  const { data: meta, isLoading } = useQuery({
    queryKey: ['public-share', token],
    queryFn: () => getPublicShareMetaRequest(token!),
    enabled: Boolean(token),
  })

  const [accessToken, setAccessToken] = useState<string | null>(() =>
    token ? sessionStorage.getItem(sessionKey(token)) : null,
  )
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isUnlocking, setIsUnlocking] = useState(false)

  async function handleUnlock(e: React.FormEvent) {
    e.preventDefault()
    if (!token) return
    setError(null)
    setIsUnlocking(true)
    try {
      const newAccessToken = await unlockPublicShareRequest(token, password)
      sessionStorage.setItem(sessionKey(token), newAccessToken)
      setAccessToken(newAccessToken)
    } catch {
      setError('Incorrect password')
    } finally {
      setIsUnlocking(false)
    }
  }

  if (isLoading) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-gray-500">Loading…</div>
  }

  if (!meta?.valid) {
    return (
      <div className="flex min-h-screen items-center justify-center text-center text-sm text-gray-500">
        {meta?.expired ? 'This share link has expired.' : meta?.revoked ? 'This share link has been revoked.' : 'This share link is invalid.'}
      </div>
    )
  }

  if (meta.requiresPassword && !accessToken) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <form onSubmit={handleUnlock} className="w-full max-w-sm space-y-4 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
          <h1 className="text-lg font-semibold">Password required</h1>
          {error && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">{error}</p>}
          <PasswordInput required autoFocus value={password} onChange={(e) => setPassword(e.target.value)} />
          <button
            type="submit"
            disabled={isUnlocking}
            className="w-full rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
          >
            {isUnlocking ? 'Checking…' : 'Unlock'}
          </button>
        </form>
      </div>
    )
  }

  const viewUrl = token ? getPublicShareContentUrl(token, accessToken, false) : '#'
  const downloadUrl = token ? getPublicShareContentUrl(token, accessToken, true) : '#'

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-4 rounded-lg border border-gray-200 p-6 text-center dark:border-gray-800">
        <p className="text-lg font-medium">📄 {meta.file?.originalName}</p>
        <p className="text-sm text-gray-500">
          {meta.file ? formatBytes(meta.file.sizeBytes) : ''} · {meta.file?.mimeType}
        </p>
        <div className="flex justify-center gap-3">
          <a href={viewUrl} target="_blank" rel="noreferrer" className="rounded-md border border-gray-200 px-3 py-1.5 text-sm dark:border-gray-700">
            View
          </a>
          {meta.allowDownload && (
            <a href={downloadUrl} className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white dark:bg-white dark:text-gray-900">
              Download
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
