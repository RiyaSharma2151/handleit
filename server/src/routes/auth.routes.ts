import { Router } from 'express'
import {
  forgotPasswordHandler,
  loginHandler,
  registerHandler,
  resetPasswordHandler,
} from '../controllers/auth.controller'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.post('/register', asyncHandler(registerHandler))
router.post('/login', asyncHandler(loginHandler))
router.post('/forgot-password', asyncHandler(forgotPasswordHandler))
router.post('/reset-password', asyncHandler(resetPasswordHandler))

export default router
