import { Router } from 'express'
import {
  createWorkspaceHandler,
  deleteWorkspaceHandler,
  getWorkspaceHandler,
  listWorkspacesHandler,
  updateWorkspaceHandler,
} from '../controllers/workspace.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { loadWorkspaceMember, requireWorkspaceRole } from '../middleware/role.middleware'
import { asyncHandler } from '../utils/asyncHandler'
import membersRouter from './members.routes'
import foldersRouter from './folders.routes'
import filesRouter from './files.routes'
import activityRouter from './activity.routes'
import trashRouter from './trash.routes'
import searchRouter from './search.routes'
import shareLinksRouter from './shareLinks.routes'

const router = Router()

router.use(requireAuth)

router.get('/', asyncHandler(listWorkspacesHandler))
router.post('/', asyncHandler(createWorkspaceHandler))
router.get('/:workspaceId', loadWorkspaceMember, asyncHandler(getWorkspaceHandler))
router.patch(
  '/:workspaceId',
  loadWorkspaceMember,
  requireWorkspaceRole('owner', 'admin'),
  asyncHandler(updateWorkspaceHandler),
)
router.delete('/:workspaceId', loadWorkspaceMember, requireWorkspaceRole('owner'), asyncHandler(deleteWorkspaceHandler))

router.use('/:workspaceId/members', loadWorkspaceMember, membersRouter)
router.use('/:workspaceId/folders', loadWorkspaceMember, foldersRouter)
router.use('/:workspaceId/files', loadWorkspaceMember, filesRouter)
router.use('/:workspaceId/activity', loadWorkspaceMember, activityRouter)
router.use('/:workspaceId/trash', loadWorkspaceMember, trashRouter)
router.use('/:workspaceId/search', loadWorkspaceMember, searchRouter)
router.use('/:workspaceId/share-links', loadWorkspaceMember, shareLinksRouter)

export default router
