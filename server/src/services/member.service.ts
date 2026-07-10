import { User } from '../models/User.model'
import { WorkspaceMember } from '../models/WorkspaceMember.model'
import { ApiError } from '../utils/ApiError'
import type { WorkspaceRole } from '../types/roles'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

export async function listMembers(workspaceId: string) {
  const members = await WorkspaceMember.find({ workspaceId }).populate('userId', 'name email avatarUrl').lean()
  return members.map((m) => ({
    id: m._id,
    role: m.role,
    status: m.status,
    user: m.userId,
    createdAt: m.createdAt,
  }))
}

export async function inviteMember(workspaceId: string, invitedBy: string, email: string, role: WorkspaceRole) {
  const user = await User.findOne({ email: email.toLowerCase() })
  if (!user) {
    throw new ApiError(404, 'No DocVault account found with this email. Ask them to register first.')
  }

  const existing = await WorkspaceMember.findOne({ workspaceId, userId: user.id })
  if (existing) {
    throw new ApiError(409, 'This user is already a member of the workspace')
  }

  const member = await WorkspaceMember.create({ workspaceId, userId: user.id, role, invitedBy })
  await logActivity({
    actorId: invitedBy,
    workspaceId,
    action: ActivityAction.MEMBER_INVITE,
    targetType: 'member',
    targetId: String(member._id),
    metadata: { email, role },
  })
  return member.populate('userId', 'name email avatarUrl')
}

async function getMemberOrThrow(workspaceId: string, memberId: string) {
  const member = await WorkspaceMember.findOne({ _id: memberId, workspaceId })
  if (!member) {
    throw new ApiError(404, 'Member not found')
  }
  return member
}

export async function changeMemberRole(workspaceId: string, actorId: string, memberId: string, role: WorkspaceRole) {
  const member = await getMemberOrThrow(workspaceId, memberId)
  if (member.role === 'owner') {
    throw new ApiError(400, "The workspace owner's role cannot be changed")
  }
  const previousRole = member.role
  member.role = role
  await member.save()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.MEMBER_ROLE_CHANGE,
    targetType: 'member',
    targetId: memberId,
    metadata: { from: previousRole, to: role },
  })
  return member.populate('userId', 'name email avatarUrl')
}

export async function removeMember(workspaceId: string, actorId: string, memberId: string) {
  const member = await getMemberOrThrow(workspaceId, memberId)
  if (member.role === 'owner') {
    throw new ApiError(400, 'The workspace owner cannot be removed')
  }
  await member.deleteOne()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.MEMBER_REMOVE,
    targetType: 'member',
    targetId: memberId,
  })
}
