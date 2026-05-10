-- Mafia game — Supabase schema (CONTEXT.md)

CREATE TABLE IF NOT EXISTS rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code VARCHAR(6) UNIQUE NOT NULL,
  phase VARCHAR(20) DEFAULT 'lobby',
  round INTEGER DEFAULT 0,
  winner VARCHAR(20),
  max_players INTEGER DEFAULT 6,
  discussion_seconds INTEGER DEFAULT 180,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  name VARCHAR(16) NOT NULL,
  role VARCHAR(20),
  is_alive BOOLEAN DEFAULT TRUE,
  is_host BOOLEAN DEFAULT FALSE,
  socket_id VARCHAR(64),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
