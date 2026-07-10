import type { HydratedDocument } from 'mongoose'
import type { UserDoc } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { comparePassword, hashPassword } from '../utils/password'

export async function updateProfile(
  user: HydratedDocument<UserDoc>,
  updates: { name?: string; avatarUrl?: string },
) {
  if (updates.name !== undefined) user.name = updates.name
  if (updates.avatarUrl !== undefined) user.avatarUrl = updates.avatarUrl
  await user.save()
  return user
}

export async function changePassword(
  user: HydratedDocument<UserDoc>,
  currentPassword: string,
  newPassword: string,
) {
  const isValid = await comparePassword(currentPassword, user.passwordHash)
  if (!isValid) {
    throw new ApiError(401, 'Current password is incorrect')
  }
  user.passwordHash = await hashPassword(newPassword)
  await user.save()
}
