import express from 'express'
import { statsRouter } from './stats/statsRouter'

export function createApp(): express.Express {
  const app = express()
  app.use(express.json())

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' })
  })

  app.use(statsRouter)

  return app
}
