import type { Request, Response } from 'express'
import * as shareLinkService from '../services/shareLink.service'
import { createShareLinkSchema, updateShareLinkSchema } from '../validators/shareLink.validators'
import { env } from '../config/env'

function toShareLinkResponse(link: { toObject: () => Record<string, unknown> }) {
  const obj = link.toObject()
  delete obj.passwordHash
  return { ...obj, hasPassword: Boolean((link as unknown as { passwordHash?: string }).passwordHash) }
}

export async function listShareLinksHandler(req: Request, res: Response) {
  const fileId = String(req.query.fileId ?? '')
  const links = await shareLinkService.listShareLinksForFile(req.params.workspaceId, fileId)
  res.json({
    shareLinks: links.map((link) => ({
      ...toShareLinkResponse(link),
      url: `${env.clientOrigin}/share/${link.token}`,
    })),
  })
}

export async function createShareLinkHandler(req: Request, res: Response) {
  const input = createShareLinkSchema.parse(req.body)
  const link = await shareLinkService.createShareLink(req.params.workspaceId, req.user!.id, input)
  res.status(201).json({ shareLink: { ...toShareLinkResponse(link), url: `${env.clientOrigin}/share/${link.token}` } })
}

export async function updateShareLinkHandler(req: Request, res: Response) {
  const updates = updateShareLinkSchema.parse(req.body)
  const link = await shareLinkService.updateShareLink(req.params.workspaceId, req.user!.id, req.params.linkId, updates)
  res.json({ shareLink: { ...toShareLinkResponse(link), url: `${env.clientOrigin}/share/${link.token}` } })
}

export async function revokeShareLinkHandler(req: Request, res: Response) {
  await shareLinkService.revokeShareLink(req.params.workspaceId, req.user!.id, req.params.linkId)
  res.status(204).send()
}
