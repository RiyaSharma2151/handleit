import multer from 'multer'
import { env } from '../config/env'

export const uploadSingleFile = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: env.maxFileSizeMb * 1024 * 1024 },
}).single('file')
