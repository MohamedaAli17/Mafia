import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { emitSocket } from "@/services/socket";
import { usePlayerStore } from "@/store/playerStore";

export default function JoinRoom() {
  const navigate = useNavigate();
  const name = usePlayerStore((s) => s.name);
  const [roomCode, setRoomCode] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const join = () => {
    if (!name.trim() || roomCode.length !== 6) return;
    emitSocket("join_room", { roomCode: roomCode.trim(), playerName: name.trim() });
    navigate("/lobby");
  };

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar />
        <div className="flex flex-1 flex-col items-center justify-center px-8 py-10">
          <div className="w-full max-w-[400px] text-center">
            <p className="m-0 text-[20px] font-medium text-white">Join a game</p>
            <p className="mb-7 mt-1.5 text-[13px] text-white/40">
              Enter the 6-character room code from your host
            </p>
            <input
              ref={inputRef}
              type="text"
              inputMode="text"
              autoCapitalize="characters"
              maxLength={6}
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
              className="sr-only"
              aria-label="Room code"
            />
            <button
              type="button"
              className="mb-2 flex w-full gap-2"
              onClick={() => inputRef.current?.focus()}
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex aspect-square flex-1 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.07] text-[20px] font-semibold text-white"
                >
                  {roomCode[i] ?? ""}
                </div>
              ))}
            </button>
            <p className="mb-5 text-[11px] text-white/25">Ask your host for the code</p>
            <Button variant="join" className="mb-3.5 block w-full py-2.5 text-center" onClick={join}>
              Join game
            </Button>
            <div className="border-t border-white/[0.08] pt-3.5">
              <p className="mb-2.5 text-[12px] text-white/30">or find a public game</p>
              <button
                type="button"
                className="w-full cursor-not-allowed rounded-lg border border-white/20 bg-transparent py-2 text-[13px] text-white/40"
                disabled
              >
                Browse matchmaking →
              </button>
            </div>
            <Link to="/enter-name?flow=join" className="mt-4 inline-block text-[12px] text-white/35 hover:text-white/55">
              Back
            </Link>
          </div>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
