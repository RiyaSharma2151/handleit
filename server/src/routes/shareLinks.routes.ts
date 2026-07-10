import { Router } from 'express'
import {
  createShareLinkHandler,
  listShareLinksHandler,
  revokeShareLinkHandler,
  updateShareLinkHandler,
} from '../controllers/shareLink.controller'
import { requireWorkspaceRole } from '../middleware/role.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

const CAN_EDIT = ['owner', 'admin', 'member'] as const

router.get('/', asyncHandler(listShareLinksHandler))
router.post('/', requireWorkspaceRole(...CAN_EDIT), asyncHandler(createShareLinkHandler))
router.patch('/:linkId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(updateShareLinkHandler))
router.delete('/:linkId', requireWorkspaceRole(...CAN_EDIT), asyncHandler(revokeShareLinkHandler))

export default router
