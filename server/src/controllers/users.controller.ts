import type { Request, Response } from 'express'
import type { HydratedDocument } from 'mongoose'
import type { UserDoc } from '../models/User.model'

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
