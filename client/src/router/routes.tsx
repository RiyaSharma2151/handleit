import { Routes, Route } from 'react-router-dom'
import { LoginPage } from '../modules/auth/LoginPage'
import { RegisterPage } from '../modules/auth/RegisterPage'
import { ForgotPasswordPage } from '../modules/auth/ForgotPasswordPage'
import { ResetPasswordPage } from '../modules/auth/ResetPasswordPage'
import { DashboardPage } from '../modules/dashboard/DashboardPage'
import { WorkspaceListPage } from '../modules/workspaces/WorkspaceListPage'
import { MembersPage } from '../modules/members/MembersPage'
import { WorkspaceFilesPage } from '../modules/files/WorkspaceFilesPage'
import { FolderFilesPage } from '../modules/files/FolderFilesPage'
import { UserSettingsPage } from '../modules/settings/UserSettingsPage'
import { ActivityTimelinePage } from '../modules/activity/ActivityTimelinePage'
import { TrashPage } from '../modules/trash/TrashPage'
import { SearchResultsPage } from '../modules/search/SearchResultsPage'
import { PublicSharePage } from '../modules/shareLinks/PublicSharePage'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { AppShell } from '../components/layout/AppShell'
import { WorkspaceProvider } from '../context/WorkspaceContext'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/share/:token" element={<PublicSharePage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/settings" element={<UserSettingsPage />} />
          <Route path="/workspaces" element={<WorkspaceListPage />} />
          <Route element={<WorkspaceProvider />}>
            <Route path="/workspaces/:workspaceId" element={<WorkspaceFilesPage />} />
            <Route path="/workspaces/:workspaceId/folders/:folderId" element={<FolderFilesPage />} />
            <Route path="/workspaces/:workspaceId/members" element={<MembersPage />} />
            <Route path="/workspaces/:workspaceId/activity" element={<ActivityTimelinePage />} />
            <Route path="/workspaces/:workspaceId/trash" element={<TrashPage />} />
            <Route path="/workspaces/:workspaceId/search" element={<SearchResultsPage />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  )
}
