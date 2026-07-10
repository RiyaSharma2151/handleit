import { Schema, model, type InferSchemaType } from 'mongoose'
import { TARGET_TYPES } from '../utils/activityActions'

const activityLogSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', default: null, index: true },
    actorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true },
    targetType: { type: String, enum: TARGET_TYPES, default: null },
    targetId: { type: Schema.Types.ObjectId, default: null },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
)

activityLogSchema.index({ workspaceId: 1, createdAt: -1 })

export type ActivityLogDoc = InferSchemaType<typeof activityLogSchema>

export const ActivityLog = model('ActivityLog', activityLogSchema)
