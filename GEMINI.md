# GEMINI.md: Online Poker Game

This file provides a comprehensive overview of the Online Poker Game project, its architecture, and instructions for building and running the application. It is intended to be used as instructional context for future AI agent interactions.

## Project Overview

This is a full-stack, real-time multiplayer online poker game designed for friends. The application features a complete pre-game and in-game flow, including user authentication, a game lobby, social features like friends lists and profiles, and the core poker gameplay itself.

### Architecture

The project follows a standard client-server monorepo structure:

-   **`online-poker-game/`**: The root directory.
    -   **`client/`**: A React single-page application (SPA) created with `create-react-app`. It handles all user interface elements, including authentication, the lobby, and the poker table.
    -   **`server/`**: A Node.js server responsible for game logic and real-time communication.

### Main Technologies

-   **Frontend**:
    -   **Framework**: React.js
    -   **Real-time Communication**: `socket.io-client`
    -   **Authentication & Database**: `firebase` (for user accounts, game lobby data, and player stats)

-   **Backend**:
    -   **Framework**: Node.js with Express
    -   **Real-time Communication**: `socket.io`
    -   **Game Logic**: Custom game engine in the `server/game/` directory, using `pokersolver` for hand evaluation.

-   **Database**:
    -   **Firebase Realtime Database** is used for storing user data, game tables, friend lists, and player statistics.
    -   **Firebase Authentication** is used for user sign-up and login.

## Building and Running

### 1. Backend Server

To run the backend server:

```bash
# Navigate to the server directory
cd online-poker-game/server

# Install dependencies
npm install

# Start the server
node index.js
```

The server will start on `http://localhost:4000` by default.

### 2. Frontend Client

**IMPORTANT**: Before starting the client, you must configure the Firebase credentials. Open `online-poker-game/client/src/firebase.js` and replace the placeholder values with your actual Firebase project configuration.

To run the frontend client:

```bash
# Navigate to the client directory
cd online-poker-game/client

# Install dependencies
npm install

# Start the React development server
npm start
```

This will automatically open the application in your default web browser, usually at `http://localhost:3000`.

## Development Conventions

-   **Component-Based UI**: The frontend is built with a modular, component-based architecture. Core UI elements like `PokerTable`, `Player`, `Card`, `Lobby`, and `Auth` are located in `client/src/components/`.
-   **Styling**: Each component has its own dedicated CSS file for styling (e.g., `PokerTable.css` for `PokerTable.js`).
-   **State Management**: Client-side state is managed primarily with React Hooks (`useState`, `useEffect`). The main `App.js` component holds the top-level state for the socket connection, user authentication, and the current game state, passing data down to child components via props.
-   **Backend Logic**: The core poker game logic is encapsulated in the `online-poker-game/server/game/` directory. `GameState.js` is the central class that manages the state of a single poker game, including players, cards, betting rounds, and winner determination.
-   **Real-time Events**: Communication between the client and server is handled via Socket.IO events. Key events include:
    -   `joinGame`: When a user joins a game from the lobby.
    -   `startGame`: To initialize a new game hand.
    -   `playerAction`: When a player makes a move (fold, bet, etc.).
    -   `gameStateUpdate`: Broadcast from the server to all clients in a room to keep their UI in sync.
