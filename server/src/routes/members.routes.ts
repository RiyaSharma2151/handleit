import { Router } from 'express'
import {
  changeMemberRoleHandler,
  inviteMemberHandler,
  listMembersHandler,
  removeMemberHandler,
} from '../controllers/member.controller'
import { requireWorkspaceRole } from '../middleware/role.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

router.get('/', asyncHandler(listMembersHandler))
router.post('/', requireWorkspaceRole('owner', 'admin'), asyncHandler(inviteMemberHandler))
router.patch('/:memberId', requireWorkspaceRole('owner', 'admin'), asyncHandler(changeMemberRoleHandler))
router.delete('/:memberId', requireWorkspaceRole('owner', 'admin'), asyncHandler(removeMemberHandler))

export default router
