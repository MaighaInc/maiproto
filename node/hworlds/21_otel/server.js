const express = require('express');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;

// Simple endpoint. One trace per request.
app.get('/', (req, res) => {
  res.json({ service: 'hw-otel-demo', hostname: os.hostname() });
});

// This route takes time and calls "/" again.
// You see two spans in one trace.
app.get('/work', async (req, res) => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const nested = await fetch(`http://127.0.0.1:${port}/`).then((r) => r.json());
  res.json({ ok: true, nested, at: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`App on http://localhost:${port} (try /work)`);
});
