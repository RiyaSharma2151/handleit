import { z } from 'zod'
import { WORKSPACE_ROLES } from '../types/roles'

const INVITABLE_ROLES = WORKSPACE_ROLES.filter((role) => role !== 'owner') as Exclude<
  (typeof WORKSPACE_ROLES)[number],
  'owner'
>[]

export const inviteMemberSchema = z.object({
  email: z.string().email(),
  role: z.enum(INVITABLE_ROLES as [string, ...string[]]),
})

export const changeMemberRoleSchema = z.object({
  role: z.enum(INVITABLE_ROLES as [string, ...string[]]),
})
