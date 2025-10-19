import React from 'react';
import './WinnerAnnouncement.css';

const WinnerAnnouncement = ({ winner, onStartNextHand }) => {
  if (!winner) return null;

  return (
    <div className="winner-overlay">
      <div className="winner-modal">
        <h2>Hand Over</h2>
        <p className="winner-text">{winner.names} wins with a {winner.handName}!</p>
        <button onClick={onStartNextHand}>Start Next Hand</button>
      </div>
    </div>
  );
};

export default WinnerAnnouncement;
