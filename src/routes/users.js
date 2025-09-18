import { Router } from 'express'
import { query } from '../db.js'

const router = Router()

// Lista usuários (limite seguro)
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit || '50', 10), 100)
    const { rows } = await query(
      `SELECT id, email, name, avatar_url, created_at, updated_at
       FROM users
       ORDER BY created_at DESC
       LIMIT $1`,
      [limit]
    )
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Cria usuário básico (ajuste conforme sua regra de negócio)
router.post('/', async (req, res) => {
  try {
    const { email, name, avatar_url } = req.body
    if (!email) return res.status(400).json({ message: 'email é obrigatório' })

    const { rows } = await query(
      `INSERT INTO users (email, name, avatar_url)
       VALUES ($1, $2, COALESCE($3, ''))
       RETURNING id, email, name, avatar_url, created_at, updated_at`,
      [email, name || '', avatar_url || '']
    )

    res.status(201).json(rows[0])
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
