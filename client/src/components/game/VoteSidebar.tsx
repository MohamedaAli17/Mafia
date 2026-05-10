import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WireSelectableRow } from "@/components/wireframe/WireSelectableRow";
import { WireSidebar } from "@/components/wireframe/WireSidebar";
import { voteProgressLabel } from "@/utils/voteDisplay";
import type { PublicPlayer } from "@/types/game.types";

export function VoteSidebar({
  players,
  votes,
  onCastVote,
}: {
  players: PublicPlayer[];
  votes: Record<string, string>;
  onCastVote: (targetId: string) => void;
}) {
  const alive = players.filter((p) => p.isAlive);
  const [sel, setSel] = useState<string | null>(null);

  return (
    <WireSidebar>
      <p className="m-0 text-[11px] text-white/40">Vote to eliminate</p>
      <p className="mb-2.5 mt-1 text-[11px] text-white/25">{voteProgressLabel(votes, alive.length)}</p>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {alive.map((p) => (
          <WireSelectableRow
            key={p.id}
            name={p.name}
            accent="vote"
            selected={sel === p.id}
            onClick={() => setSel(p.id)}
          />
        ))}
      </div>
      <Button variant="castVote" className="mt-auto w-full py-2.5 text-center" disabled={!sel} onClick={() => sel && onCastVote(sel)}>
        Cast my vote
      </Button>
    </WireSidebar>
  );
}
