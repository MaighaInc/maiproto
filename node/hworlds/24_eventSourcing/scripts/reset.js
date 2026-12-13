const { pool } = require('../db');

// Start again with no events.
async function main() {
  await pool.query('DROP TABLE IF EXISTS events');
  console.log('Dropped the events table.');
  await pool.end();
}

main().catch(async (err) => {
  console.error('Reset failed:', err.code || err.message || err);
  console.error('Is Postgres up? Try: docker compose up -d');
  await pool.end();
  process.exit(1);
});
