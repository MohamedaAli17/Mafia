import { CameraTile, type TileState } from "@/components/game/CameraTile";
import type { PublicPlayer } from "@/types/game.types";

export function CameraGrid({ players, tileState }: { players: PublicPlayer[]; tileState: TileState }) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {players.map((p) => (
        <CameraTile key={p.id} player={p} state={p.isAlive ? tileState : "eliminated"} />
      ))}
    </div>
  );
}
