import { Router } from 'express'
import { searchWorkspaceHandler } from '../controllers/search.controller'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

router.get('/', asyncHandler(searchWorkspaceHandler))

export default router
