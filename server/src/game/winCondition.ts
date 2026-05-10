import type { ServerPlayer } from "../types/game.types";

export type WinnerSide = "mafia" | "civilians";

export function checkWinCondition(players: ServerPlayer[]): WinnerSide | null {
  const alive = players.filter((p) => p.isAlive);
  const mafiaAlive = alive.filter((p) => p.role === "mafia").length;
  const civilianAlive = alive.filter((p) => p.role !== "mafia").length;

  if (mafiaAlive === 0) return "civilians";
  if (mafiaAlive >= civilianAlive) return "mafia";
  return null;
}
