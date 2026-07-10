import { Schema, model, type InferSchemaType } from 'mongoose'
import { softDeletePlugin, type SoftDeleteModel } from '../plugins/softDelete.plugin'

const folderSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    name: { type: String, required: true, trim: true },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
)

folderSchema.plugin(softDeletePlugin)
folderSchema.index({ workspaceId: 1, deletedAt: 1 })

export type FolderDoc = InferSchemaType<typeof folderSchema>

export const Folder = model<FolderDoc, SoftDeleteModel<FolderDoc>>('Folder', folderSchema)
