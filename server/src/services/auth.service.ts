import { User } from '../models/User.model'
import { ApiError } from '../utils/ApiError'
import { comparePassword, hashPassword } from '../utils/password'
import { signToken } from '../utils/tokens'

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
