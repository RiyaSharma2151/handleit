import { Schema, model, type InferSchemaType } from 'mongoose'
import { softDeletePlugin, type SoftDeleteModel } from '../plugins/softDelete.plugin'

const fileSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    folderId: { type: Schema.Types.ObjectId, ref: 'Folder', default: null, index: true },
    originalName: { type: String, required: true, trim: true },
    storageKey: { type: String, required: true },
    mimeType: { type: String, required: true },
    sizeBytes: { type: Number, required: true },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
)

fileSchema.plugin(softDeletePlugin)
fileSchema.index({ workspaceId: 1, folderId: 1, deletedAt: 1 })

export type FileDoc = InferSchemaType<typeof fileSchema>

export const File = model<FileDoc, SoftDeleteModel<FileDoc>>('File', fileSchema)
