import type { Request, Response } from 'express'
import * as searchService from '../services/search.service'
import { searchQuerySchema } from '../validators/search.validators'

export async function searchWorkspaceHandler(req: Request, res: Response) {
  const { q } = searchQuerySchema.parse(req.query)
  const results = await searchService.searchWorkspace(req.params.workspaceId, q)
  res.json(results)
}
