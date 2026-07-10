import { Router } from 'express'
import { listTrashHandler, permanentDeleteHandler, restoreHandler } from '../controllers/trash.controller'
import { requireWorkspaceRole } from '../middleware/role.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

const CAN_EDIT = ['owner', 'admin', 'member'] as const

router.get('/', asyncHandler(listTrashHandler))
router.post('/:targetType/:targetId/restore', requireWorkspaceRole(...CAN_EDIT), asyncHandler(restoreHandler))
router.delete('/:targetType/:targetId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(permanentDeleteHandler))

export default router
