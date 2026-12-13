const { pool, stream, appendEvent } = require('./db');

// Facts about the account. Each one is appended, never updated.
const events = [
  ['Opened', { amount: 100 }],
  ['Deposited', { amount: 50 }],
  ['Withdrawn', { amount: 30 }],
];

async function main() {
  for (const [type, payload] of events) {
    const version = await appendEvent(type, payload);
    console.log(`#${version} ${type} ${JSON.stringify(payload)}`);
  }
  console.log(`Done. Appended ${events.length} events to ${stream}.`);
  console.log('Now run: npm run rebuild');
  await pool.end();
}

main().catch(async (err) => {
  console.error('Append failed:', err.code || err.message || err);
  console.error('Is Postgres up? Try: docker compose up -d');
  await pool.end();
  process.exit(1);
});
