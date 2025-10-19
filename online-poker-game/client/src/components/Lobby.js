import React, { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, onValue, push, set } from "firebase/database";
import Friends from './Friends';
import './Lobby.css';

const Lobby = ({ onJoinGame }) => {
  const [games, setGames] = useState({});
  const [newGameName, setNewGameName] = useState('');
  const [showFriends, setShowFriends] = useState(false);

  useEffect(() => {
    const gamesRef = ref(database, 'games');
    // Listen for real-time updates
    const unsubscribe = onValue(gamesRef, (snapshot) => {
      const data = snapshot.val();
      setGames(data || {});
    });

    return () => unsubscribe();
  }, []);

  const handleCreateGame = () => {
    if (newGameName.trim() === '') return;

    const gamesRef = ref(database, 'games');
    const newGameRef = push(gamesRef);
    set(newGameRef, {
      name: newGameName,
      playerCount: 0,
      maxPlayers: 9,
      status: 'waiting',
    });
    setNewGameName('');
  };

  return (
    <>
      <div className="lobby-container">
        <div className="lobby-header">
          <h2>Game Lobby</h2>
          <button className="friends-button" onClick={() => setShowFriends(true)}>Friends</button>
        </div>
        <div className="create-game-section">
          <input 
            type="text"
            placeholder="New game name"
            value={newGameName}
            onChange={(e) => setNewGameName(e.target.value)}
          />
          <button onClick={handleCreateGame}>Create Game</button>
        </div>
        <div className="game-list">
          {Object.entries(games).map(([gameId, game]) => (
            <div key={gameId} className="game-list-item">
              <span>{game.name} ({game.playerCount}/{game.maxPlayers})</span>
              <button onClick={() => onJoinGame(gameId)} disabled={game.status !== 'waiting'}>
                Join
              </button>
            </div>
          ))}
        </div>
      </div>
      {showFriends && <Friends onClose={() => setShowFriends(false)} />}
    </>
  );
};

export default Lobby;
