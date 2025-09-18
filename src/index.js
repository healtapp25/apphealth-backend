import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'
import { pool } from './db.js'
import healthRouter from './routes/health.js'
import usersRouter from './routes/users.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8080

app.use(helmet())
app.use(cors({ origin: '*'}))
app.use(express.json())

// Simple root
app.get('/', (req, res) => {
  res.json({ name: 'apphealth-backend', status: 'ok' })
})

// Routers
app.use('/api/health', healthRouter)
app.use('/api/users', usersRouter)

// Example: test DB on startup
async function testDb() {
  try {
    const { rows } = await pool.query('SELECT NOW() as now')
    console.log('[Startup] DB connected. NOW =', rows[0].now)
  } catch (err) {
    console.error('[Startup] DB connection error:', err.message)
  }
}

app.listen(PORT, async () => {
  console.log(`[Server] Running on port ${PORT}`)
  await testDb()
})
