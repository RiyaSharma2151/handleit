import type { Request, Response } from 'express'
import * as authService from '../services/auth.service'
import { loginSchema, registerSchema } from '../validators/auth.validators'
import { toUserResponse } from './users.controller'

export async function registerHandler(req: Request, res: Response) {
  const { email, password, name } = registerSchema.parse(req.body)
  const { user, token } = await authService.register(email, password, name)
  res.status(201).json({ user: toUserResponse(user), token })
}

export async function loginHandler(req: Request, res: Response) {
  const { email, password } = loginSchema.parse(req.body)
  const { user, token } = await authService.login(email, password)
  res.json({ user: toUserResponse(user), token })
}
