import { Tag } from "@/components/ui/Tag";
import type { GamePhase } from "@/types/game.types";

export function TopBar({ roomCode, phase }: { roomCode: string | null; phase: GamePhase }) {
  return (
    <header className="flex items-center justify-between border-b border-night-border bg-night-bg/90 px-4 py-2 text-sm backdrop-blur">
      <div className="flex items-center gap-2 text-muted">
        <span>Room</span>
        <span className="font-mono font-display text-lg tracking-wide text-night-fg">{roomCode ?? "—"}</span>
      </div>
      <Tag tone="neutral">{phase}</Tag>
    </header>
  );
}
