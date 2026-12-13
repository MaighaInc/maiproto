# 20_postgresListen

PostgreSQL `LISTEN` and `NOTIFY`: one script sends messages, another gets them at once.

## Needs

- Node.js 20
- Docker (for PostgreSQL)

## Run

```bash
cd node/hworlds/20_postgresListen
docker compose up -d
npm install
```

Terminal A:

```bash
node listener.js
```

Terminal B:

```bash
node notifier.js
```

## What you see

Terminal A prints each message as it arrives:

```
Listening on hw_events. Press Ctrl+C to stop.
[10:14:02] hw_events: hello
[10:14:03] hw_events: second message
[10:14:04] hw_events: last message
```

Terminal B prints:

```
Sent: hello
Sent: second message
Sent: last message
Done.
```

There is no polling. The server pushes each message to the listener.

Stop Postgres: `docker compose down`
