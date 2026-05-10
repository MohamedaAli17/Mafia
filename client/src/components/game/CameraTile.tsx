import { Avatar } from "@/components/ui/Avatar";
import type { PublicPlayer } from "@/types/game.types";

export type TileState = "live" | "dark" | "eliminated";

export function CameraTile({ player, state }: { player: PublicPlayer; state: TileState }) {
  const dim = state !== "live";
  return (
    <div
      className={`relative flex aspect-video flex-col items-center justify-center rounded-lg border border-night-border bg-gradient-to-b from-night-card to-night-bg ${dim ? "opacity-60" : ""}`.trim()}
    >
      {state === "dark" && (
        <span className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-night-bg/90 text-4xl text-indigo-200/80">
          <span aria-hidden>🌙</span>
          <span className="mt-2 text-xs font-medium uppercase tracking-wide text-slate-400">Night</span>
        </span>
      )}
      <Avatar name={player.name} className="relative z-[1] h-14 w-14 text-base" />
      <p className="relative z-[1] mt-2 max-w-full truncate px-2 text-center text-sm text-slate-200">{player.name}</p>
      {state === "eliminated" && (
        <span className="absolute inset-0 z-[2] flex items-center justify-center text-4xl text-red-500">×</span>
      )}
    </div>
  );
}
