const { createDeck, shuffleDeck } = require('./deck');
const { Hand } = require('pokersolver');

class GameState {
  constructor(players) {
    this.players = players.map(p => ({ 
      ...p, 
      hand: [], 
      chips: 1000, 
      betInRound: 0,
      isAllIn: false, 
      isActive: true 
    }));
    this.deck = shuffleDeck(createDeck());
    this.communityCards = [];
    this.pot = 0;
    this.currentBet = 0;
    this.lastRaiser = null;
    this.lastWinner = null; // To announce the winner
    this.currentPlayerIndex = 0; // This will need to be set more intelligently later (e.g., player after big blind)
    this.dealerIndex = 0;
    this.gamePhase = 'pre-flop'; // e.g., pre-flop, flop, turn, river, showdown
  }

  dealHoleCards() {
    for (let i = 0; i < 2; i++) {
      for (const player of this.players) {
        if (player.isActive) {
          player.hand.push(this.deck.pop());
        }
      }
    }
  }

  _determineWinner() {
    const activePlayers = this.players.filter(p => p.isActive);
    if (activePlayers.length === 1) {
      return { winners: [activePlayers[0]], winnerHand: { name: 'High Card' } }; // The last remaining player wins
    }

    const communityCardStrings = this.communityCards.map(c => c.rank + c.suit);
    const playerHands = activePlayers.map(player => {
      const holeCardStrings = player.hand.map(c => c.rank + c.suit);
      return Hand.solve(holeCardStrings.concat(communityCardStrings));
    });

    const winningHands = Hand.winners(playerHands);
    
    const winners = winningHands.map(winnerHand => {
      const winnerIndex = playerHands.findIndex(h => h === winnerHand);
      return activePlayers[winnerIndex];
    });

    return { winners, winnerHand: winningHands[0] };
  }

  _awardPot({ winners, winnerHand }) {
    const potSplit = Math.floor(this.pot / winners.length);
    winners.forEach(winner => {
      winner.chips += potSplit;
    });
    this.pot = 0;
    this.lastWinner = { 
      winners: winners.map(w => ({ id: w.id, name: w.name })), 
      handName: winnerHand.name 
    };
  }

  _isBettingRoundOver() {
    // If the current player is the last raiser, the action is closed.
    if (this.players[this.currentPlayerIndex] === this.lastRaiser) {
      return true;
    }

    const activePlayers = this.players.filter(p => p.isActive);
    if (activePlayers.length < 2) return true;

    // Check if all active players have matching bets
    const firstBet = activePlayers[0].betInRound;
    const allBetsMatch = activePlayers.every(p => p.betInRound === firstBet);

    // And if there has been at least one bet (or everyone has checked)
    const hasBet = this.currentBet > 0;

    return allBetsMatch && (hasBet || activePlayers.every(p => p.betInRound === 0));
  }

  _startNextHand() {
    this.deck = shuffleDeck(createDeck());
    this.communityCards = [];
    this.pot = 0;
    this.currentBet = 0;
    this.lastRaiser = null;
    this.lastWinner = null;
    this.gamePhase = 'pre-flop';

    // Reset players for the new hand
    this.players.forEach(p => {
      p.hand = [];
      p.betInRound = 0;
      p.isActive = p.chips > 0;
      p.isAllIn = false;
    });

    // TODO: Rotate dealer button and post blinds
    this.currentPlayerIndex = this.dealerIndex; // Simplistic for now

    this.dealHoleCards();
  }

  _advanceToNextPhase() {
    if (this.gamePhase === 'showdown') return; // Wait for next hand trigger

    switch (this.gamePhase) {
      case 'pre-flop':
        this.gamePhase = 'flop';
        this.communityCards.push(this.deck.pop(), this.deck.pop(), this.deck.pop());
        break;
      case 'flop':
        this.gamePhase = 'turn';
        this.communityCards.push(this.deck.pop());
        break;
      case 'turn':
        this.gamePhase = 'river';
        this.communityCards.push(this.deck.pop());
        break;
      case 'river':
        this.gamePhase = 'showdown';
        const { winners, winnerHand } = this._determineWinner();
        this._awardPot({ winners, winnerHand });
        return; // End of phase logic for showdown
    }

    // Reset for the new betting round
    this.currentBet = 0;
    this.players.forEach(p => p.betInRound = 0);
    this.lastRaiser = null;
    // TODO: Set currentPlayerIndex to the first active player after the dealer
  }

  nextTurn() {
    do {
      this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    } while (!this.players[this.currentPlayerIndex].isActive);

    if (this._isBettingRoundOver()) {
      this._advanceToNextPhase();
    }
  }

  handlePlayerAction(action) {
    const currentPlayer = this.players[this.currentPlayerIndex];
    if (!currentPlayer || !currentPlayer.isActive) return;

    switch (action.action) {
      case 'fold':
        currentPlayer.isActive = false;
        break;

      case 'check':
        // A player can only check if their current bet matches the round's current bet.
        if (currentPlayer.betInRound !== this.currentBet) {
          // Invalid action, maybe send an error message back to the player in the future.
          return;
        }
        break;

      case 'call':
        const callAmount = this.currentBet - currentPlayer.betInRound;
        if (currentPlayer.chips >= callAmount) {
          currentPlayer.chips -= callAmount;
          currentPlayer.betInRound += callAmount;
          this.pot += callAmount;
        }
        break;

      case 'bet':
      case 'raise':
        const betAmount = parseInt(action.amount, 10);
        // Must be a valid bet amount and player must have enough chips
        if (betAmount > this.currentBet && currentPlayer.chips >= (betAmount - currentPlayer.betInRound)) {
          const amountToRaise = betAmount - currentPlayer.betInRound;
          currentPlayer.chips -= amountToRaise;
          currentPlayer.betInRound += amountToRaise;
          this.pot += amountToRaise;
          this.currentBet = currentPlayer.betInRound;
          this.lastRaiser = currentPlayer;
        }
        break;
    }

    // TODO: Add logic to check if the betting round is over.
    this.nextTurn();
  }
}

module.exports = GameState;
