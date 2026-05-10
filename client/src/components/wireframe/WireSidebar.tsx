import type { ReactNode } from "react";

export function WireSidebar({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <aside
      className={`flex w-[200px] shrink-0 flex-col border-l border-white/[0.07] bg-[#080814] p-4 ${className}`.trim()}
    >
      {children}
    </aside>
  );
}
