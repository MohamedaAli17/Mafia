import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireSidebar } from "@/components/wireframe/WireSidebar";
import { emitSocket } from "@/services/socket";
import { usePlayerStore } from "@/store/playerStore";
import { getRoleComposition } from "@/utils/roleUtils";

const MAX_CHOICES = [5, 6, 7, 8, 10] as const;

function maxPill(active: boolean): string {
  return active
    ? "flex-1 rounded-lg border border-primary bg-[#3C3489] py-2 text-center text-[13px] text-white"
    : "flex-1 rounded-lg border border-white/10 bg-white/[0.06] py-2 text-center text-[13px] text-white/90 hover:bg-white/[0.08]";
}

const greenOn = "flex-1 rounded-lg border border-doctor bg-[#0c3d2b] py-2 text-center text-[12px] text-[#5DCAA5]";
const toggleOff = "flex-1 rounded-lg border border-white/10 bg-white/[0.05] py-2 text-center text-[12px] text-white/60 hover:bg-white/[0.08]";

export default function CreateRoom() {
  const navigate = useNavigate();
  const name = usePlayerStore((s) => s.name);
  const [maxPlayers, setMaxPlayers] = useState<number>(6);
  const [isPublic, setIsPublic] = useState(false);
  const [discussionMin, setDiscussionMin] = useState(3);
  const [cameraRequired, setCameraRequired] = useState(true);

  const comp = getRoleComposition(maxPlayers);

  const create = () => {
    if (!name.trim()) return;
    emitSocket("create_room", {
      playerName: name.trim(),
      maxPlayers,
      isPublic,
      discussionSeconds: discussionMin * 60,
      cameraRequired,
    });
    navigate("/lobby");
  };

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar left={<span className="text-[12px] text-white/40">Create a game</span>} />
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="flex-1 space-y-5 p-6">
            <div className="grid grid-cols-2 gap-[18px]">
              <div>
                <p className="mb-2 text-[11px] text-white/40">Max players</p>
                <div className="flex gap-1.5">
                  {MAX_CHOICES.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={maxPill(maxPlayers === n)}
                      onClick={() => setMaxPlayers(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-[11px] text-white/40">Mode</p>
                <div className="flex gap-1.5">
                  <button type="button" className={!isPublic ? greenOn : toggleOff} onClick={() => setIsPublic(false)}>
                    Private
                  </button>
                  <button type="button" className={isPublic ? maxPill(true) : toggleOff} onClick={() => setIsPublic(true)}>
                    Public
                  </button>
                </div>
              </div>
              <div className="col-span-2">
                <p className="mb-2 text-[11px] text-white/40">Discussion time</p>
                <div className="flex items-center gap-2.5">
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={discussionMin}
                    onChange={(e) => setDiscussionMin(Number(e.target.value))}
                    className="h-2 flex-1 cursor-pointer accent-primary"
                  />
                  <span className="text-[13px] text-white/80">{discussionMin} min</span>
                </div>
              </div>
              <div className="col-span-2">
                <p className="mb-2 text-[11px] text-white/40">Camera</p>
                <div className="flex gap-1.5">
                  <button type="button" className={cameraRequired ? greenOn : toggleOff} onClick={() => setCameraRequired(true)}>
                    Required
                  </button>
                  <button type="button" className={!cameraRequired ? maxPill(true) : toggleOff} onClick={() => setCameraRequired(false)}>
                    Optional
                  </button>
                </div>
              </div>
            </div>
            <Button className="px-9 py-2.5" onClick={create}>
              Create room
            </Button>
            <Link to="/enter-name?flow=create" className="block text-center text-[12px] text-white/35 hover:text-white/55">
              Back
            </Link>
          </div>
          <WireSidebar>
            <p className="m-0 text-[11px] text-white/40">Roles ({maxPlayers} players)</p>
            {comp ? (
              <div className="mt-3 space-y-1.5">
                {(
                  [
                    ["Mafia", comp.mafia, "#7F77DD"],
                    ["Doctor", comp.doctor, "#1D9E75"],
                    ["Civilians", comp.civilian, "#888"],
                  ] as const
                ).map(([label, count, color]) => (
                  <div
                    key={label}
                    className="mb-1.5 flex items-center gap-2 rounded-lg bg-white/[0.04] px-2 py-1.5"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                    <span className="flex-1 text-[12px]">{label}</span>
                    <span className="text-[12px] text-white/50">×{count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-[11px] text-white/30">Invalid player count.</p>
            )}
          </WireSidebar>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
