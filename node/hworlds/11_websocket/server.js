// Small Socket.IO chat server: broadcasts messages and the client count.
const path = require('path');
const http = require('http');
const express = require('express');
const { Server } = require('socket.io');

const PORT = Number(process.env.PORT) || 3011;

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const httpServer = http.createServer(app);
const io = new Server(httpServer);

let clients = 0;

function sendCount() {
  io.emit('clients', clients);
}

io.on('connection', (socket) => {
  clients += 1;
  console.log(`connected ${socket.id} (${clients} client(s))`);
  sendCount();

  socket.on('chat', (text) => {
    const clean = String(text || '').slice(0, 200); // limit the text length
    if (!clean.trim()) return;
    console.log(`message: ${clean}`);
    io.emit('chat', clean);
  });

  socket.on('disconnect', () => {
    clients -= 1;
    console.log(`disconnected ${socket.id} (${clients} client(s))`);
    sendCount();
  });
});

httpServer.listen(PORT, () => {
  console.log(`Chat on http://localhost:${PORT}`);
});
