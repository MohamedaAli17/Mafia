import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { WireSelectableRow } from "@/components/wireframe/WireSelectableRow";
import { WireSidebar } from "@/components/wireframe/WireSidebar";
import type { PublicPlayer } from "@/types/game.types";

export function DoctorSidebar({
  targets,
  onConfirmProtect,
}: {
  targets: PublicPlayer[];
  onConfirmProtect: (id: string) => void;
}) {
  const [sel, setSel] = useState<string | null>(null);

  return (
    <WireSidebar>
      <p className="m-0 text-[11px] text-white/40">Protect someone</p>
      <p className="mb-2.5 mt-1 text-[11px] text-white/25">Choose one player to shield tonight.</p>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {targets.map((p) => (
          <WireSelectableRow
            key={p.id}
            name={p.name}
            accent="doctor"
            selected={sel === p.id}
            onClick={() => setSel(p.id)}
            suffix={sel === p.id ? <span className="text-doctor text-base leading-none">🛡</span> : undefined}
          />
        ))}
      </div>
      <Button variant="accent" className="mt-auto w-full py-2.5 text-center" disabled={!sel} onClick={() => sel && onConfirmProtect(sel)}>
        Protect player
      </Button>
    </WireSidebar>
  );
}
