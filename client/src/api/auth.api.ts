import { apiClient } from './client'
import type { User } from '../types/user'

interface AuthResponse {
  user: User
  token: string
}

export function registerRequest(payload: { email: string; password: string; name: string }) {
  return apiClient.post<AuthResponse>('/auth/register', payload).then((res) => res.data)
}

export function loginRequest(payload: { email: string; password: string }) {
  return apiClient.post<AuthResponse>('/auth/login', payload).then((res) => res.data)
}

export function getMeRequest() {
  return apiClient.get<{ user: User }>('/users/me').then((res) => res.data.user)
}

export function forgotPasswordRequest(payload: { email: string }) {
  return apiClient.post<{ message: string }>('/auth/forgot-password', payload).then((res) => res.data.message)
}

export function resetPasswordRequest(payload: { token: string; password: string }) {
  return apiClient.post<{ message: string }>('/auth/reset-password', payload).then((res) => res.data.message)
}
