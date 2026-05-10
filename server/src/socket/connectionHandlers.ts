import type { Socket } from "socket.io";
import type { GameServer } from "./index";

export function registerConnectionHandlers(_io: GameServer, socket: Socket): void {
  socket.on("disconnect", () => {
    // Remove player from room and notify others when wiring persistence.
  });
}
