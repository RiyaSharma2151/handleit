import { z } from 'zod'
import { WORKSPACE_TYPES } from '../models/Workspace.model'

export const createWorkspaceSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  type: z.enum(WORKSPACE_TYPES).default('other'),
})

export const updateWorkspaceSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  type: z.enum(WORKSPACE_TYPES).optional(),
})
