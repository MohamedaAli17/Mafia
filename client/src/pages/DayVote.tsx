import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { WireCamGrid, cellsForDayVote } from "@/components/wireframe/WireCamGrid";
import { VoteSidebar } from "@/components/game/VoteSidebar";
import { useGame } from "@/hooks/useGame";
import { useTimer } from "@/hooks/useTimer";
import { useRoomStore } from "@/store/roomStore";
import { emitSocket } from "@/services/socket";
import { formatTime } from "@/utils/roomUtils";

export default function DayVote() {
  const roomCode = useRoomStore((s) => s.roomCode);
  const { phase, round, players, votes, settings } = useGame();
  const discussionSeconds = settings?.discussionSeconds ?? 180;
  const { secondsLeft } = useTimer(phase === "day_discussion" ? discussionSeconds : 0);

  const barTitle =
    phase === "day_vote" ? (
      <span className="text-[13px] font-medium text-white">☀️ Voting — Round {round}</span>
    ) : (
      <span className="text-[13px] font-medium text-white">☀️ Discussion — Round {round}</span>
    );

  const barRight =
    phase === "day_discussion" ? (
      <span className="rounded-full border border-vote/30 bg-vote/10 px-3 py-0.5 text-[13px] text-vote">
        ⏱ {formatTime(secondsLeft)}
      </span>
    ) : undefined;

  const cells = cellsForDayVote(players, votes);

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar left={barTitle} right={barRight} />
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="flex-1 p-4">
            <WireCamGrid cells={cells} />
          </div>
          {phase === "day_vote" && roomCode && (
            <VoteSidebar
              players={players}
              votes={votes}
              onCastVote={(targetId) => emitSocket("day_vote", { roomCode, targetId })}
            />
          )}
        </div>
        <div className="border-t border-white/[0.06] p-3">
          <Link to="/over">
            <Button variant="outline" className="text-xs">
              Game over (dev)
            </Button>
          </Link>
        </div>
      </MafiaFrame>
    </PageLayout>
  );
}
