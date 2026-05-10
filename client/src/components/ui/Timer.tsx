import { formatTime } from "@/utils/roomUtils";

export function Timer({ seconds }: { seconds: number }) {
  return (
    <div className="rounded-md border border-night-border bg-night-surface px-3 py-1 font-mono text-sm tabular-nums text-vote">
      {formatTime(Math.max(0, seconds))}
    </div>
  );
}
