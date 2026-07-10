import type { HydratedDocument } from 'mongoose'
import type { UserDoc } from '../../models/User.model'
import type { WorkspaceMemberDoc } from '../../models/WorkspaceMember.model'

declare global {
  namespace Express {
    interface Request {
      user?: HydratedDocument<UserDoc>
      member?: HydratedDocument<WorkspaceMemberDoc>
    }
  }
}

export {}
