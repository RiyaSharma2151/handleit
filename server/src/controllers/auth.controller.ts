import type { Request, Response } from 'express'
import * as authService from '../services/auth.service'
import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema } from '../validators/auth.validators'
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

export async function forgotPasswordHandler(req: Request, res: Response) {
  const { email } = forgotPasswordSchema.parse(req.body)
  await authService.requestPasswordReset(email)
  res.json({ message: 'If an account exists for that email, a reset link has been sent.' })
}

export async function resetPasswordHandler(req: Request, res: Response) {
  const { token, password } = resetPasswordSchema.parse(req.body)
  await authService.resetPassword(token, password)
  res.json({ message: 'Password updated. You can now log in.' })
}
