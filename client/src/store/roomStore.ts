import { create } from "zustand";
import type { AppSocket } from "@/services/socket";

export interface RoomStoreState {
  roomCode: string | null;
  socket: AppSocket | null;
  setRoomCode: (roomCode: string | null) => void;
  setSocket: (socket: AppSocket | null) => void;
  reset: () => void;
}

const initial = {
  roomCode: null as string | null,
  socket: null as AppSocket | null,
};

export const useRoomStore = create<RoomStoreState>((set) => ({
  ...initial,
  setRoomCode: (roomCode) => set({ roomCode }),
  setSocket: (socket) => set({ socket }),
  reset: () => set({ ...initial }),
}));
