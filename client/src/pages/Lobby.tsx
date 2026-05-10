import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireSidebar } from "@/components/wireframe/WireSidebar";
import { WireAvatar } from "@/components/wireframe/WireAvatar";
import { emitSocket } from "@/services/socket";
import { useGame } from "@/hooks/useGame";
import { useRoomStore } from "@/store/roomStore";
import { usePlayerStore } from "@/store/playerStore";

export default function Lobby() {
  const navigate = useNavigate();
  const roomCode = useRoomStore((s) => s.roomCode);
  const myName = usePlayerStore((s) => s.name);
  const { players, settings } = useGame();
  const max = settings?.maxPlayers ?? 10;

  const start = () => {
    if (!roomCode) return;
    emitSocket("start_game", { roomCode });
    navigate("/role");
  };

  const emptySlots = Math.max(0, max - players.length);

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar
          left={
            <>
              <span className="text-[12px] text-white/40">Room code:</span>
              <span className="text-[13px] font-semibold tracking-[0.06em] text-[#AFA9EC]">{roomCode ?? "—"}</span>
            </>
          }
          right={
            <span className="rounded-full bg-white/[0.06] px-3 py-0.5 text-[12px] text-white/40">
              {players.length} / {max} players
            </span>
          }
        />
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="flex-1 p-5">
            <p className="m-0 text-[15px] font-medium text-white">Waiting for players...</p>
            <p className="mb-[18px] mt-1 text-[12px] text-white/35">Game starts when the host clicks start</p>
            <div className="grid grid-cols-3 gap-2.5">
              {players.map((p) => {
                const you = p.name === myName;
                return (
                  <div
                    key={p.id}
                    className="flex flex-col items-center gap-1.5 rounded-[10px] border border-white/[0.07] bg-white/[0.04] px-3 py-3.5"
                  >
                    <WireAvatar name={p.name} size={40} />
                    <span className="text-[12px] text-white/90">{p.name}</span>
                    {you && p.isHost ? (
                      <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-medium text-[#AFA9EC]">
                        you · host
                      </span>
                    ) : you ? (
                      <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-medium text-[#AFA9EC]">
                        you
                      </span>
                    ) : (
                      <span className="text-[10px] text-white/30">ready</span>
                    )}
                  </div>
                );
              })}
              {Array.from({ length: emptySlots }).map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="flex flex-col items-center justify-center gap-1 rounded-[10px] border border-dashed border-white/10 py-3.5"
                >
                  <span className="text-[20px] text-white/20">···</span>
                  <span className="text-[11px] text-white/25">Waiting...</span>
                </div>
              ))}
            </div>
          </div>
          <WireSidebar className="gap-2.5">
            <p className="m-0 text-[11px] text-white/40">Settings</p>
            <div className="flex justify-between border-b border-white/[0.06] py-1.5 text-[12px]">
              <span className="text-white/40">Players</span>
              <span>{max} max</span>
            </div>
            <div className="flex justify-between border-b border-white/[0.06] py-1.5 text-[12px]">
              <span className="text-white/40">Mode</span>
              <span>{settings?.isPublic ? "Public" : "Private"}</span>
            </div>
            <div className="flex justify-between border-b border-white/[0.06] py-1.5 text-[12px]">
              <span className="text-white/40">Discussion</span>
              <span>{Math.round((settings?.discussionSeconds ?? 180) / 60)} min</span>
            </div>
            <div className="flex justify-between border-b border-white/[0.06] py-1.5 text-[12px]">
              <span className="text-white/40">Camera</span>
              <span>{settings?.cameraRequired ? "Required" : "Optional"}</span>
            </div>
            <Button className="mt-auto w-full py-2.5 text-center" onClick={start}>
              Start game
            </Button>
            <Link to="/" className="text-center text-[11px] text-white/30 hover:text-white/50">
              Leave
            </Link>
          </WireSidebar>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
