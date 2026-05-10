export type GamePhase =
  | "lobby"
  | "role_reveal"
  | "night_mafia"
  | "night_doctor"
  | "day_reveal"
  | "day_discussion"
  | "day_vote"
  | "game_over";

export type Role = "mafia" | "doctor" | "civilian";

/** Broadcast-safe player (no role). */
export interface PublicPlayer {
  id: string;
  name: string;
  isAlive: boolean;
  isHost: boolean;
}

export interface ServerPlayer {
  id: string;
  socketId: string;
  name: string;
  role: Role | null;
  isAlive: boolean;
  isHost: boolean;
  hasVotedNight: boolean;
  hasVotedDay: boolean;
}

export interface RoomSettings {
  maxPlayers: number;
  isPublic: boolean;
  discussionSeconds: number;
  voteSeconds: number;
  cameraRequired: boolean;
}

export interface RoomState {
  code: string;
  hostSocketId: string;
  players: Map<string, ServerPlayer>;
  phase: GamePhase;
  round: number;
  settings: RoomSettings;
  nightMafiaTargetId: string | null;
  nightDoctorSaveId: string | null;
  mafiaNightVotes: Map<string, string>;
  dayVotes: Map<string, string>;
  winner: "mafia" | "civilians" | null;
  dailyRoomUrl: string | null;
}
