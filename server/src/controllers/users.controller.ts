import type { Request, Response } from 'express'
import type { HydratedDocument } from 'mongoose'
import type { UserDoc } from '../models/User.model'
import * as userService from '../services/user.service'
import { changePasswordSchema, updateProfileSchema } from '../validators/user.validators'

export function toUserResponse(user: HydratedDocument<UserDoc>) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl,
  }
}

export function getMeHandler(req: Request, res: Response) {
  res.json({ user: toUserResponse(req.user!) })
}

export async function updateProfileHandler(req: Request, res: Response) {
  const updates = updateProfileSchema.parse(req.body)
  const user = await userService.updateProfile(req.user!, updates)
  res.json({ user: toUserResponse(user) })
}

export async function changePasswordHandler(req: Request, res: Response) {
  const { currentPassword, newPassword } = changePasswordSchema.parse(req.body)
  await userService.changePassword(req.user!, currentPassword, newPassword)
  res.json({ message: 'Password updated' })
}
