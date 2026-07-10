import { ActivityLog } from '../models/ActivityLog.model'
import type { ActivityActionType, ActivityTargetType } from '../utils/activityActions'

interface LogActivityInput {
  actorId: string
  workspaceId?: string | null
  action: ActivityActionType
  targetType?: ActivityTargetType
  targetId?: string
  metadata?: Record<string, unknown>
}

export async function logActivity(input: LogActivityInput) {
  try {
    await ActivityLog.create({
      actorId: input.actorId,
      workspaceId: input.workspaceId ?? null,
      action: input.action,
      targetType: input.targetType ?? null,
      targetId: input.targetId ?? null,
      metadata: input.metadata ?? {},
    })
  } catch (err) {
    console.error('Failed to record activity log', err)
  }
}

export async function listActivity(workspaceId: string, page: number, pageSize: number) {
  const [entries, total] = await Promise.all([
    ActivityLog.find({ workspaceId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .populate('actorId', 'name email')
      .lean(),
    ActivityLog.countDocuments({ workspaceId }),
  ])

  return {
    entries: entries.map((entry) => ({
      id: entry._id,
      actor: entry.actorId,
      action: entry.action,
      targetType: entry.targetType,
      targetId: entry.targetId,
      metadata: entry.metadata,
      createdAt: entry.createdAt,
    })),
    total,
    page,
    pageSize,
  }
}
