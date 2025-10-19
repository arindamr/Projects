const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const GameState = require('./game/GameState');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 4000;

const games = {}; // Store multiple game states

const broadcastGameState = (gameId) => {
  const game = games[gameId];
  if (!game) return;

  game.players.forEach(player => {
    const privateState = {
      ...game,
      players: game.players.map(p => ({ ...p, hand: [] })), // Hide all hands
      hand: player.hand,
    };
    privateState.isMyTurn = game.players[game.currentPlayerIndex].id === player.id;
    io.to(player.id).emit('gameStateUpdate', privateState);
  });
};

io.on('connection', (socket) => {
  console.log(`a user connected: ${socket.id}`);

  socket.on('joinGame', ({ gameId, user }) => {
    socket.join(gameId);
    if (!games[gameId]) {
      games[gameId] = { players: [] };
    }
    games[gameId].players.push({ id: socket.id, name: user.email });
    console.log(`${user.email} joined game ${gameId}`);
    io.to(gameId).emit('updatePlayers', games[gameId].players);
  });

  socket.on('startGame', ({ gameId }) => {
    const room = games[gameId];
    if (room && room.players.length > 1) {
      console.log(`Starting game ${gameId}...`);
      games[gameId] = new GameState(room.players);
      games[gameId].dealHoleCards();
      broadcastGameState(gameId);
    }
  });

  socket.on('playerAction', ({ action, amount, gameId }) => {
    const game = games[gameId];
    if (game && game.players[game.currentPlayerIndex].id === socket.id) {
      game.handlePlayerAction({ action, amount });
      broadcastGameState(gameId);
    }
  });

  socket.on('startNextHand', ({ gameId }) => {
    const game = games[gameId];
    if (game && game.gamePhase === 'showdown') {
      game._startNextHand();
      broadcastGameState(gameId);
    }
  });

  socket.on('disconnect', () => {
    console.log(`user disconnected: ${socket.id}`);
    // TODO: Handle removing player from games they are in
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on *:${PORT}`);
});
