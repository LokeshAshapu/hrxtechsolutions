import { Pool } from 'pg';

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool {
  if (!globalForPg.pgPool) {
    const connectionString =
      process.env.DATABASE_URL ||
      'postgresql://postgres:postgres@localhost:5432/proctorguard';
    globalForPg.pgPool = new Pool({ connectionString });
  }
  return globalForPg.pgPool;
}

let tableReady = false;

export async function ensurePortalSubmissionsTable(): Promise<void> {
  if (tableReady) return;
  const pool = getPool();
  await pool.query(`
    CREATE TABLE IF NOT EXISTS portal_submissions (
      id SERIAL PRIMARY KEY,
      submission_type VARCHAR(32) NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(64),
      subject VARCHAR(255),
      role VARCHAR(128),
      resume_filename VARCHAR(255),
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  tableReady = true;
}
