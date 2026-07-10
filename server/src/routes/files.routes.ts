import { Router } from 'express'
import {
  deleteFileHandler,
  getFileContentHandler,
  getFileHandler,
  listFilesHandler,
  updateFileHandler,
  uploadFileHandler,
} from '../controllers/file.controller'
import { requireWorkspaceRole } from '../middleware/role.middleware'
import { uploadSingleFile } from '../middleware/upload.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

const CAN_EDIT = ['owner', 'admin', 'member'] as const

router.get('/', asyncHandler(listFilesHandler))
router.post('/', requireWorkspaceRole(...CAN_EDIT), uploadSingleFile, asyncHandler(uploadFileHandler))
router.get('/:fileId', asyncHandler(getFileHandler))
router.get('/:fileId/content', asyncHandler(getFileContentHandler))
router.patch('/:fileId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(updateFileHandler))
router.delete('/:fileId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(deleteFileHandler))

export default router
