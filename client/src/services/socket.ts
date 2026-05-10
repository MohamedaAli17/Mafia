import { io, type Socket } from "socket.io-client";
import type { ClientToServerEvents, ServerToClientEvents } from "@/types/socket.types";

export type AppSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

const defaultUrl = () => {
  const env = import.meta.env.VITE_SOCKET_URL;
  if (env) return env;
  return typeof window !== "undefined" ? window.location.origin : "";
};

let socket: AppSocket | null = null;

export function getSocket(): AppSocket {
  if (!socket) {
    socket = io(defaultUrl(), {
      autoConnect: false,
      transports: ["websocket", "polling"],
    }) as AppSocket;
  }
  return socket;
}

export function connectSocket(): AppSocket {
  const s = getSocket();
  if (!s.connected) s.connect();
  return s;
}

type EmitArgs<E extends keyof ClientToServerEvents> = Parameters<ClientToServerEvents[E]>;

export function emitSocket<E extends keyof ClientToServerEvents>(
  event: E,
  ...args: EmitArgs<E>
): void {
  const s = getSocket();
  (s.emit as (ev: E, ...a: EmitArgs<E>) => void)(event, ...args);
}
