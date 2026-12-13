# 12_sse

Shows Server-Sent Events: the server sends updates over one open HTTP response.

## Needs

- Node.js 20. No database, no Docker.

## Run

```bash
cd node/hworlds/12_sse
npm install
npm start
```

Open <http://localhost:3012> and click **Start**.

The stream alone, without a browser:

```bash
curl -N http://localhost:3012/events
```

## What you see

A new line every 2 seconds with a count and the server time:

```
tick 1 — 14:03:22
tick 2 — 14:03:24
tick 3 — 14:03:26
```

Click **Stop** to close the stream.
