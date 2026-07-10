import type { Request, Response } from 'express'
import * as inviteService from '../services/invite.service'

export async function listMyInvitesHandler(req: Request, res: Response) {
  const invites = await inviteService.listMyInvites(req.user!.id)
  res.json({ invites })
}

export async function acceptInviteHandler(req: Request, res: Response) {
  await inviteService.acceptInvite(req.user!.id, req.params.memberId)
  res.status(204).send()
}

export async function declineInviteHandler(req: Request, res: Response) {
  await inviteService.declineInvite(req.user!.id, req.params.memberId)
  res.status(204).send()
}
