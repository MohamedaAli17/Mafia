import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";
import { GameOverScreen } from "@/components/game/GameOverScreen";
import { useGame } from "@/hooks/useGame";

export default function GameOver() {
  const { winner, mafiaReveal } = useGame();
  const side = winner ?? "civilians";

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar />
        <GameOverScreen winner={side} mafia={mafiaReveal} />
      </MafiaFrame>
    </PageLayout>
  );
}
