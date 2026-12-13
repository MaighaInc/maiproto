# 11_websocket

Shows a two-way WebSocket connection with Socket.IO. A message reaches every open tab.

## Needs

- Node.js 20. No database, no Docker.

## Run

```bash
cd node/hworlds/11_websocket
npm install
npm start
```

Open <http://localhost:3011> in two browser tabs.

## What you see

- Each tab shows `2 client(s) connected`.
- Type in one tab and press **Send**. The message appears in both tabs.
- Close one tab. The other tab shows `1 client(s) connected`.
- The server log prints `connected ...` and `message: ...` lines.
