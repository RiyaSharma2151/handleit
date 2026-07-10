import { randomBytes } from 'node:crypto'
import { File } from '../models/File.model'
import { ShareLink } from '../models/ShareLink.model'
import { ApiError } from '../utils/ApiError'
import { hashPassword } from '../utils/password'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

interface CreateShareLinkInput {
  fileId: string
  password?: string
  expiresAt?: string
  allowDownload: boolean
  viewOnly: boolean
}

async function assertFileInWorkspace(workspaceId: string, fileId: string) {
  const file = await File.findOne({ _id: fileId, workspaceId })
  if (!file) {
    throw new ApiError(404, 'File not found')
  }
  return file
}

export async function listShareLinksForFile(workspaceId: string, fileId: string) {
  return ShareLink.find({ workspaceId, fileId, revokedAt: null }).sort({ createdAt: -1 })
}

export async function createShareLink(workspaceId: string, createdBy: string, input: CreateShareLinkInput) {
  await assertFileInWorkspace(workspaceId, input.fileId)

  const token = randomBytes(24).toString('hex')
  const passwordHash = input.password ? await hashPassword(input.password) : null

  const link = await ShareLink.create({
    workspaceId,
    fileId: input.fileId,
    token,
    passwordHash,
    expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
    allowDownload: input.allowDownload,
    viewOnly: input.viewOnly,
    createdBy,
  })

  await logActivity({
    actorId: createdBy,
    workspaceId,
    action: ActivityAction.SHARELINK_CREATE,
    targetType: 'shareLink',
    targetId: String(link._id),
    metadata: { fileId: input.fileId, allowDownload: input.allowDownload, viewOnly: input.viewOnly },
  })

  return link
}

async function getShareLinkOrThrow(workspaceId: string, linkId: string) {
  const link = await ShareLink.findOne({ _id: linkId, workspaceId })
  if (!link) {
    throw new ApiError(404, 'Share link not found')
  }
  return link
}

export async function updateShareLink(
  workspaceId: string,
  actorId: string,
  linkId: string,
  updates: { password?: string | null; expiresAt?: string | null; allowDownload?: boolean; viewOnly?: boolean },
) {
  const link = await getShareLinkOrThrow(workspaceId, linkId)

  if (updates.password !== undefined) {
    link.passwordHash = updates.password ? await hashPassword(updates.password) : null
  }
  if (updates.expiresAt !== undefined) {
    link.expiresAt = updates.expiresAt ? new Date(updates.expiresAt) : null
  }
  if (updates.allowDownload !== undefined) link.allowDownload = updates.allowDownload
  if (updates.viewOnly !== undefined) link.viewOnly = updates.viewOnly

  await link.save()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.SHARELINK_UPDATE,
    targetType: 'shareLink',
    targetId: linkId,
  })
  return link
}

export async function revokeShareLink(workspaceId: string, actorId: string, linkId: string) {
  const link = await getShareLinkOrThrow(workspaceId, linkId)
  link.revokedAt = new Date()
  await link.save()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.SHARELINK_REVOKE,
    targetType: 'shareLink',
    targetId: linkId,
  })
}
