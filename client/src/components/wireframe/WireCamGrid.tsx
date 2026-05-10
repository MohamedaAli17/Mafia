import { WireAvatar } from "@/components/wireframe/WireAvatar";
import { votesForTarget } from "@/utils/voteDisplay";
import type { PublicPlayer } from "@/types/game.types";

export type CamCellMode = "moon" | "live";

export interface CamCell {
  player: PublicPlayer;
  mode: CamCellMode;
  tag?: "you" | "partner";
  /** Greyscale + red border like wireframe elimination */
  eliminated?: boolean;
  voteCount?: number;
}

function tagClass(t: "you" | "partner"): string {
  return t === "you"
    ? "mt-0.5 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] text-[#AFA9EC]"
    : "mt-0.5 rounded-full bg-primary/20 px-2 py-0.5 text-[10px] text-[#AFA9EC]";
}

export function WireCamGrid({ cells }: { cells: CamCell[] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {cells.map(({ player, mode, tag, eliminated, voteCount }) => (
        <div
          key={player.id}
          className={`relative flex aspect-[4/3] flex-col items-center justify-center gap-1 rounded-lg border border-white/[0.08] bg-[#111827] ${
            eliminated ? "opacity-40 grayscale-[0.85]" : ""
          } ${eliminated ? "border-danger/50" : tag ? "border-primary/50" : ""}`.trim()}
        >
          {mode === "moon" ? (
            <>
              <span className="text-[22px] leading-none" aria-hidden>
                🌙
              </span>
              <span className="mt-1 text-[11px] text-white/25">{player.name}</span>
            </>
          ) : (
            <>
              <WireAvatar name={player.name} size={38} />
              <span className="mt-1 text-[11px] text-white/90">{player.name}</span>
              {tag && <span className={tagClass(tag)}>{tag === "you" ? "you" : "partner"}</span>}
            </>
          )}
          {voteCount != null && voteCount > 0 && (
            <span className="mt-0.5 rounded-full bg-vote px-[7px] py-0.5 text-[10px] font-medium text-[#412402]">
              {voteCount} vote{voteCount === 1 ? "" : "s"}
            </span>
          )}
          {eliminated && (
            <span className="mt-0.5 text-lg text-danger/90" aria-hidden>
              ✕
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

/** Build cells for day discussion / vote: live tiles + vote counts */
export function cellsForDayVote(players: PublicPlayer[], votes: Record<string, string>): CamCell[] {
  return players.map((p) => ({
    player: p,
    mode: "live" as const,
    eliminated: !p.isAlive,
    voteCount: p.isAlive ? votesForTarget(p.id, votes) : undefined,
  }));
}

/** Night: everyone moon, names under */
export function cellsAllMoon(players: PublicPlayer[]): CamCell[] {
  return players.map((p) => ({ player: p, mode: "moon" as const }));
}

/** Day / morning grid: live tiles, grey + ✕ for eliminated players */
export function cellsMorningLive(players: PublicPlayer[]): CamCell[] {
  return players.map((p) => ({
    player: p,
    mode: "live" as const,
    eliminated: !p.isAlive,
  }));
}

/** Night mafia view: self + partner live, rest moon */
export function cellsMafiaNight(
  players: PublicPlayer[],
  selfName: string,
  partnerIds: Set<string>,
  selfId?: string
): CamCell[] {
  return players.map((p) => {
    const isSelf = selfId ? p.id === selfId : p.name === selfName;
    const isPartner = partnerIds.has(p.id);
    if (isSelf) return { player: p, mode: "live", tag: "you" };
    if (isPartner) return { player: p, mode: "live", tag: "partner" };
    return { player: p, mode: "moon" };
  });
}
