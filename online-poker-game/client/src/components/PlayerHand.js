import React from 'react';
import Card from './Card';
import './PlayerHand.css';

const PlayerHand = ({ cards }) => {
  return (
    <div className="player-hand-container">
      <h3>Your Hand</h3>
      <div className="player-hand-cards">
        {cards.map((card, index) => (
          <Card key={index} suit={card.suit} rank={card.rank} />
        ))}
      </div>
    </div>
  );
};

export default PlayerHand;
