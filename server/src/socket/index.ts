import type { Server as HTTPServer } from "http";
import { Server } from "socket.io";
import type { ClientToServerEvents, ServerToClientEvents } from "../types/socket.types";
import { registerConnectionHandlers } from "./connectionHandlers";
import { registerGameHandlers } from "./gameHandlers";
import { registerRoomHandlers } from "./roomHandlers";

export type GameServer = Server<ClientToServerEvents, ServerToClientEvents>;

export function initSocketServer(httpServer: HTTPServer, clientUrl: string): GameServer {
  const io: GameServer = new Server(httpServer, {
    cors: { origin: clientUrl, methods: ["GET", "POST"], credentials: true },
  });

  io.on("connection", (socket) => {
    registerConnectionHandlers(io, socket);
    registerRoomHandlers(io, socket);
    registerGameHandlers(io, socket);
  });

  return io;
}
