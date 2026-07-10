import { Routes, Route } from 'react-router-dom'
import { LoginPage } from '../modules/auth/LoginPage'
import { RegisterPage } from '../modules/auth/RegisterPage'
import { DashboardPage } from '../modules/dashboard/DashboardPage'
import { WorkspaceListPage } from '../modules/workspaces/WorkspaceListPage'
import { MembersPage } from '../modules/members/MembersPage'
import { WorkspaceFilesPage } from '../modules/files/WorkspaceFilesPage'
import { FolderFilesPage } from '../modules/files/FolderFilesPage'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { AppShell } from '../components/layout/AppShell'
import { WorkspaceProvider } from '../context/WorkspaceContext'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/workspaces" element={<WorkspaceListPage />} />
          <Route element={<WorkspaceProvider />}>
            <Route path="/workspaces/:workspaceId" element={<WorkspaceFilesPage />} />
            <Route path="/workspaces/:workspaceId/folders/:folderId" element={<FolderFilesPage />} />
            <Route path="/workspaces/:workspaceId/members" element={<MembersPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
