import { Router } from 'express'
import {
  getPublicShareContentHandler,
  getPublicShareMetaHandler,
  unlockShareLinkHandler,
} from '../controllers/public.controller'
import { asyncHandler } from '../utils/asyncHandler'

const router = Router()

router.get('/share/:token', asyncHandler(getPublicShareMetaHandler))
router.post('/share/:token/unlock', asyncHandler(unlockShareLinkHandler))
router.get('/share/:token/content', asyncHandler(getPublicShareContentHandler))

export default router
