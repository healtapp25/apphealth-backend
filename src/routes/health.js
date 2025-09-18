import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const nowRes = await query('SELECT NOW() as now')
    res.json({ status: 'ok', now: nowRes.rows[0].now })
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message })
  }
})

export default router
