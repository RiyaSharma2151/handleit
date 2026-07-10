import type { Request, Response } from 'express'
import * as activityLogService from '../services/activityLog.service'
import { listActivityQuerySchema } from '../validators/activity.validators'

export async function listActivityHandler(req: Request, res: Response) {
  const { page, pageSize } = listActivityQuerySchema.parse(req.query)
  const result = await activityLogService.listActivity(req.params.workspaceId, page, pageSize)
  res.json(result)
}
