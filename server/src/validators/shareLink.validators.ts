import { z } from 'zod'

export const createShareLinkSchema = z.object({
  fileId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid file id'),
  password: z.string().min(1).optional(),
  expiresAt: z.string().datetime().optional(),
  allowDownload: z.boolean().default(true),
  viewOnly: z.boolean().default(false),
})

export const updateShareLinkSchema = z.object({
  password: z.string().min(1).nullable().optional(),
  expiresAt: z.string().datetime().nullable().optional(),
  allowDownload: z.boolean().optional(),
  viewOnly: z.boolean().optional(),
})

export const unlockShareLinkSchema = z.object({
  password: z.string().min(1, 'Password is required'),
})
