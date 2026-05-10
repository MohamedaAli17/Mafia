import { avatarColor, initials } from "@/utils/avatarUtils";

export function WireAvatar({
  name,
  size = 38,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-semibold text-white ${className}`.trim()}
      style={{
        width: size,
        height: size,
        fontSize: size >= 44 ? 16 : size >= 34 ? 13 : 11,
        background: avatarColor(name),
      }}
    >
      {initials(name).slice(0, 2)}
    </span>
  );
}
