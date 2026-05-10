import type { ReactNode } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import type { PublicPlayer } from "@/types/game.types";

export function PlayerRow({
  player,
  action,
}: {
  player: PublicPlayer;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-night-border bg-night-bg px-3 py-2">
      <div className="flex min-w-0 items-center gap-3">
        <Avatar name={player.name} />
        <div className="min-w-0">
          <p className="truncate font-medium text-night-fg">
            {player.name}
            {player.isHost ? <span className="ml-2 text-xs text-muted">Host</span> : null}
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {!player.isAlive && <Tag tone="danger">Out</Tag>}
          </div>
        </div>
      </div>
      {action}
    </div>
  );
}
