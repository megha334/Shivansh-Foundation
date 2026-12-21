import { Pool } from "pg"

const globalForPg = globalThis as unknown as {
  pgPool?: Pool
}

function createPool() {
  const connectionString = process.env.DATABASE_URL

  if (!connectionString) {
    throw new Error("DATABASE_URL is missing in .env.local")
  }

  return new Pool({
    connectionString,
    ssl:
      process.env.DATABASE_SSL === "true"
        ? { rejectUnauthorized: true }
        : undefined,
  })
}

const pool = globalForPg.pgPool ?? createPool()

if (process.env.NODE_ENV !== "production") {
  globalForPg.pgPool = pool
}

export default pool
