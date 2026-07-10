import { Schema, model, type InferSchemaType } from 'mongoose'

const shareLinkSchema = new Schema(
  {
    workspaceId: { type: Schema.Types.ObjectId, ref: 'Workspace', required: true, index: true },
    fileId: { type: Schema.Types.ObjectId, ref: 'File', required: true, index: true },
    token: { type: String, required: true, unique: true },
    passwordHash: { type: String, default: null },
    expiresAt: { type: Date, default: null },
    allowDownload: { type: Boolean, default: true },
    viewOnly: { type: Boolean, default: false },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true },
)

export type ShareLinkDoc = InferSchemaType<typeof shareLinkSchema>

export const ShareLink = model('ShareLink', shareLinkSchema)
