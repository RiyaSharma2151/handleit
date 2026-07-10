import { Router } from 'express'
import {
  createFolderHandler,
  deleteFolderHandler,
  listFoldersHandler,
  renameFolderHandler,
} from '../controllers/folder.controller'
import { requireWorkspaceRole } from '../middleware/role.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

const CAN_EDIT = ['owner', 'admin', 'member'] as const

router.get('/', asyncHandler(listFoldersHandler))
router.post('/', requireWorkspaceRole(...CAN_EDIT), asyncHandler(createFolderHandler))
router.patch('/:folderId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(renameFolderHandler))
router.delete('/:folderId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(deleteFolderHandler))

export default router
