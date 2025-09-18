import pg from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const { Pool } = pg

// Supabase Postgres geralmente requer SSL
// Se sua DATABASE_URL não tiver sslmode, ativamos via ssl: { rejectUnauthorized: false }
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  console.error('[DB] DATABASE_URL não definido. Configure no .env')
}

export const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
})

export async function query(text, params) {
  const start = Date.now()
  const res = await pool.query(text, params)
  const duration = Date.now() - start
  console.log('[DB] executed', { text, duration, rows: res.rowCount })
  return res
}
