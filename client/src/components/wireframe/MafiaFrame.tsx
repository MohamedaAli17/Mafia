import type { ReactNode } from "react";

/** Outer padding + inner “window” from wireframes v2. */
export function MafiaFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`p-3 ${className}`.trim()}>
      <div className="mx-auto flex min-h-[min(100dvh-24px,880px)] w-full max-w-[960px] flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d0d1a] text-[13px] text-white shadow-2xl">
        {children}
      </div>
    </div>
  );
}
