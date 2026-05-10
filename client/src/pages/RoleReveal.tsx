import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireAvatar } from "@/components/wireframe/WireAvatar";
import { usePlayerStore } from "@/store/playerStore";
import { useGame } from "@/hooks/useGame";

const roleCopy: Record<string, { title: string; body: string }> = {
  mafia: {
    title: "Your mission",
    body: "Each night, you and your partner pick a civilian to eliminate. Blend in during the day — don't get voted out.",
  },
  doctor: {
    title: "Your mission",
    body: "Each night, choose one player to protect from the Mafia. If you save their target, nobody dies that night.",
  },
  civilian: {
    title: "Your mission",
    body: "You have no night power. Use discussion and votes to find the Mafia before they outnumber the town.",
  },
};

export default function RoleReveal() {
  const navigate = useNavigate();
  const role = usePlayerStore((s) => s.role);
  const partners = usePlayerStore((s) => s.partners);
  const { round } = useGame();

  if (!role) {
    return (
      <PageLayout>
        <MafiaFrame>
          <BrowserBar />
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
            <p className="text-white/40">Waiting for role…</p>
            <Link to="/lobby" className="text-sm text-primary-muted hover:underline">
              Back
            </Link>
          </div>
        </MafiaFrame>
      </PageLayout>
    );
  }

  const copy = roleCopy[role] ?? roleCopy.civilian;
  const roleLabel = role === "mafia" ? "MAFIA" : role === "doctor" ? "DOCTOR" : "CIVILIAN";
  const emoji = role === "mafia" ? "🎭" : role === "doctor" ? "🛡" : "👤";

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar
          left={<span className="text-[12px] text-white/40">Round {round || 1} starting</span>}
        />
        <div className="flex flex-1 flex-wrap items-center justify-center gap-10 px-6 py-8 lg:flex-nowrap">
          <div className="text-center">
            <p className="mb-[18px] text-[11px] tracking-[0.08em] text-white/35">YOUR SECRET ROLE</p>
            <div className="relative mx-auto mb-[18px] flex h-[210px] w-[150px] flex-col items-center justify-center rounded-2xl border-2 border-primary bg-[#1a0a2e]">
              <p className="absolute left-0 right-0 top-3 m-0 text-center text-[10px] tracking-[0.1em] text-primary/50">
                {roleLabel}
              </p>
              <span className="mb-2.5 text-[44px] leading-none">{emoji}</span>
              <p className="m-0 text-[16px] font-medium capitalize text-[#AFA9EC]">{role}</p>
            </div>
            <Button className="px-8 py-2.5" onClick={() => navigate("/night")}>
              I understand
            </Button>
          </div>
          <div className="max-w-[260px]">
            <p className="m-0 text-[15px] font-medium text-white">{copy.title}</p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-white/50">{copy.body}</p>
            {role === "mafia" && partners.length > 0 && (
              <div className="mt-4 rounded-[10px] border border-primary/25 bg-primary/10 p-3.5">
                <p className="m-0 text-[11px] text-white/40">Your partner</p>
                {partners.map((m) => (
                  <div key={m.id} className="mt-2 flex items-center gap-2.5">
                    <WireAvatar name={m.name} size={34} />
                    <div>
                      <p className="m-0 text-[13px] font-medium text-white">{m.name}</p>
                      <p className="m-0 text-[11px] text-white/35">Mafia</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
