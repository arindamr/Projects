import React from 'react';
import Player from './Player';
import CommunityCards from './CommunityCards';
import PlayerHand from './PlayerHand';
import Actions from './Actions';
import WinnerAnnouncement from './WinnerAnnouncement';
import './PokerTable.css';

const PokerTable = ({ players, communityCards, pot, holeCards, onAction, isMyTurn, currentPlayerId, lastWinner, onStartNextHand }) => {
  const myChips = 1200; // This will also come from game state later
  const minBet = 20;   // This will also come from game state later

  return (
    <div className="poker-table-container">
      <div className="poker-table">
        {players.map((player, index) => (
          <div key={player.id} className={`player-seat seat-${index + 1}`}>
            <Player {...player} isTurn={player.id === currentPlayerId} />
          </div>
        ))}
        <div className="community-cards">
          <CommunityCards cards={communityCards} />
        </div>
        <div className="pot">
          Pot: ${pot}
        </div>
      </div>
      <PlayerHand cards={holeCards} />
      <Actions minBet={minBet} maxBet={myChips} chips={myChips} onAction={onAction} disabled={!isMyTurn} />
      <WinnerAnnouncement winner={lastWinner} onStartNextHand={onStartNextHand} />
    </div>
  );
};

export default PokerTable;
