import type { ReactNode } from "react";
import { avatarColor, initials } from "@/utils/avatarUtils";

type Accent = "mafia" | "doctor" | "vote";

const sel: Record<Accent, string> = {
  mafia: "border-primary/50 bg-primary/15",
  doctor: "border-doctor/50 bg-doctor/15",
  vote: "border-vote/50 bg-vote/15",
};

const check: Record<Accent, string> = {
  mafia: "text-primary",
  doctor: "text-doctor",
  vote: "text-vote",
};

export function WireSelectableRow({
  name,
  selected,
  onClick,
  accent,
  suffix,
  avatarSize = 28,
}: {
  name: string;
  selected?: boolean;
  onClick?: () => void;
  accent: Accent;
  suffix?: ReactNode;
  avatarSize?: number;
}) {
  const bg = avatarColor(name);
  const ini = initials(name);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`mb-[5px] flex w-full cursor-pointer items-center gap-2 rounded-lg border px-2 py-[7px] text-left transition ${
        selected ? sel[accent] : "border-white/[0.06] bg-white/[0.04] hover:bg-white/[0.07]"
      }`.trim()}
    >
      <span
        className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
        style={{
          width: avatarSize,
          height: avatarSize,
          fontSize: avatarSize <= 26 ? 10 : 11,
          background: bg,
        }}
      >
        {ini.slice(0, 2)}
      </span>
      <span className="min-w-0 flex-1 truncate text-[12px]">{name}</span>
      {suffix !== undefined ? suffix : selected ? <span className={check[accent]}>✓</span> : null}
    </button>
  );
}
