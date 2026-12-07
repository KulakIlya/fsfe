import express from 'express';
import path from 'node:path';
import { WebSocketServer } from 'ws';

import { broadcast } from './utils/broadcast.js';

const app = express();

const indexHtmlPath = path.join(import.meta.dirname, 'index.html');

app.get('/', (_, res) => {
  res.sendFile(indexHtmlPath);
});

const server = app.listen(3000, () => {
  console.log('listening on port 3000');
});

const webSocketServer = new WebSocketServer({ server });

webSocketServer.on('connection', (ws) => {
  const numClients = webSocketServer.clients.size;
  console.log('numClients', numClients);

  wss.broadcast(`Current visitors: ${numClients}`);

  if (ws.readyState === ws.OPEN) {
    ws.send('Welcome');
  }

  ws.on('close', () => {
    broadcast(webSocketServer.clients, `Current visitors: ${numClients}`);
    console.log('A client has disconnected');
  });
});
