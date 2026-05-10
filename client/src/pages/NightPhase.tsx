import { useMemo, useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import {
  WireCamGrid,
  cellsAllMoon,
  cellsMafiaNight,
  type CamCell,
} from "@/components/wireframe/WireCamGrid";
import { MafiaSidebar } from "@/components/game/MafiaSidebar";
import { DoctorSidebar } from "@/components/game/DoctorSidebar";
import { useGame } from "@/hooks/useGame";
import { useDaily } from "@/hooks/useDaily";
import { usePlayerStore } from "@/store/playerStore";
import { useRoomStore } from "@/store/roomStore";
import { emitSocket } from "@/services/socket";
import { useTimer } from "@/hooks/useTimer";
import { formatTime } from "@/utils/roomUtils";

export default function NightPhase() {
  const roomCode = useRoomStore((s) => s.roomCode);
  const myName = usePlayerStore((s) => s.name);
  const partners = usePlayerStore((s) => s.partners);
  const role = usePlayerStore((s) => s.role);
  const { phase, round, players, nightActionTargets } = useGame();
  const { secondsLeft } = useTimer(45);
  const { turnOffCamera } = useDaily();

  useEffect(() => {
    void turnOffCamera();
  }, [turnOffCamera]);

  const partnerIds = useMemo(() => new Set(partners.map((p) => p.id)), [partners]);

  const cells: CamCell[] = useMemo(() => {
    if (phase === "night_mafia" && role === "mafia") {
      return cellsMafiaNight(players, myName, partnerIds);
    }
    return cellsAllMoon(players);
  }, [phase, role, players, myName, partnerIds]);

  const showMafia = role === "mafia" && phase === "night_mafia";
  const showDoctor = role === "doctor" && phase === "night_doctor";
  const panelTargets = nightActionTargets;
  const timerLabel = formatTime(secondsLeft);

  let barLeft: ReactNode;
  let barRight: ReactNode | undefined;

  if (phase === "night_mafia" && role === "mafia") {
    barLeft = (
      <span className="text-[13px] font-medium text-[#AFA9EC]">🌙 Mafia turn — choose your target</span>
    );
    barRight = (
      <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-0.5 text-[13px] text-[#AFA9EC]">
        ⏱ {timerLabel}
      </span>
    );
  } else if (phase === "night_doctor" && role === "doctor") {
    barLeft = (
      <span className="text-[13px] font-medium text-[#5DCAA5]">🌙 Doctor turn — protect someone</span>
    );
    barRight = (
      <span className="rounded-full border border-doctor/30 bg-doctor/10 px-3 py-0.5 text-[13px] text-[#5DCAA5]">
        ⏱ {timerLabel}
      </span>
    );
  } else {
    barLeft = (
      <span className="text-[13px] font-medium text-[#AFA9EC]">🌙 Night phase — Round {round}</span>
    );
  }

  const waiting =
    (phase === "night_mafia" && role !== "mafia") || (phase === "night_doctor" && role !== "doctor");

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar left={barLeft} right={barRight} />
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="flex flex-1 flex-col items-center gap-5 p-4 md:items-stretch">
            <WireCamGrid cells={cells} />
            {waiting && (
              <div className="text-center">
                <p className="m-0 text-[14px] text-white/40">
                  {phase === "night_doctor"
                    ? "The Doctor is protecting someone..."
                    : "Everyone is sleeping... the Mafia is choosing their target"}
                </p>
                <p className="mt-1 text-[12px] text-white/20">Cameras will come back on at dawn</p>
              </div>
            )}
          </div>
          {showMafia && roomCode && (
            <MafiaSidebar
              targets={panelTargets.length ? panelTargets : []}
              onConfirmTarget={(id) => emitSocket("night_mafia_vote", { roomCode, targetId: id })}
            />
          )}
          {showDoctor && roomCode && (
            <DoctorSidebar
              targets={panelTargets.length ? panelTargets : []}
              onConfirmProtect={(id) => emitSocket("night_doctor_save", { roomCode, targetId: id })}
            />
          )}
        </div>
        <div className="border-t border-white/[0.06] p-3">
          <Link to="/vote">
            <Button variant="outline" className="text-xs">
              Skip to day (dev)
            </Button>
          </Link>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
