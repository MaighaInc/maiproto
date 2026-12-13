const express = require('express');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;
// Kubernetes sets POD_NAME. Locally the machine name is used.
const name = process.env.POD_NAME || os.hostname();

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from Kubernetes',
    hostname: name,
    pid: process.pid,
    at: new Date().toISOString(),
  });
});

// Readiness probe. The pod is ready only when this returns 200.
app.get('/healthz', (req, res) => {
  res.send('ok');
});

app.listen(port, () => {
  console.log(`${name} listens on port ${port}`);
});
