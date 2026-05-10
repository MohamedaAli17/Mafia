import type { ReactNode } from "react";

export function BrowserBar({
  left,
  center,
  right,
  urlRight,
}: {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  /** e.g. mafia.game — shown when no `right` */
  urlRight?: ReactNode;
}) {
  return (
    <header className="flex h-[38px] shrink-0 items-center gap-1.5 border-b border-white/[0.07] bg-[#080814] px-4 text-[13px] text-white">
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5f56]" aria-hidden />
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffbd2e]" aria-hidden />
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#27c93f]" aria-hidden />
      {left ? <div className="ml-2 flex min-w-0 items-center gap-2">{left}</div> : null}
      {center != null && <div className="flex min-w-0 flex-1 items-center justify-center px-2">{center}</div>}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        {right ?? urlRight ?? <span className="text-[11px] text-white/30">mafia.game</span>}
      </div>
    </header>
  );
}
