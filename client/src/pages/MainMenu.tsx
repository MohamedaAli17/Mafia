import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { PageLayout } from "@/components/layout/PageLayout";
import { MafiaFrame } from "@/components/wireframe/MafiaFrame";
import { BrowserBar } from "@/components/wireframe/BrowserBar";

const btnBase =
  "inline-flex items-center justify-center rounded-lg px-6 py-2.5 text-[13px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d1a]";

export default function MainMenu() {
  const [howOpen, setHowOpen] = useState(false);

  return (
    <PageLayout>
      <MafiaFrame>
        <BrowserBar urlRight={<span className="text-[11px] text-white/30">mafia.game</span>} />
        <div className="flex min-h-[360px] flex-1 flex-col items-center justify-center gap-4 px-8 py-10">
          <div className="flex h-[60px] w-[60px] items-center justify-center rounded-2xl border border-primary/40 bg-[#1a1030] text-[28px]">
            🕵️
          </div>
          <p className="m-0 font-display text-[28px] font-semibold text-white">Mafia</p>
          <p className="m-0 max-w-md text-center text-white/40">The game of deception — play with friends online</p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <Link to="/enter-name?flow=create" className={`${btnBase} bg-primary text-white hover:bg-primary-hover`}>
              Create a game
            </Link>
            <Link to="/enter-name?flow=join" className={`${btnBase} bg-doctor text-white hover:opacity-90`}>
              Join a game
            </Link>
          </div>
          <button
            type="button"
            className={`${btnBase} border border-white/20 bg-transparent text-white/70 hover:bg-white/[0.06]`}
            onClick={() => setHowOpen(true)}
          >
            How to play
          </button>
        </div>
      </MafiaFrame>

      <Modal open={howOpen} title="How to play" onClose={() => setHowOpen(false)}>
        <ul className="list-inside list-disc space-y-2 text-sm text-muted">
          <li>
            <strong className="text-night-fg">Mafia</strong> eliminate one player each night and blend in by day.
          </li>
          <li>
            <strong className="text-night-fg">Doctor</strong> protects one player each night; a save cancels a kill.
          </li>
          <li>
            <strong className="text-night-fg">Civilians</strong> discuss and vote to eliminate suspects.
          </li>
          <li>Civilians win when all Mafia are gone. Mafia win when they are at parity or greater with non-Mafia.</li>
          <li>At night, cameras turn off and only the active role sees a private action panel.</li>
        </ul>
      </Modal>
    </PageLayout>
  );
}
