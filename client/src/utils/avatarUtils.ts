const PALETTE = ["#534AB7", "#0F6E56", "#993C1D", "#185FA5", "#993556", "#854F0B", "#5B4B8A", "#2D6A4F"];

export function avatarColor(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h + seed.charCodeAt(i) * (i + 1)) % PALETTE.length;
  }
  return PALETTE[h]!;
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0]![0]! + parts[1]![0]!).toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase() || "?";
}
