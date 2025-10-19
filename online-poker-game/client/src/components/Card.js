import React from 'react';
import './Card.css';

const SUIT_MAP = {
  h: { symbol: '♥', color: 'red' },
  d: { symbol: '♦', color: 'red' },
  s: { symbol: '♠', color: 'black' },
  c: { symbol: '♣', color: 'black' },
};

const Card = ({ suit, rank }) => {
  const displaySuit = SUIT_MAP[suit] || { symbol: '?', color: 'black' };

  return (
    <div className="card">
      <div className="card-suit top" style={{ color: displaySuit.color }}>{displaySuit.symbol}</div>
      <div className="card-rank" style={{ color: displaySuit.color }}>{rank === 'T' ? '10' : rank}</div>
      <div className="card-suit bottom" style={{ color: displaySuit.color }}>{displaySuit.symbol}</div>
    </div>
  );
};

export default Card;
