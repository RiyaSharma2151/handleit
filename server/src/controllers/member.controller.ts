import type { Request, Response } from 'express'
import * as memberService from '../services/member.service'
import { changeMemberRoleSchema, inviteMemberSchema } from '../validators/member.validators'
import type { WorkspaceRole } from '../types/roles'

export async function listMembersHandler(req: Request, res: Response) {
  const members = await memberService.listMembers(req.params.workspaceId)
  res.json({ members })
}

export async function inviteMemberHandler(req: Request, res: Response) {
  const { email, role } = inviteMemberSchema.parse(req.body)
  const member = await memberService.inviteMember(req.params.workspaceId, req.user!.id, email, role as WorkspaceRole)
  res.status(201).json({ member })
}

export async function changeMemberRoleHandler(req: Request, res: Response) {
  const { role } = changeMemberRoleSchema.parse(req.body)
  const member = await memberService.changeMemberRole(
    req.params.workspaceId,
    req.user!.id,
    req.params.memberId,
    role as WorkspaceRole,
  )
  res.json({ member })
}

export async function removeMemberHandler(req: Request, res: Response) {
  await memberService.removeMember(req.params.workspaceId, req.user!.id, req.params.memberId)
  res.status(204).send()
}
