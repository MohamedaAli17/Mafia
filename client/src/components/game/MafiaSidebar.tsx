import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WireSelectableRow } from "@/components/wireframe/WireSelectableRow";
import { WireSidebar } from "@/components/wireframe/WireSidebar";
import type { PublicPlayer } from "@/types/game.types";

export function MafiaSidebar({
  targets,
  onConfirmTarget,
}: {
  targets: PublicPlayer[];
  onConfirmTarget: (id: string) => void;
}) {
  const [sel, setSel] = useState<string | null>(null);

  return (
    <WireSidebar>
      <p className="m-0 text-[11px] text-white/40">Choose victim</p>
      <p className="mb-2.5 mt-1 text-[11px] text-white/25">Tap a player, then confirm.</p>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {targets.map((p) => (
          <WireSelectableRow
            key={p.id}
            name={p.name}
            accent="mafia"
            selected={sel === p.id}
            onClick={() => setSel(p.id)}
          />
        ))}
      </div>
      <Button
        className="mt-auto w-full py-2.5 text-center"
        disabled={!sel}
        onClick={() => sel && onConfirmTarget(sel)}
      >
        Confirm target
      </Button>
    </WireSidebar>
  );
}
