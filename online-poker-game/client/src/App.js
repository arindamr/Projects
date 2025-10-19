import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import { onAuthStateChanged } from "firebase/auth";
import { auth, database } from './firebase';
import { ref, get, set } from "firebase/database";
import PokerTable from './components/PokerTable';
import Auth from './components/Auth';
import Lobby from './components/Lobby';
import './App.css';

const SOCKET_SERVER_URL = "http://localhost:4000";

function App() {
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [players, setPlayers] = useState([]);
  const [gameState, setGameState] = useState(null);
  const [currentGameId, setCurrentGameId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (!user) {
        setCurrentGameId(null);
        setGameState(null);
      }
    });

    const newSocket = io(SOCKET_SERVER_URL);
    setSocket(newSocket);

    newSocket.on('updatePlayers', (playerList) => {
      setPlayers(playerList);
    });

    newSocket.on('gameStateUpdate', (newState) => {
      setGameState(newState);
      if (newState.gamePhase === 'showdown' && newState.lastWinner) {
        const myUid = auth.currentUser.uid;
        const winnerIds = newState.lastWinner.winners.map(w => w.id);
        if (winnerIds.includes(myUid)) {
          updatePlayerStats(myUid, newState.pot / winnerIds.length);
        }
      }
    });

    return () => {
      unsubscribe();
      newSocket.close();
    };
  }, []);

  const updatePlayerStats = async (uid, potWon) => {
    const statsRef = ref(database, `player_stats/${uid}`);
    const snapshot = await get(statsRef);
    const currentStats = snapshot.val() || { gamesWon: 0, biggestPot: 0 };
    
    const newStats = {
      gamesWon: currentStats.gamesWon + 1,
      biggestPot: Math.max(currentStats.biggestPot, potWon),
    };

    await set(statsRef, newStats);
  };

  const startGame = () => {
    if (socket) {
      socket.emit('startGame', { gameId: currentGameId });
    }
  };

  const handlePlayerAction = (action, amount) => {
    if (socket) {
      socket.emit('playerAction', { action, amount, gameId: currentGameId });
    }
  };

  const handleJoinGame = (gameId) => {
    setCurrentGameId(gameId);
    if (socket) {
      socket.emit('joinGame', { gameId, user });
    }
  };

  const handleStartNextHand = () => {
    if (socket) {
      socket.emit('startNextHand', { gameId: currentGameId });
    }
  };

  const renderContent = () => {
    if (gameState && currentGameId) {
      return (
        <PokerTable 
          players={gameState.players}
          communityCards={gameState.communityCards}
          pot={gameState.pot}
          holeCards={gameState.hand}
          onAction={handlePlayerAction}
          isMyTurn={gameState.isMyTurn}
          currentPlayerId={gameState.players[gameState.currentPlayerIndex].id}
          lastWinner={gameState.lastWinner}
          onStartNextHand={handleStartNextHand}
        />
      );
    } else {
      return <Lobby onJoinGame={handleJoinGame} />;
    }
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <div className="App">
      <div className="game-controls">
        <h3>{user.email}</h3>
        <button onClick={() => auth.signOut()}>Logout</button>
        <hr />
        {currentGameId && (
          <>
            <h3>Connected Players:</h3>
            <ul>
              {players.map(p => <li key={p.id}>{p.name}</li>)}
            </ul>
            <button onClick={startGame} disabled={!socket || gameState}>Start Game</button>
          </>
        )}
      </div>
      {renderContent()}
    </div>
  );
}

export default App;