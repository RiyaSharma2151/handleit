import type { Request, Response } from 'express'
import * as folderService from '../services/folder.service'
import { createFolderSchema, renameFolderSchema } from '../validators/folder.validators'

export async function listFoldersHandler(req: Request, res: Response) {
  const folders = await folderService.listFolders(req.params.workspaceId)
  res.json({ folders })
}

export async function createFolderHandler(req: Request, res: Response) {
  const { name } = createFolderSchema.parse(req.body)
  const folder = await folderService.createFolder(req.params.workspaceId, req.user!.id, name)
  res.status(201).json({ folder })
}

export async function renameFolderHandler(req: Request, res: Response) {
  const { name } = renameFolderSchema.parse(req.body)
  const folder = await folderService.renameFolder(req.params.workspaceId, req.user!.id, req.params.folderId, name)
  res.json({ folder })
}

export async function deleteFolderHandler(req: Request, res: Response) {
  await folderService.deleteFolder(req.params.workspaceId, req.user!.id, req.params.folderId)
  res.status(204).send()
}
