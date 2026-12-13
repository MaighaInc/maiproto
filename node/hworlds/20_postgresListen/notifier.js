// Send 3 messages on the PostgreSQL channel "hw_events".
const { Client } = require('pg');

const DATABASE_URL =
  process.env.DATABASE_URL || 'postgresql://demo:demo@localhost:5434/hw_notify';

const messages = ['hello', 'second message', 'last message'];
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();

  for (const text of messages) {
    // pg_notify sends the text to every listener on the channel.
    await client.query('SELECT pg_notify($1, $2)', ['hw_events', text]);
    console.log(`Sent: ${text}`);
    await wait(1000);
  }

  await client.end();
  console.log('Done.');
}

main().catch((err) => {
  // pg puts network errors in an AggregateError, so read the inner message.
  const text = err.message || (err.errors && err.errors[0] && err.errors[0].message) || 'Unknown error';
  console.error('Error:', text);
  console.error('Is Postgres running? Try: docker compose up -d');
  process.exit(1);
});
