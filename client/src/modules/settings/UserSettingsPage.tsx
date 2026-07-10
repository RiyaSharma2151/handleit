import { useState, type FormEvent } from 'react'
import { useAuth } from '../../context/AuthContext'
import { PasswordInput } from '../../components/ui/PasswordInput'
import { changePasswordRequest, updateProfileRequest } from '../../api/users.api'

export function UserSettingsPage() {
  const { user, updateUser } = useAuth()

  const [name, setName] = useState(user?.name ?? '')
  const [profileMessage, setProfileMessage] = useState<string | null>(null)
  const [profileError, setProfileError] = useState<string | null>(null)
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [isSavingPassword, setIsSavingPassword] = useState(false)

  async function handleProfileSubmit(e: FormEvent) {
    e.preventDefault()
    setProfileMessage(null)
    setProfileError(null)
    setIsSavingProfile(true)
    try {
      const updated = await updateProfileRequest({ name })
      updateUser(updated)
      setProfileMessage('Profile updated')
    } catch {
      setProfileError('Could not update profile')
    } finally {
      setIsSavingProfile(false)
    }
  }

  async function handlePasswordSubmit(e: FormEvent) {
    e.preventDefault()
    setPasswordMessage(null)
    setPasswordError(null)
    setIsSavingPassword(true)
    try {
      await changePasswordRequest({ currentPassword, newPassword })
      setPasswordMessage('Password updated')
      setCurrentPassword('')
      setNewPassword('')
    } catch (err) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ??
        'Could not change password'
      setPasswordError(message)
    } finally {
      setIsSavingPassword(false)
    }
  }

  return (
    <div className="max-w-lg space-y-8">
      <h1 className="text-xl font-semibold">Settings</h1>

      <form onSubmit={handleProfileSubmit} className="space-y-4 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Profile</h2>
        {profileMessage && <p className="text-sm text-green-600 dark:text-green-400">{profileMessage}</p>}
        {profileError && <p className="text-sm text-red-600 dark:text-red-400">{profileError}</p>}
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">Name</label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900"
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">Email</label>
          <input
            disabled
            value={user?.email ?? ''}
            className="w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500 dark:border-gray-800 dark:bg-gray-800"
          />
        </div>
        <button
          type="submit"
          disabled={isSavingProfile}
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
        >
          {isSavingProfile ? 'Saving…' : 'Save profile'}
        </button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="space-y-4 rounded-lg border border-gray-200 p-6 dark:border-gray-800">
        <h2 className="text-sm font-medium text-gray-600 dark:text-gray-400">Change password</h2>
        {passwordMessage && <p className="text-sm text-green-600 dark:text-green-400">{passwordMessage}</p>}
        {passwordError && <p className="text-sm text-red-600 dark:text-red-400">{passwordError}</p>}
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">Current password</label>
          <PasswordInput required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        </div>
        <div className="space-y-1">
          <label className="text-sm text-gray-600 dark:text-gray-400">New password</label>
          <PasswordInput required minLength={8} value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </div>
        <button
          type="submit"
          disabled={isSavingPassword}
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white disabled:opacity-50 dark:bg-white dark:text-gray-900"
        >
          {isSavingPassword ? 'Saving…' : 'Change password'}
        </button>
      </form>
    </div>
  )
}
