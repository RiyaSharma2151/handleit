import type { Request, Response } from 'express'
import * as trashService from '../services/trash.service'
import { trashTargetTypeSchema } from '../validators/trash.validators'

export async function listTrashHandler(req: Request, res: Response) {
  const trash = await trashService.listTrash(req.params.workspaceId)
  res.json(trash)
}

export async function restoreHandler(req: Request, res: Response) {
  const targetType = trashTargetTypeSchema.parse(req.params.targetType)
  const result = await trashService.restore(req.params.workspaceId, req.user!.id, targetType, req.params.targetId)
  res.json({ [targetType]: result })
}

export async function permanentDeleteHandler(req: Request, res: Response) {
  const targetType = trashTargetTypeSchema.parse(req.params.targetType)
  await trashService.permanentlyDelete(req.params.workspaceId, req.user!.id, targetType, req.params.targetId)
  res.status(204).send()
}
