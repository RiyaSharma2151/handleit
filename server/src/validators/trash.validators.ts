import { z } from 'zod'

export const trashTargetTypeSchema = z.enum(['folder', 'file'])
