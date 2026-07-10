import type { NextFunction, Request, Response } from 'express'
import { User } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { verifyToken } from '../utils/tokens'

export async function requireAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) {
      throw new ApiError(401, 'Authentication required')
    }

    const token = header.slice('Bearer '.length)
    const payload = verifyToken(token)
    const user = await User.findById(payload.userId)
    if (!user) {
      throw new ApiError(401, 'Authentication required')
    }

    req.user = user
    next()
  } catch {
    next(new ApiError(401, 'Authentication required'))
  }
}
