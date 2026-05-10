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

/** Broadcast list (no roles). */
export interface PublicPlayer {
  id: string;
  name: string;
  isAlive: boolean;
  isHost: boolean;
}

export interface RoomSettings {
  maxPlayers: number;
  isPublic: boolean;
  discussionSeconds: number;
  voteSeconds: number;
  cameraRequired: boolean;
}

export interface DayStartedPayload {
  eliminated: { id: string; name: string; role: Role } | null;
  wasProtected: boolean;
  role: Role | null;
}
