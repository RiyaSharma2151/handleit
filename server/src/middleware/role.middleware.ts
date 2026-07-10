import type { NextFunction, Request, Response } from 'express'
import { WorkspaceMember } from '../models/WorkspaceMember.model'
import { ApiError } from '../utils/ApiError'
import type { WorkspaceRole } from '../types/roles'

export async function loadWorkspaceMember(req: Request, _res: Response, next: NextFunction) {
  try {
    const { workspaceId } = req.params
    const member = await WorkspaceMember.findOne({ workspaceId, userId: req.user!.id, status: 'active' })
    if (!member) {
      throw new ApiError(403, 'You are not a member of this workspace')
    }
    req.member = member
    next()
  } catch (err) {
    next(err)
  }
}

export function requireWorkspaceRole(...roles: WorkspaceRole[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.member || !roles.includes(req.member.role as WorkspaceRole)) {
      next(new ApiError(403, 'You do not have permission to perform this action'))
      return
    }
    next()
  }
}
