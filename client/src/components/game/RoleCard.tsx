import { Tag } from "@/components/ui/Tag";
import type { Role } from "@/types/game.types";

const labels: Record<Role, string> = {
  mafia: "Mafia",
  doctor: "Doctor",
  civilian: "Civilian",
};

export function RoleCard({ role }: { role: Role }) {
  if (role === "mafia") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-primary/40 bg-primary/10 p-6">
        <span className="inline-flex items-center rounded-full border border-primary/50 bg-night-surface px-2 py-0.5 text-xs font-medium text-primary-muted">
          {labels.mafia}
        </span>
        <p className="text-center text-sm text-muted">This role is private. Do not share your card.</p>
      </div>
    );
  }
  const tone = role === "doctor" ? "success" : "neutral";
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-night-border bg-night-card p-6">
      <Tag tone={tone}>{labels[role]}</Tag>
      <p className="text-center text-sm text-muted">This role is private. Do not share your card.</p>
    </div>
  );
}
