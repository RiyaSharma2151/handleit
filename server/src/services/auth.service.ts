import { User } from '../models/User.model'
import { env } from '../config/env'
import { ApiError } from '../utils/ApiError'
import { comparePassword, hashPassword } from '../utils/password'
import { signToken } from '../utils/tokens'
import { generateResetToken, hashResetToken } from '../utils/resetToken'

const RESET_TOKEN_TTL_MS = 60 * 60 * 1000

export async function register(email: string, password: string, name: string) {
  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists')
  }

  const passwordHash = await hashPassword(password)
  const user = await User.create({ email, passwordHash, name })
  const token = signToken({ userId: user.id })

  return { user, token }
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email: email.toLowerCase() })
  if (!user) {
    throw new ApiError(401, 'Invalid email or password')
  }

  const isValid = await comparePassword(password, user.passwordHash)
  if (!isValid) {
    throw new ApiError(401, 'Invalid email or password')
  }

  const token = signToken({ userId: user.id })
  return { user, token }
}

export async function requestPasswordReset(email: string) {
  const user = await User.findOne({ email: email.toLowerCase() })
  if (!user) {
    // Don't reveal whether the account exists.
    return
  }

  const { rawToken, tokenHash } = generateResetToken()
  user.resetPasswordTokenHash = tokenHash
  user.resetPasswordExpiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MS)
  await user.save()

  const resetLink = `${env.clientOrigin}/reset-password?token=${rawToken}`
  // No email service configured yet - log the link so the flow is testable end-to-end.
  console.log(`[password reset] Link for ${user.email}: ${resetLink}`)
}

export async function resetPassword(token: string, newPassword: string) {
  const tokenHash = hashResetToken(token)
  const user = await User.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpiresAt: { $gt: new Date() },
  })
  if (!user) {
    throw new ApiError(400, 'This reset link is invalid or has expired')
  }

  user.passwordHash = await hashPassword(newPassword)
  user.resetPasswordTokenHash = null
  user.resetPasswordExpiresAt = null
  await user.save()
}
