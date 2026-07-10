import { apiClient } from './client'
import type { User } from '../types/user'

export function updateProfileRequest(payload: { name?: string; avatarUrl?: string }) {
  return apiClient.patch<{ user: User }>('/users/me', payload).then((res) => res.data.user)
}

export function changePasswordRequest(payload: { currentPassword: string; newPassword: string }) {
  return apiClient.patch<{ message: string }>('/users/me/password', payload).then((res) => res.data.message)
}
