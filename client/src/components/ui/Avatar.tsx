export function Avatar({ name, className = "" }: { name: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={`flex h-10 w-10 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold text-white ${className}`.trim()}
    >
      {initials || "?"}
    </div>
  );
}
