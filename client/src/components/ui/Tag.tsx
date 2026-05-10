import type { ReactNode } from "react";

type Tone = "neutral" | "danger" | "success" | "warning";

const tones: Record<Tone, string> = {
  neutral: "border-night-border bg-night-surface text-slate-200",
  danger: "border-danger/50 bg-danger/15 text-red-200",
  success: "border-doctor/50 bg-doctor/15 text-emerald-200",
  warning: "border-vote/50 bg-vote/15 text-amber-100",
};

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${tones[tone]}`.trim()}
    >
      {children}
    </span>
  );
}
