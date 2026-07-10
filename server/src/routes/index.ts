import { Router } from 'express'
import authRoutes from './auth.routes'
import usersRoutes from './users.routes'
import workspacesRoutes from './workspaces.routes'
import invitesRoutes from './invites.routes'
import publicRoutes from './public.routes'

const router = Router()

router.use('/auth', authRoutes)
router.use('/users', usersRoutes)
router.use('/workspaces', workspacesRoutes)
router.use('/invites', invitesRoutes)
router.use('/public', publicRoutes)

export default router
