import { useGameStore } from "@/store/gameStore";

export function useGame() {
  const phase = useGameStore((s) => s.phase);
  const round = useGameStore((s) => s.round);
  const players = useGameStore((s) => s.players);
  const votes = useGameStore((s) => s.votes);
  const winner = useGameStore((s) => s.winner);
  const settings = useGameStore((s) => s.settings);
  const nightActionTargets = useGameStore((s) => s.nightActionTargets);
  const lastDayStarted = useGameStore((s) => s.lastDayStarted);
  const lastVotedOut = useGameStore((s) => s.lastVotedOut);
  const mafiaReveal = useGameStore((s) => s.mafiaReveal);
  return {
    phase,
    round,
    players,
    votes,
    winner,
    settings,
    nightActionTargets,
    lastDayStarted,
    lastVotedOut,
    mafiaReveal,
  };
}
