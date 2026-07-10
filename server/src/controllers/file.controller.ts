import type { Request, Response } from 'express'
import * as fileService from '../services/file.service'
import { ApiError } from '../utils/ApiError'
import { listFilesQuerySchema, updateFileSchema, uploadFileBodySchema } from '../validators/file.validators'

export async function listFilesHandler(req: Request, res: Response) {
  const { folderId } = listFilesQuerySchema.parse(req.query)
  const files = await fileService.listFiles(req.params.workspaceId, folderId)
  res.json({ files })
}

export async function uploadFileHandler(req: Request, res: Response) {
  if (!req.file) {
    throw new ApiError(400, 'No file was uploaded')
  }
  const { folderId } = uploadFileBodySchema.parse(req.body)
  const file = await fileService.uploadFile(req.params.workspaceId, req.user!.id, folderId, req.file)
  res.status(201).json({ file })
}

export async function getFileHandler(req: Request, res: Response) {
  const file = await fileService.getFile(req.params.workspaceId, req.params.fileId)
  res.json({ file })
}

export async function updateFileHandler(req: Request, res: Response) {
  const updates = updateFileSchema.parse(req.body)
  const file = await fileService.updateFile(req.params.workspaceId, req.user!.id, req.params.fileId, updates)
  res.json({ file })
}

export async function deleteFileHandler(req: Request, res: Response) {
  await fileService.deleteFile(req.params.workspaceId, req.user!.id, req.params.fileId)
  res.status(204).send()
}

export async function getFileContentHandler(req: Request, res: Response) {
  const file = await fileService.getFile(req.params.workspaceId, req.params.fileId)
  const stream = await fileService.getFileStream(file)

  const disposition = req.query.download === '1' ? 'attachment' : 'inline'
  res.setHeader('Content-Type', file.mimeType)
  res.setHeader('Content-Disposition', `${disposition}; filename="${encodeURIComponent(file.originalName)}"`)
  stream.pipe(res)
}
