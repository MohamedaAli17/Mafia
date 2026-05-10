import type { ReactNode } from "react";

/** Outer canvas behind the framed “window” (wireframe v2). */
export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#05050a] font-sans text-night-fg antialiased">
      {children}
    </div>
  );
}
