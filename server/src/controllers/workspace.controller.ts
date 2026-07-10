import type { Request, Response } from 'express'
import * as workspaceService from '../services/workspace.service'
import { createWorkspaceSchema, updateWorkspaceSchema } from '../validators/workspace.validators'

export async function listWorkspacesHandler(req: Request, res: Response) {
  const workspaces = await workspaceService.listMyWorkspaces(req.user!.id)
  res.json({ workspaces })
}

export async function createWorkspaceHandler(req: Request, res: Response) {
  const { name, type } = createWorkspaceSchema.parse(req.body)
  const workspace = await workspaceService.createWorkspace(req.user!.id, name, type)
  res.status(201).json({ workspace: { ...workspace.toObject(), role: 'owner' } })
}

export async function getWorkspaceHandler(req: Request, res: Response) {
  const workspace = await workspaceService.getWorkspace(req.params.workspaceId)
  res.json({ workspace: { ...workspace.toObject(), role: req.member!.role } })
}

export async function updateWorkspaceHandler(req: Request, res: Response) {
  const updates = updateWorkspaceSchema.parse(req.body)
  const workspace = await workspaceService.updateWorkspace(req.params.workspaceId, req.user!.id, updates)
  res.json({ workspace: { ...workspace.toObject(), role: req.member!.role } })
}

export async function deleteWorkspaceHandler(req: Request, res: Response) {
  await workspaceService.deleteWorkspace(req.params.workspaceId, req.user!.id)
  res.status(204).send()
}
