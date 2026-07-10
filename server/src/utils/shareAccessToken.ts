import jwt from 'jsonwebtoken'
import { env } from '../config/env'

export function signShareAccessToken(shareLinkId: string) {
  return jwt.sign({ shareLinkId }, env.jwtSecret, { expiresIn: '15m' })
}

export function verifyShareAccessToken(token: string) {
  return jwt.verify(token, env.jwtSecret) as { shareLinkId: string }
}
