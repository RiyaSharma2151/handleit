import { WorkspaceMember } from '../models/WorkspaceMember.model'
import { ApiError } from '../utils/ApiError'

export async function listMyInvites(userId: string) {
  const invites = await WorkspaceMember.find({ userId, status: 'pending' })
    .populate('workspaceId', 'name type')
    .populate('invitedBy', 'name email')
    .lean()

  return invites.map((invite) => ({
    id: invite._id,
    role: invite.role,
    workspace: invite.workspaceId,
    invitedBy: invite.invitedBy,
    createdAt: invite.createdAt,
  }))
}

async function getPendingInviteOrThrow(userId: string, memberId: string) {
  const invite = await WorkspaceMember.findOne({ _id: memberId, userId, status: 'pending' })
  if (!invite) {
    throw new ApiError(404, 'Invite not found')
  }
  return invite
}

export async function acceptInvite(userId: string, memberId: string) {
  const invite = await getPendingInviteOrThrow(userId, memberId)
  invite.status = 'active'
  await invite.save()
  return invite
}

export async function declineInvite(userId: string, memberId: string) {
  const invite = await getPendingInviteOrThrow(userId, memberId)
  await invite.deleteOne()
}
