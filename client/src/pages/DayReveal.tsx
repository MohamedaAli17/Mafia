import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireCamGrid, cellsMorningLive } from "@/components/wireframe/WireCamGrid";
import { useGame } from "@/hooks/useGame";
import { useDaily } from "@/hooks/useDaily";

export default function DayReveal() {
  const navigate = useNavigate();
  const { lastDayStarted, round, players } = useGame();
  const { turnOnCamera } = useDaily();

  useEffect(() => {
    void turnOnCamera();
  }, [turnOnCamera]);

  const elim = lastDayStarted?.eliminated;
  const wasProtected = lastDayStarted?.wasProtected ?? false;
  const revealRole = lastDayStarted?.role;
  const cells = cellsMorningLive(players);
  const hasPayload = lastDayStarted != null;

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar
          left={<span className="text-[13px] font-medium text-white">☀️ Morning — Round {round}</span>}
        />
        <div className="relative flex-1 p-4">
          <WireCamGrid cells={cells} />
          <div className="absolute inset-4 flex items-center justify-center rounded-xl bg-black/60">
            <div className="max-w-md rounded-[14px] border border-danger/40 bg-[#0d0d1a] px-10 py-7 text-center">
              <div className="mb-3 text-[40px] leading-none text-danger/90">✕</div>
              {!hasPayload ? (
                <>
                  <p className="m-0 text-[18px] font-medium text-white">Morning</p>
                  <p className="mt-1.5 text-[13px] text-white/40">Waiting for night results…</p>
                </>
              ) : elim ? (
                <>
                  <p className="m-0 text-[18px] font-medium text-white">{elim.name} was eliminated</p>
                  <p className="mt-1.5 text-[13px] text-white/40">They were a {elim.role}</p>
                  <p className="mt-1 text-[12px] text-white/30">The Doctor could not save them.</p>
                </>
              ) : wasProtected ? (
                <>
                  <p className="m-0 text-[18px] font-medium text-white">No one died last night</p>
                  <p className="mt-1.5 text-[13px] text-white/40">
                    The Doctor&apos;s protection worked
                    {revealRole ? ` (saved player was ${revealRole}).` : ""}
                  </p>
                </>
              ) : (
                <>
                  <p className="m-0 text-[18px] font-medium text-white">Quiet night</p>
                  <p className="mt-1.5 text-[13px] text-white/40">No elimination.</p>
                </>
              )}
              <Button variant="outline" className="mt-5 border-white/20 bg-[#1e1e2e] px-7 py-2" onClick={() => navigate("/vote")}>
                Start discussion
              </Button>
            </div>
          </div>
        </div>
        <div className="border-t border-white/[0.06] p-3">
          <Link to="/">
            <Button variant="outline" className="text-xs">
              Main menu
            </Button>
          </Link>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
