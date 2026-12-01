const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { fetchMarketPrices } = require('./marketService');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

const PORT = process.env.PORT || 3001;
let latestSnapshot = null;

app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    connectedClients: io.engine.clientsCount,
    lastUpdate: latestSnapshot?.timestamp || null
  });
});

app.get('/api/prices', async (req, res) => {
  if (!latestSnapshot) {
    latestSnapshot = await fetchMarketPrices();
  }
  res.json(latestSnapshot);
});

io.on('connection', (socket) => {
  console.log(`Cliente conectado: ${socket.id}`);

  if (latestSnapshot) {
    socket.emit('market:update', latestSnapshot);
  }

  socket.on('disconnect', () => {
    console.log(`Cliente desconectado: ${socket.id}`);
  });
});

// Ciclo de actualizacion y broadcast en tiempo real cada 10 segundos
setInterval(async () => {
  latestSnapshot = await fetchMarketPrices();
  io.emit('market:update', latestSnapshot);
}, 10000);

server.listen(PORT, async () => {
  latestSnapshot = await fetchMarketPrices();
  console.log(`Microservicio WebSocket activo en http://localhost:${PORT}`);
});
