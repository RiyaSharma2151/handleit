import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { forgotPasswordRequest } from '../../api/auth.api'

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const result = await forgotPasswordRequest({ email })
      setMessage(result)
    } catch {
      setMessage('If an account exists for that email, a reset link has been sent.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h1 className="text-lg font-semibold">Reset your password</h1>
        {message ? (
          <p className="rounded-md bg-gray-50 px-3 py-2 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            {message}
          </p>
        ) : (
          <>
            <div className="space-y-1">
              <label className="text-sm text-gray-600 dark:text-gray-400">Email</label>
              <input
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
            >
              {isSubmitting ? 'Sending…' : 'Send reset link'}
            </button>
          </>
        )}
        <p className="text-center text-sm text-gray-500">
          <Link to="/login" className="underline">Back to log in</Link>
        </p>
      </form>
    </div>
  )
}
