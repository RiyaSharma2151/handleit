import { Router } from 'express'
import { listActivityHandler } from '../controllers/activity.controller'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router({ mergeParams: true })

router.get('/', asyncHandler(listActivityHandler))

export default router
