import { create } from "zustand";
import type { Role } from "@/types/game.types";

export interface PlayerStoreState {
  name: string;
  role: Role | null;
  isAlive: boolean;
  partners: { id: string; name: string }[];
  setName: (name: string) => void;
  setRole: (role: Role | null) => void;
  setAlive: (alive: boolean) => void;
  setPartners: (partners: { id: string; name: string }[]) => void;
  reset: () => void;
}

const initial = {
  name: "",
  role: null as Role | null,
  isAlive: true,
  partners: [] as { id: string; name: string }[],
};

export const usePlayerStore = create<PlayerStoreState>((set) => ({
  ...initial,
  setName: (name) => set({ name }),
  setRole: (role) => set({ role }),
  setAlive: (isAlive) => set({ isAlive }),
  setPartners: (partners) => set({ partners }),
  reset: () => set({ ...initial }),
}));
