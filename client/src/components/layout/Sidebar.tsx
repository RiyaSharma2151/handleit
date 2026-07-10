import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/' },
  { label: 'Workspaces', to: '/workspaces' },
  { label: 'Activity', to: '#' },
  { label: 'Trash', to: '#' },
  { label: 'Analytics', to: '#' },
  { label: 'Settings', to: '/settings' },
]

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-gray-200 p-4 dark:border-gray-800 sm:block">
      <div className="mb-6 px-2 text-lg font-semibold">DocVault</div>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `rounded-md px-2 py-1.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${
                isActive ? 'bg-gray-100 font-medium text-gray-900 dark:bg-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-300'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
