// Listen for messages on the PostgreSQL channel "hw_events".
const { Client } = require('pg');

const DATABASE_URL =
  process.env.DATABASE_URL || 'postgresql://demo:demo@localhost:5434/hw_notify';

const client = new Client({ connectionString: DATABASE_URL });

// pg calls this function for each notification.
client.on('notification', (msg) => {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${msg.channel}: ${msg.payload}`);
});

async function main() {
  await client.connect();
  await client.query('LISTEN hw_events');
  console.log('Listening on hw_events. Press Ctrl+C to stop.');
}

// Close the connection cleanly on Ctrl+C.
process.on('SIGINT', async () => {
  await client.end();
  console.log('Stopped.');
  process.exit(0);
});

main().catch((err) => {
  // pg puts network errors in an AggregateError, so read the inner message.
  const text = err.message || (err.errors && err.errors[0] && err.errors[0].message) || 'Unknown error';
  console.error('Error:', text);
  console.error('Is Postgres running? Try: docker compose up -d');
  process.exit(1);
});
