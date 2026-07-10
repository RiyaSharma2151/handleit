import { Router } from 'express'
import { loginHandler, registerHandler } from '../controllers/auth.controller'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.post('/register', asyncHandler(registerHandler))
router.post('/login', asyncHandler(loginHandler))

export default router
