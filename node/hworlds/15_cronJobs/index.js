const cron = require('node-cron');

let beats = 0;

// Every 5 seconds. Short, so you see output at once.
const heartbeat = cron.schedule('*/5 * * * * *', () => {
  beats += 1;
  console.log(`[heartbeat] beat ${beats} at ${new Date().toISOString()}`);
});

// Once an hour, at minute 0. Change the pattern to test it faster.
const cleanup = cron.schedule('0 * * * *', () => {
  console.log(`[cleanup] remove old records at ${new Date().toISOString()}`);
});

console.log('Scheduled jobs:');
console.log('  heartbeat  */5 * * * * *  every 5 seconds');
console.log('  cleanup    0 * * * *      once an hour, at minute 0');
console.log('Press Ctrl+C to stop.');

// Stop the jobs and leave cleanly.
process.on('SIGINT', () => {
  console.log('\nStopping jobs.');
  heartbeat.stop();
  cleanup.stop();
  process.exit(0);
});
