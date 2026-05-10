import type { Role } from "@/types/game.types";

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

export function getRoleCount(playerCount: number, mafiaCount: number, doctorEnabled: boolean): Record<Role, number> {
  const comp = getRoleComposition(playerCount);
  if (comp) {
    return {
      mafia: comp.mafia,
      doctor: comp.doctor,
      civilian: comp.civilian,
    };
  }
  const doctor = doctorEnabled && playerCount > mafiaCount ? 1 : 0;
  return {
    mafia: mafiaCount,
    doctor,
    civilian: Math.max(0, playerCount - mafiaCount - doctor),
  };
}

export function assignRolesStub(playerIds: string[], mafiaCount: number, doctorEnabled: boolean): Map<string, Role> {
  const shuffled = [...playerIds].sort(() => Math.random() - 0.5);
  const map = new Map<string, Role>();
  shuffled.forEach((id, i) => {
    if (i < mafiaCount) map.set(id, "mafia");
    else if (doctorEnabled && i === mafiaCount) map.set(id, "doctor");
    else map.set(id, "civilian");
  });
  return map;
}
