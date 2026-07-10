import { Schema, model, type InferSchemaType } from 'mongoose'
import { softDeletePlugin, type SoftDeleteModel } from '../plugins/softDelete.plugin'

export const WORKSPACE_TYPES = ['office', 'home', 'school', 'client', 'other'] as const

const workspaceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    type: { type: String, enum: WORKSPACE_TYPES, default: 'other' },
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  },
  { timestamps: true },
)

workspaceSchema.plugin(softDeletePlugin)

export type WorkspaceDoc = InferSchemaType<typeof workspaceSchema>

export const Workspace = model<WorkspaceDoc, SoftDeleteModel<WorkspaceDoc>>('Workspace', workspaceSchema)
