import React, { useState } from 'react';
import './Actions.css';

const Actions = ({ minBet, maxBet, chips, onAction, disabled }) => {
  const [betAmount, setBetAmount] = useState(minBet);

  const handleBetChange = (e) => {
    setBetAmount(e.target.value);
  };

  return (
    <div className="actions-container">
      <div className="actions-buttons">
        <button className="action-button fold" onClick={() => onAction('fold')} disabled={disabled}>Fold</button>
        <button className="action-button check" onClick={() => onAction('check')} disabled={disabled}>Check</button>
        <button className="action-button call" onClick={() => onAction('call')} disabled={disabled}>Call</button>
        <button className="action-button raise" onClick={() => onAction('raise', betAmount)} disabled={disabled}>Raise</button>
      </div>
      <div className="actions-bet-slider">
        <input
          type="range"
          min={minBet}
          max={maxBet}
          value={betAmount}
          onChange={handleBetChange}
          className="bet-slider"
          disabled={disabled}
        />
        <div className="bet-amount-input">
          <span>$</span>
          <input
            type="number"
            value={betAmount}
            onChange={handleBetChange}
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
};

export default Actions;
