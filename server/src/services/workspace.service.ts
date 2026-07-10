import { Workspace } from '../models/Workspace.model'
import { WorkspaceMember } from '../models/WorkspaceMember.model'
import { ApiError } from '../utils/ApiError'
import { logActivity } from './activityLog.service'
import { ActivityAction } from '../utils/activityActions'

export async function listMyWorkspaces(userId: string) {
  const memberships = await WorkspaceMember.find({ userId, status: 'active' }).lean()
  const workspaceIds = memberships.map((m) => m.workspaceId)
  const workspaces = await Workspace.find({ _id: { $in: workspaceIds } }).lean()

  const roleByWorkspaceId = new Map(memberships.map((m) => [String(m.workspaceId), m.role]))

  return workspaces.map((workspace) => ({
    ...workspace,
    role: roleByWorkspaceId.get(String(workspace._id)),
  }))
}

export async function createWorkspace(userId: string, name: string, type: string) {
  const workspace = await Workspace.create({ name, type, ownerId: userId })
  await WorkspaceMember.create({
    workspaceId: workspace._id,
    userId,
    role: 'owner',
    invitedBy: userId,
    status: 'active',
  })
  await logActivity({
    actorId: userId,
    workspaceId: String(workspace._id),
    action: ActivityAction.WORKSPACE_CREATE,
    targetType: 'workspace',
    targetId: String(workspace._id),
    metadata: { name, type },
  })
  return workspace
}

export async function getWorkspace(workspaceId: string) {
  const workspace = await Workspace.findById(workspaceId)
  if (!workspace) {
    throw new ApiError(404, 'Workspace not found')
  }
  return workspace
}

export async function updateWorkspace(
  workspaceId: string,
  actorId: string,
  updates: { name?: string; type?: string },
) {
  const workspace = await getWorkspace(workspaceId)
  if (updates.name !== undefined) workspace.name = updates.name
  if (updates.type !== undefined) workspace.type = updates.type as typeof workspace.type
  await workspace.save()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.WORKSPACE_UPDATE,
    targetType: 'workspace',
    targetId: workspaceId,
    metadata: updates,
  })
  return workspace
}

export async function deleteWorkspace(workspaceId: string, actorId: string) {
  const workspace = await getWorkspace(workspaceId)
  await workspace.softDelete()
  await logActivity({
    actorId,
    workspaceId,
    action: ActivityAction.WORKSPACE_DELETE,
    targetType: 'workspace',
    targetId: workspaceId,
    metadata: { name: workspace.name },
  })
}
