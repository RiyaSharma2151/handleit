import { Router } from 'express'
import { changePasswordHandler, getMeHandler, updateProfileHandler } from '../controllers/users.controller'
import { requireAuth } from '../middleware/auth.middleware'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.use(requireAuth)

router.get('/me', getMeHandler)
router.patch('/me', asyncHandler(updateProfileHandler))
router.patch('/me/password', asyncHandler(changePasswordHandler))

export default router
