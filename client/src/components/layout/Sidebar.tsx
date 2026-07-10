const NAV_ITEMS = [
  { label: 'Dashboard', href: '/' },
  { label: 'Workspaces', href: '#' },
  { label: 'Members', href: '#' },
  { label: 'Activity', href: '#' },
  { label: 'Trash', href: '#' },
  { label: 'Analytics', href: '#' },
  { label: 'Settings', href: '#' },
]

export function Sidebar() {
  return (
    <aside className="hidden w-56 shrink-0 border-r border-gray-200 p-4 dark:border-gray-800 sm:block">
      <div className="mb-6 px-2 text-lg font-semibold">DocVault</div>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="rounded-md px-2 py-1.5 text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}
