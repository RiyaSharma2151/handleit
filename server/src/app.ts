import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import { env } from './config/env'
import routes from './routes'
import { errorMiddleware } from './middleware/error.middleware'
import { notFoundMiddleware } from './middleware/notFound.middleware'

export function createApp() {
  const app = express()

  app.use(cors({ origin: env.clientOrigin }))
  app.use(express.json())
  app.use(morgan('dev'))

  app.use('/api', routes)

  app.use(notFoundMiddleware)
  app.use(errorMiddleware)

  return app
}
