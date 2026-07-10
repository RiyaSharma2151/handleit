import { z } from 'zod'

const objectIdString = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid id')

export const listFilesQuerySchema = z.object({
  folderId: objectIdString.optional(),
})

export const uploadFileBodySchema = z.object({
  folderId: objectIdString.optional(),
})

export const updateFileSchema = z.object({
  originalName: z.string().min(1).max(255).optional(),
  folderId: objectIdString.nullable().optional(),
})
