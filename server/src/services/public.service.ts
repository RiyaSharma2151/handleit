import { File } from '../models/File.model'
import { ShareLink } from '../models/ShareLink.model'
import { ApiError } from '../utils/ApiError'
import { comparePassword } from '../utils/password'
import { signShareAccessToken, verifyShareAccessToken } from '../utils/shareAccessToken'
import { storage } from '../storage'

async function getShareLinkByToken(token: string) {
  const link = await ShareLink.findOne({ token })
  if (!link) {
    throw new ApiError(404, 'This share link does not exist')
  }
  return link
}

function isExpired(link: { expiresAt?: Date | null }) {
  return Boolean(link.expiresAt && link.expiresAt.getTime() < Date.now())
}

function isRevoked(link: { revokedAt?: Date | null }) {
  return Boolean(link.revokedAt)
}

export async function getPublicMeta(token: string) {
  const link = await getShareLinkByToken(token)
  const expired = isExpired(link)
  const revoked = isRevoked(link)
  const valid = !expired && !revoked

  if (!valid) {
    return { valid, expired, revoked, requiresPassword: false }
  }

  const file = await File.findById(link.fileId)
  if (!file) {
    return { valid: false, expired: false, revoked: false, requiresPassword: false }
  }

  return {
    valid: true,
    expired: false,
    revoked: false,
    requiresPassword: Boolean(link.passwordHash),
    allowDownload: link.allowDownload,
    viewOnly: link.viewOnly,
    file: {
      originalName: file.originalName,
      mimeType: file.mimeType,
      sizeBytes: file.sizeBytes,
    },
  }
}

export async function unlockShareLink(token: string, password: string) {
  const link = await getShareLinkByToken(token)
  if (isExpired(link) || isRevoked(link)) {
    throw new ApiError(410, 'This share link is no longer active')
  }
  if (!link.passwordHash) {
    throw new ApiError(400, 'This share link is not password protected')
  }

  const isValid = await comparePassword(password, link.passwordHash)
  if (!isValid) {
    throw new ApiError(401, 'Incorrect password')
  }

  return signShareAccessToken(String(link._id))
}

export async function getShareLinkContent(token: string, accessToken: string | undefined) {
  const link = await getShareLinkByToken(token)
  if (isExpired(link) || isRevoked(link)) {
    throw new ApiError(410, 'This share link is no longer active')
  }

  if (link.passwordHash) {
    if (!accessToken) {
      throw new ApiError(401, 'Password required')
    }
    try {
      const payload = verifyShareAccessToken(accessToken)
      if (payload.shareLinkId !== String(link._id)) {
        throw new Error('mismatch')
      }
    } catch {
      throw new ApiError(401, 'Invalid or expired access token')
    }
  }

  const file = await File.findById(link.fileId)
  if (!file) {
    throw new ApiError(404, 'File not found')
  }

  const stream = await storage.getStream(file.storageKey)
  return { stream, file, allowDownload: link.allowDownload }
}
