# Online Poker Game - Project Requirements

## 1. Introduction

### 1.1. Project Overview

This document outlines the requirements for an online poker game designed for a private group of friends. The primary goal is to create a fun, engaging, and easy-to-use platform for playing poker remotely.

### 1.2. Target Audience

The target audience is a small, private group of friends. The game should be designed for casual play and social interaction.

## 2. Game Core Mechanics

### 2.1. Poker Variant

The specific variant of poker to be played needs to be determined.

*   The current dealer can choose the poker variant that will be played. The dealer can change the game type after every hand. The choices are:
    * Texas Hold'em
    *  Omaha Hi-Lo
    * Seven-Card Stud
    * Five-Card Stud
    * H.O.R.S.E.
    * Razz

### 2.2. Game Flow

The game will follow the standard rules of the chosen poker variant, including rounds of betting, dealing of cards, and determining the winner.

### 2.3. Betting Structure

The betting structure needs to be defined.

*   The dealer can choose the the betting limits:
    *   No-Limit
    *   Pot-Limit
    *   Fixed-Limit
*   Each player will be given 20 coins at the start of the game. Each coin has the same value.
*   The value of each coin will be decided at the start of the game. The choices are 5p, 10p, 20p, 50p, 100p, 200p, 500p, 1000p.
*   Small blind is one coin, big blind is two coins. This will remain same throughout the game.
*   Players can raise upto maximum 5 coins at a time for the Fixed-Limit game. For the other game formats, the standard rules for those formats would apply.
*   Players can buy more coins if they run out.



### 2.4. Hand Rankings

The game will use the standard poker hand rankings.

## 3. User Interface and Experience (UI/UX)

### 3.1. Game Table

The main game interface will be a virtual poker table. It should display:
*   Player avatars/names.
*   Player chip counts.
*   Community cards.
*   Player hole cards (visible only to the respective player).
*   The pot size.
*   Dealer button.

### 3.2. Player Actions

Players can choose for a pre-set list of avatars

Players will have clear buttons for the following actions:
*   Fold
*   Check
*   Bet
*   Call
*   Raise

### 3.3. Chat

A chat box will be available for players to communicate with each other during the game.

## 4. Technical Requirements

### 4.1. Platform

The game will be a web-based application accessible through a modern web browser.

### 4.2. Backend

*   Use Node.js with Express and Socket.IO for the backend.


### 4.3. Frontend

*   Use React as the Frontend framework.

### 4.4. Database

*   Use Google Firebase Realtime database for storing data.

## 5. Features

### 5.1. User Accounts

*   Simple user registration and login (e.g., username/password).

### 5.2. Game Creation/Joining

*   A lobby system where players can create new game tables or join existing ones.
*   Games can be password-protected to keep them private.

### 5.3. In-Game Currency

*   The game will use play money or a points system. There will be no real-money gambling.

### 5.4. Friends/Social Features

*   Add social features:
    *   Friend lists.
    *   Player profiles with stats including 
        *   Biggest pot
        *   Number of games won
    *   Leaderboards.

## 6. Non-Functional Requirements

### 6.1. Security

*   User authentication should be secure.
*   Game state should be managed on the server to prevent cheating.

### 6.2. Scalability

*   The application should be able to handle a small number of concurrent games and players.
*   Determine the maximum number of players based on the choice of the variation game. 

### 6.3. Reliability

*   The game should be stable and handle disconnections gracefully
    *   A player can rejoin a game if they get disconnected. The game will pause until the player rejoins the game
    *   The dealer can abort the wait which will effectively remove the player for that round
    *   The removed player's hand will be folded.

## 6.4. Game Speed and Player Timers:

*   Each player will have upto 5 mintues to make a move. A countdown timer will be displayed next to the player which will start on the players turn.
*   When the timer runs out, the default action will be:
    *   Auto-check, if no one has raised
    *   Auto-fold, if someone has raised

## 6.5. New Game and Deal Selection:
*   For the first hand, the deal is random selection
