import React from 'react';
import Card from './Card';
import './CommunityCards.css';

const CommunityCards = ({ cards }) => {
  return (
    <div className="community-cards-container">
      {cards.map((card, index) => (
        <Card key={index} suit={card.suit} rank={card.rank} />
      ))}
    </div>
  );
};

export default CommunityCards;
