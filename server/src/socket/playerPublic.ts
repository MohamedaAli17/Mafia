import type { PublicPlayer, RoomState, ServerPlayer } from "../types/game.types";

export function toPublicPlayer(p: ServerPlayer): PublicPlayer {
  return {
    id: p.id,
    name: p.name,
    isAlive: p.isAlive,
    isHost: p.isHost,
  };
}

export function publicPlayers(room: RoomState): PublicPlayer[] {
  return [...room.players.values()].map(toPublicPlayer);
}
