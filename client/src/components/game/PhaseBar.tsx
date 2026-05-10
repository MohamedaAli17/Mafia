import { Tag } from "@/components/ui/Tag";
import type { GamePhase } from "@/types/game.types";

const labels: Record<GamePhase, string> = {
  lobby: "Lobby",
  role_reveal: "Role reveal",
  night_mafia: "Night — Mafia",
  night_doctor: "Night — Doctor",
  day_reveal: "Day — Reveal",
  day_discussion: "Day — Discussion",
  day_vote: "Day — Vote",
  game_over: "Game over",
};

export function PhaseBar({ phase, round }: { phase: GamePhase; round: number }) {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-night-border bg-night-card/80 px-4 py-2 backdrop-blur">
      <Tag tone="warning">{labels[phase]}</Tag>
      <span className="text-xs text-muted">Round {round}</span>
    </div>
  );
}
