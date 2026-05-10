import type { GameServer } from "./index";
import { getRoom } from "../rooms/roomManager";
import { publicPlayers } from "./playerPublic";

const timers = new Map<string, ReturnType<typeof setTimeout>>();

export function clearDiscussionTimer(roomCode: string): void {
  const t = timers.get(roomCode);
  if (t) {
    clearTimeout(t);
    timers.delete(roomCode);
  }
}

export function scheduleDiscussionEnd(io: GameServer, roomCode: string, delayMs: number): void {
  clearDiscussionTimer(roomCode);
  const id = setTimeout(() => {
    timers.delete(roomCode);
    const room = getRoom(roomCode);
    if (!room || room.phase !== "day_discussion") return;
    room.phase = "day_vote";
    room.dayVotes = new Map();
    io.to(roomCode).emit("room_updated", {
      roomCode,
      players: publicPlayers(room),
      phase: room.phase,
      round: room.round,
      settings: room.settings,
    });
  }, delayMs);
  timers.set(roomCode, id);
}
