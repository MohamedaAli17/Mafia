import type { GamePhase, PublicPlayer, Role, RoomSettings } from "./game.types";

export interface CreateRoomPayload {
  playerName: string;
  maxPlayers?: number;
  isPublic?: boolean;
  discussionSeconds?: number;
  cameraRequired?: boolean;
}

export interface ClientToServerEvents {
  create_room: (payload: CreateRoomPayload) => void;
  join_room: (payload: { roomCode: string; playerName: string }) => void;
  leave_room: (payload: { roomCode: string }) => void;
  start_game: (payload: { roomCode: string }) => void;
  night_mafia_vote: (payload: { roomCode: string; targetId: string }) => void;
  night_doctor_save: (payload: { roomCode: string; targetId: string }) => void;
  day_vote: (payload: { roomCode: string; targetId: string }) => void;
}

export interface EliminatedNightPayload {
  id: string;
  name: string;
  role: Role;
}

export interface ServerToClientEvents {
  room_updated: (payload: {
    roomCode: string;
    players: PublicPlayer[];
    phase?: GamePhase;
    round?: number;
    settings?: RoomSettings;
  }) => void;
  role_assigned: (payload: { role: Role; partners: { id: string; name: string }[] }) => void;
  night_started: (payload: { round: number }) => void;
  mafia_turn: (payload: { alivePlayers: PublicPlayer[] }) => void;
  doctor_turn: (payload: { alivePlayers: PublicPlayer[] }) => void;
  day_started: (payload: {
    eliminated: EliminatedNightPayload | null;
    wasProtected: boolean;
    role: Role | null;
  }) => void;
  vote_updated: (payload: { votes: Record<string, string> }) => void;
  player_voted_out: (payload: { playerId: string; role: Role }) => void;
  game_over: (payload: { winner: "mafia" | "civilians"; mafia: { id: string; name: string }[] }) => void;
  error: (payload: { message: string }) => void;
}
