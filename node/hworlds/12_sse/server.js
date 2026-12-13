// Server-Sent Events: one HTTP response that the server keeps open.
const path = require('path');
const express = require('express');

const PORT = Number(process.env.PORT) || 3012;
const app = express();

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/events', (req, res) => {
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.flushHeaders();

  let ticks = 0;
  const timer = setInterval(() => {
    ticks += 1;
    const data = { count: ticks, time: new Date().toLocaleTimeString() };
    res.write('event: tick\n');
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }, 2000);

  // Stop the timer when the browser closes the stream.
  req.on('close', () => {
    clearInterval(timer);
    console.log('client closed the stream');
  });
});

app.listen(PORT, () => {
  console.log(`SSE demo on http://localhost:${PORT}`);
});
