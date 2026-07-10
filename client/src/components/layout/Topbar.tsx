import { useAuth } from '../../context/AuthContext'

export function Topbar() {
  const { user, logout } = useAuth()

  return (
    <header className="flex items-center justify-between border-b border-gray-200 px-6 py-3 dark:border-gray-800">
      <div className="text-sm text-gray-500 dark:text-gray-400">Welcome back{user ? `, ${user.name}` : ''}</div>
      <button
        onClick={logout}
        className="rounded-md border border-gray-200 px-3 py-1.5 text-sm hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
      >
        Log out
      </button>
    </header>
  )
}
