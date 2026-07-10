/* eslint-disable react-refresh/only-export-components -- provider and hook are intentionally co-located */
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { User } from '../types/user'
import { getMeRequest, loginRequest, registerRequest } from '../api/auth.api'
import { clearStoredToken, getStoredToken, setStoredToken } from '../api/client'

interface AuthContextValue {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(() => Boolean(getStoredToken()))

  useEffect(() => {
    if (!getStoredToken()) return
    getMeRequest()
      .then(setUser)
      .catch(() => clearStoredToken())
      .finally(() => setIsLoading(false))
  }, [])

  async function login(email: string, password: string) {
    const { user, token } = await loginRequest({ email, password })
    setStoredToken(token)
    setUser(user)
  }

  async function register(email: string, password: string, name: string) {
    const { user, token } = await registerRequest({ email, password, name })
    setStoredToken(token)
    setUser(user)
  }

  function logout() {
    clearStoredToken()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout, updateUser: setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
