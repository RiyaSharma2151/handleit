import { Schema, model, type InferSchemaType } from 'mongoose'
import { WORKSPACE_ROLES } from '../types/roles'

const workspaceMemberSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    role: { type: String, enum: WORKSPACE_ROLES, required: true },
    invitedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['pending', 'active'], default: 'pending' },
  },
  { timestamps: true },
)

workspaceMemberSchema.index({ workspaceId: 1, userId: 1 }, { unique: true })

export type WorkspaceMemberDoc = InferSchemaType<typeof workspaceMemberSchema>

export const WorkspaceMember = model('WorkspaceMember', workspaceMemberSchema)
