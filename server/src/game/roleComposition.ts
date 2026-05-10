/** Role counts per CONTEXT.md (Mafia / Doctor / Civilians). */
const TABLE: Record<number, { mafia: number; doctor: number }> = {
  5: { mafia: 1, doctor: 1 },
  6: { mafia: 1, doctor: 1 },
  7: { mafia: 2, doctor: 1 },
  8: { mafia: 2, doctor: 1 },
  10: { mafia: 3, doctor: 1 },
};

export function getRoleComposition(playerCount: number): { mafia: number; doctor: number; civilian: number } | null {
  const row = TABLE[playerCount];
  if (!row) return null;
  const civilian = playerCount - row.mafia - row.doctor;
  if (civilian < 0) return null;
  return { mafia: row.mafia, doctor: row.doctor, civilian };
}
