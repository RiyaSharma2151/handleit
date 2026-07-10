/* eslint-disable react-refresh/only-export-components -- provider and hook are intentionally co-located */
import { createContext, useContext } from 'react'
import { NavLink, Outlet, useParams } from 'react-router-dom'
import { useWorkspace } from '../modules/workspaces/useWorkspaceQueries'
import type { Workspace } from '../types/workspace'

interface WorkspaceContextValue {
  workspace: Workspace | undefined
  isLoading: boolean
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

const TAB_CLASS = ({ isActive }: { isActive: boolean }) =>
  `border-b-2 px-1 pb-2 text-sm ${
    isActive
      ? 'border-gray-900 font-medium text-gray-900 dark:border-white dark:text-white'
      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
  }`

export function WorkspaceProvider() {
  const { workspaceId } = useParams<{ workspaceId: string }>()
  const { data: workspace, isLoading } = useWorkspace(workspaceId)

  return (
    <WorkspaceContext.Provider value={{ workspace, isLoading }}>
      <div className="space-y-4">
        <div>
          <h1 className="text-xl font-semibold">{isLoading ? 'Loading…' : workspace?.name}</h1>
          <nav className="mt-3 flex gap-4 border-b border-gray-200 dark:border-gray-800">
            <NavLink to={`/workspaces/${workspaceId}`} end className={TAB_CLASS}>
              Files
            </NavLink>
            <NavLink to={`/workspaces/${workspaceId}/members`} className={TAB_CLASS}>
              Members
            </NavLink>
            <NavLink to={`/workspaces/${workspaceId}/activity`} className={TAB_CLASS}>
              Activity
            </NavLink>
            <NavLink to={`/workspaces/${workspaceId}/trash`} className={TAB_CLASS}>
              Trash
            </NavLink>
            <NavLink to={`/workspaces/${workspaceId}/search`} className={TAB_CLASS}>
              Search
            </NavLink>
          </nav>
        </div>
        <Outlet />
      </div>
    </WorkspaceContext.Provider>
  )
}

export function useCurrentWorkspace() {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) throw new Error('useCurrentWorkspace must be used within a WorkspaceProvider')
  return ctx
}
