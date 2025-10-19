import React from 'react';
import './Player.css';

const Player = ({ name, chips, isTurn }) => {
  return (
    <div className={`player-container ${isTurn ? 'is-turn' : ''}`}>
      <div className="player-avatar"></div>
      <div className="player-info">
        <div className="player-name">{name}</div>
        <div className="player-chips">${chips}</div>
      </div>
    </div>
  );
};

export default Player;
