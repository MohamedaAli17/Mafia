import type { RoomState } from "../types/game.types";

const rooms = new Map<string, RoomState>();

export function getRoom(code: string): RoomState | undefined {
  return rooms.get(code.toUpperCase());
}

export function setRoom(code: string, state: RoomState): void {
  rooms.set(code.toUpperCase(), state);
}

export function deleteRoom(code: string): void {
  rooms.delete(code.toUpperCase());
}

export function listRooms(): Map<string, RoomState> {
  return rooms;
}
