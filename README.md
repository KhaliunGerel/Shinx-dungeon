# Shinx Dungeon (Steppe Shadows)

This repository contains a small web game built with a TypeScript/Node backend and a React + Vite frontend. The frontend (game client) is hosted on Firebase Hosting.

**Live demo:** https://shinx-dungeon.web.app/ (hosted on Firebase Hosting)

**Overview**
- **Frontend:** `steppe_shadows/` — React + TypeScript + Vite. The game UI, scenes, assets, and client-side logic live here (see `src/` in that folder).
- **Backend:** `backend/` — Node + TypeScript API and services. Contains controllers, services, models, and database SQL under `backend/sql/`.

**Architecture**
- **Client (steppe_shadows):** React components implement the game scenes (`Scenes/`), UI components (`Controls.tsx`, `Player.tsx`, `StatsBar.tsx`), and game utilities in `utils/`. The client includes a mobile-friendly joystick UX for touch devices.
- **Server (backend):** Express-style TypeScript server with route definitions in `backend/src/routes/`, controllers in `backend/src/controllers/`, and business logic in `backend/src/services/`. Database schema and functions live in `backend/sql/`.
- **Integration point (not yet connected):** The client will make authenticated HTTP requests (or use Web3 interactions) to backend endpoints for player data, inventory, deposits, and other persistent operations.

**How the game works (high level)**
- Players interact with the game client in the browser. The main flows are:
  - Enter the village / select scenes (Shop, Blacksmith, Dungeon, Inventory, NFT Shop).
  - Use the on-screen joystick (mobile) or keyboard to control the player in the dungeon scene.
  - Battle enemies, collect loot, and receive rewards (lootboxes / NFTs are modelled in `backend/src/models/`).
  - Use the Shop and Blacksmith to manage gear, upgrades, and in-game economy (handled client-side for now; server endpoints planned).

**Mobile UX**
- The game includes a touch joystick for mobile devices to improve controls and user experience. The joystick is implemented in the frontend (`steppe_shadows/src/components/Controls.tsx`) and is active when the client detects a touch-capable device.

**Deployment**
- Frontend is deployed to Firebase Hosting at: `https://shinx-dungeon.web.app/`.
- Backend deployment: not currently deployed (server code is in `backend/`).

**Development**
- To run the frontend locally:

  ```bash
  cd steppe_shadows
  npm install
  npm run dev
  ```

- To run the backend locally:

  ```bash
  cd backend
  npm install
  npm run dev
  ```

**Current status / Important note**
- The frontend and backend are not connected yet — the client currently runs independently, and API calls to the backend are not wired into the live frontend. Integration (auth, persistent save, in-game purchases, and deposits) is planned but not implemented.

If you want, I can:
- Wire frontend API calls to backend endpoints (design and implement endpoints needed).
- Add a small integration flow for authentication and syncing player inventory.
- Prepare deployment scripts for the backend (e.g., deploy to a server or serverless platform).

