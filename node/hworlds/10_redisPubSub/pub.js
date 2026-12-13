// Publish one message to the 'news' channel, then exit.
const { createClient } = require('redis');

const url = process.env.REDIS_URL || 'redis://127.0.0.1:6379';
const channel = 'news';
const text = process.argv.slice(2).join(' ') || 'Hello from pub.js';

async function main() {
  const client = createClient({ url });
  client.on('error', (err) => console.error('Redis error:', err.message));

  await client.connect();
  const receivers = await client.publish(channel, text);
  console.log(`Published to #${channel}: ${text}`);
  console.log(`Receivers: ${receivers}`);

  await client.quit();
}

main().catch((err) => {
  console.error('Failed to publish:', err.message);
  process.exit(1);
});
