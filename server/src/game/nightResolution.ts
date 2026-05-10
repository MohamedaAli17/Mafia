export interface NightResolutionInput {
  mafiaTargetId: string | null;
  doctorSaveId: string | null;
}

export interface NightResolutionResult {
  eliminatedId: string | null;
  /** True when Mafia picked someone who was saved by the Doctor. */
  wasProtected: boolean;
}

export function resolveNight(input: NightResolutionInput): NightResolutionResult {
  const { mafiaTargetId, doctorSaveId } = input;
  if (!mafiaTargetId) {
    return { eliminatedId: null, wasProtected: false };
  }
  if (doctorSaveId && doctorSaveId === mafiaTargetId) {
    return { eliminatedId: null, wasProtected: true };
  }
  return { eliminatedId: mafiaTargetId, wasProtected: false };
}
