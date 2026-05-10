import type { Role, ServerPlayer } from "../types/game.types";

export interface RoleAssignmentInput {
  players: ServerPlayer[];
  mafiaCount: number;
  doctorCount: number;
}

export function assignRoles(input: RoleAssignmentInput): Map<string, Role> {
  const { players, mafiaCount, doctorCount } = input;
  const ids = players.map((p) => p.id);
  const shuffled = [...ids].sort(() => Math.random() - 0.5);
  const assignment = new Map<string, Role>();

  shuffled.forEach((id, i) => {
    if (i < mafiaCount) assignment.set(id, "mafia");
    else if (i < mafiaCount + doctorCount) assignment.set(id, "doctor");
    else assignment.set(id, "civilian");
  });

  return assignment;
}
