import { Router } from 'express'
import { getMeHandler } from '../controllers/users.controller'
import { requireAuth } from '../middleware/auth.middleware'

const router = Router()

router.get('/me', requireAuth, getMeHandler)

export default router
