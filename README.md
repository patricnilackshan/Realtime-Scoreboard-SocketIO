<div align="center">

# Realtime Scoreboard App

A multiplayer score dashboard where every connected browser sees new player scores instantly over Socket.IO.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=flat-square&logo=socketdotio&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

</div>

## Overview

A personal project that demonstrates real-time state sync with WebSockets. Players submit a name and score from a React client. The Node.js/Socket.IO server stores the scores in memory and broadcasts the updated list to every connected client, so all open tabs and browsers stay in sync without reloading.

## Features

- Submit a player name and score from a simple form with basic validation
- Live scoreboard table (name, score and the submitter's socket ID), updated in real time across all tabs and browsers
- New clients receive the current scoreboard as soon as they connect
- Server logs connections and the number of active connections
- Socket.IO CORS restricted to the Vite dev server origin (`http://localhost:5173`)

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 5, socket.io-client, CSS |
| Backend | Node.js, Express 4, Socket.IO 4 |
| Tooling | ESLint 9, nodemon |

## Getting Started

### Prerequisites
- Node.js and npm

### Installation & Run
```bash
git clone https://github.com/patricnilackshan/realtime-scoreboard-socketio.git
cd realtime-scoreboard-socketio
# Backend (http://localhost:5000)
cd backend
npm install
npm run dev        # or: npm start

# Frontend (http://localhost:5173), in a second terminal
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in several tabs or browsers and submit scores to watch them sync. The ports are constants in `backend/server.js` (`BACKENDPORT`, `FRONTENDPORT`) and `frontend/src/socket.js` (`BACKEND_PORT`).

## Usage

### Real-time updates with Socket.IO

The app keeps an open WebSocket connection between each client and the server:

1. On connection, the server emits `playerScores` with the current list.
2. When a player submits the form, the client emits `scores` with `{ name, score }`.
3. The server appends the entry (tagged with the socket ID) and emits `playerScores` to all clients.

Scores are held in memory and reset when the server restarts.

## Project Structure

```
realtime-scoreboard-socketio/
├── backend/
│   └── server.js           # Express + Socket.IO server
└── frontend/               # React + Vite front end
    ├── src/
    │   ├── App.jsx         # Form + live scoreboard
    │   ├── main.jsx        # Entry point: renders App
    │   ├── socket.js       # Socket.IO client setup
    │   ├── component/      # Input component
    │   └── styles/
    └── vite.config.js
```

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

**Patric Nilackshan** — [GitHub](https://github.com/patricnilackshan) · [LinkedIn](https://linkedin.com/in/patricnilackshan)
