import { create } from "zustand";
import type { DayStartedPayload, GamePhase, PublicPlayer, Role, RoomSettings } from "@/types/game.types";

export interface GameStoreState {
  phase: GamePhase;
  round: number;
  players: PublicPlayer[];
  votes: Record<string, string>;
  winner: "mafia" | "civilians" | null;
  settings: RoomSettings | null;
  nightActionTargets: PublicPlayer[];
  lastDayStarted: DayStartedPayload | null;
  lastVotedOut: { playerId: string; role: Role } | null;
  mafiaReveal: { id: string; name: string }[];
  setPhase: (phase: GamePhase) => void;
  setRound: (round: number) => void;
  setPlayers: (players: PublicPlayer[]) => void;
  setVotes: (votes: Record<string, string>) => void;
  setWinner: (winner: "mafia" | "civilians" | null) => void;
  setSettings: (settings: RoomSettings | null) => void;
  setNightActionTargets: (targets: PublicPlayer[]) => void;
  setLastDayStarted: (payload: DayStartedPayload | null) => void;
  setLastVotedOut: (payload: { playerId: string; role: Role } | null) => void;
  setMafiaReveal: (mafia: { id: string; name: string }[]) => void;
  reset: () => void;
}

const initial = {
  phase: "lobby" as GamePhase,
  round: 0,
  players: [] as PublicPlayer[],
  votes: {} as Record<string, string>,
  winner: null as "mafia" | "civilians" | null,
  settings: null as RoomSettings | null,
  nightActionTargets: [] as PublicPlayer[],
  lastDayStarted: null as DayStartedPayload | null,
  lastVotedOut: null as { playerId: string; role: Role } | null,
  mafiaReveal: [] as { id: string; name: string }[],
};

export const useGameStore = create<GameStoreState>((set) => ({
  ...initial,
  setPhase: (phase) => set({ phase }),
  setRound: (round) => set({ round }),
  setPlayers: (players) => set({ players }),
  setVotes: (votes) => set({ votes }),
  setWinner: (winner) => set({ winner }),
  setSettings: (settings) => set({ settings }),
  setNightActionTargets: (nightActionTargets) => set({ nightActionTargets }),
  setLastDayStarted: (lastDayStarted) => set({ lastDayStarted }),
  setLastVotedOut: (lastVotedOut) => set({ lastVotedOut }),
  setMafiaReveal: (mafiaReveal) => set({ mafiaReveal }),
  reset: () => set({ ...initial }),
}));
