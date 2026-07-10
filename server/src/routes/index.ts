import { Router } from 'express'
import authRoutes from './auth.routes'
import usersRoutes from './users.routes'
import workspacesRoutes from './workspaces.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/users', usersRoutes)
router.use('/workspaces', workspacesRoutes)

export default router
