import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { WireAvatar } from "@/components/wireframe/WireAvatar";

export function GameOverScreen({
  winner,
  mafia,
}: {
  winner: "mafia" | "civilians";
  mafia: { id: string; name: string }[];
}) {
  const civWin = winner === "civilians";

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 py-10 text-center">
      <div
        className={`flex h-[70px] w-[70px] items-center justify-center rounded-full border-2 text-[32px] ${
          civWin ? "border-doctor bg-doctor/15" : "border-primary bg-primary/15"
        }`.trim()}
      >
        {civWin ? "🏆" : "🎭"}
      </div>
      <p className="m-0 font-display text-[26px] font-medium text-white">
        {civWin ? "Civilians win!" : "Mafia wins!"}
      </p>
      <p className="m-0 max-w-sm text-[13px] text-white/40">
        {civWin ? "The mafia was caught and eliminated." : "The town could not find the mafia in time."}
      </p>
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-8 py-5">
        <p className="m-0 mb-3.5 text-[11px] text-white/40">The mafia was</p>
        <div className="flex flex-wrap justify-center gap-8">
          {mafia.map((m) => (
            <div key={m.id} className="flex flex-col items-center gap-1.5">
              <WireAvatar name={m.name} size={46} />
              <span className="text-[13px] font-medium text-white">{m.name}</span>
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-[#AFA9EC]">
                Mafia
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button variant="join" className="px-8 py-2.5" onClick={() => window.location.reload()}>
          Play again
        </Button>
        <Link
          to="/"
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-transparent px-8 py-2.5 text-[13px] font-medium text-white/70 transition hover:bg-white/[0.06]"
        >
          Main menu
        </Link>
      </div>
    </div>
  );
}
