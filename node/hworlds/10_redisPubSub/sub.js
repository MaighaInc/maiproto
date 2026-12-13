// Subscribe to the 'news' channel and print every message.
const { createClient } = require('redis');

const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const channel = 'news';

async function main() {
  const client = createClient({ url });
  client.on('error', (err) => console.error('Redis error:', err.message));

  await client.connect();
  console.log('Connected to', url);
  console.log(`Waiting for messages on #${channel}  (Ctrl+C to stop)`);

  await client.subscribe(channel, (message) => {
    console.log(`[#${channel}] ${message}`);
  });
}

main().catch((err) => {
  console.error('Failed to subscribe:', err.message);
  process.exit(1);
});
