export interface DayVoteTally {
  targetId: string;
  count: number;
}

export function tallyDayVotes(votes: Map<string, string>): DayVoteTally[] {
  const counts = new Map<string, number>();
  for (const targetId of votes.values()) {
    counts.set(targetId, (counts.get(targetId) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([targetId, count]) => ({ targetId, count }))
    .sort((a, b) => b.count - a.count);
}

export function pickMajorityElimination(
  tallies: DayVoteTally[],
  totalVoters: number
): string | null {
  if (tallies.length === 0) return null;
  const top = tallies[0]!;
  const majority = Math.floor(totalVoters / 2) + 1;
  if (top.count >= majority) return top.targetId;
  return null;
}
