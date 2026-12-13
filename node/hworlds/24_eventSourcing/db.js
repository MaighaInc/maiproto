const { Pool } = require('pg');

// Same values as docker-compose.yml.
const connectionString =
  process.env.DATABASE_URL || 'postgresql://demo:demo@localhost:5435/hw_events';

const pool = new Pool({ connectionString });
const stream = process.env.STREAM_ID || 'account-1';

// One row per event. The table is the only source of truth.
async function ensureTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS events (
      id bigserial PRIMARY KEY,
      stream_id text NOT NULL,
      version int NOT NULL,
      type text NOT NULL,
      payload jsonb NOT NULL,
      at timestamptz NOT NULL DEFAULT now(),
      UNIQUE (stream_id, version)
    )
  `);
}

// Add one event with the next version number. Version gives the order.
async function appendEvent(type, payload) {
  await ensureTable();
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const { rows } = await client.query(
      'SELECT COALESCE(MAX(version), 0) + 1 AS next FROM events WHERE stream_id = $1',
      [stream]
    );
    const version = rows[0].next;
    await client.query(
      'INSERT INTO events (stream_id, version, type, payload) VALUES ($1, $2, $3, $4)',
      [stream, version, type, JSON.stringify(payload)]
    );
    await client.query('COMMIT');
    return version;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = { pool, stream, ensureTable, appendEvent };
