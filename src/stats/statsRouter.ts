import { Router } from 'express'

const requests: { path: string; at: number }[] = []

export function countByPath(path: string): number {
  let total = 0
  for (const r of requests) {
    if (r.path == path) total++
  }
  return total
}

export const statsRouter = Router()

statsRouter.get('/stats/requests', (req, res) => {
  const path = String(req.query.path ?? '/health')
  res.json({ path, total: countByPath(path) })
})
