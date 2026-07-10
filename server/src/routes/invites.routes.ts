import { Router } from 'express'
import {
  acceptInviteHandler,
  declineInviteHandler,
  listMyInvitesHandler,
} from '../controllers/invite.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.use(requireAuth)

router.get('/', asyncHandler(listMyInvitesHandler))
router.post('/:memberId/accept', asyncHandler(acceptInviteHandler))
router.post('/:memberId/decline', asyncHandler(declineInviteHandler))

export default router
