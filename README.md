# Mafia Game

Monorepo: React (Vite) client and Node (Express + Socket.io) server for a multiplayer Mafia-style game with video (Daily.co) and optional Supabase persistence.

## Structure

- `client/` — React 18, TypeScript, Vite, Tailwind, Zustand, Socket.io client, Daily React SDK
- `server/` — Express, Socket.io, game logic modules, in-memory room state

## Setup

1. Install dependencies in each package:

   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

2. Copy environment files and fill in values:

   - `server/.env` — `PORT`, `CLIENT_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` (or legacy `SUPABASE_SERVICE_ROLE_KEY`), `DAILY_API_KEY`
   - `client/.env` — `VITE_SOCKET_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`

3. Optional: apply `server/supabase/schema.sql` in the Supabase SQL editor for persistence tables.

4. Run the server (from `server/`):

   ```bash
   npm run dev
   ```

5. Run the client (from `client/`):

   ```bash
   npm run dev
   ```

The scaffold uses placeholder shells for game flow, socket handlers, and UI; wire events and state to match your game design document.
