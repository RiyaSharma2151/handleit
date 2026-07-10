import { Routes, Route } from 'react-router-dom'
import { LoginPage } from '../modules/auth/LoginPage'
import { RegisterPage } from '../modules/auth/RegisterPage'
import { DashboardPage } from '../modules/dashboard/DashboardPage'
import { ProtectedRoute } from '../components/ProtectedRoute'
import { AppShell } from '../components/layout/AppShell'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
        </Route>
      </Route>
    </Routes>
  )
}
