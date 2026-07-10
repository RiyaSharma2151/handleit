import type { Request, Response } from 'express'
import * as publicService from '../services/public.service'
import { unlockShareLinkSchema } from '../validators/shareLink.validators'

export async function getPublicShareMetaHandler(req: Request, res: Response) {
  const meta = await publicService.getPublicMeta(req.params.token)
  res.json(meta)
}

export async function unlockShareLinkHandler(req: Request, res: Response) {
  const { password } = unlockShareLinkSchema.parse(req.body)
  const accessToken = await publicService.unlockShareLink(req.params.token, password)
  res.json({ accessToken })
}

export async function getPublicShareContentHandler(req: Request, res: Response) {
  const accessToken = typeof req.query.access === 'string' ? req.query.access : undefined
  const { stream, file, allowDownload } = await publicService.getShareLinkContent(req.params.token, accessToken)

  const wantsDownload = req.query.download === '1'
  const disposition = wantsDownload && allowDownload ? 'attachment' : 'inline'
  res.setHeader('Content-Type', file.mimeType)
  res.setHeader('Content-Disposition', `${disposition}; filename="${encodeURIComponent(file.originalName)}"`)
  stream.pipe(res)
}
