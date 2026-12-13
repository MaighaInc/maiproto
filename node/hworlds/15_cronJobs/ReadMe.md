# 15_cronJobs

Two scheduled jobs with node-cron: one every 5 seconds, one every hour.

## Needs

- Node.js 20
- No database and no Docker.

## Run

```bash
cd node/hworlds/15_cronJobs
npm install
npm start
```

Let it run for about 15 seconds. Then press Ctrl+C to stop.

## What you see

```text
Scheduled jobs:
  heartbeat  */5 * * * * *  every 5 seconds
  cleanup    0 * * * *      once an hour, at minute 0
Press Ctrl+C to stop.
[heartbeat] beat 1 at 2026-12-13T10:15:05.001Z
[heartbeat] beat 2 at 2026-12-13T10:15:10.002Z
[heartbeat] beat 3 at 2026-12-13T10:15:15.001Z
```

The cleanup job prints once an hour, so you will not see it in a short test. Change `0 * * * *` to `*/10 * * * * *` to make it run every 10 seconds.

Cron patterns are minute-based by default. The 6-field form `*/5 * * * * *` adds seconds at the front.
