/** Count votes where value (target id) equals `targetId`. */
export function votesForTarget(targetId: string, votes: Record<string, string>): number {
  return Object.values(votes).filter((t) => t === targetId).length;
}

export function voteProgressLabel(votes: Record<string, string>, aliveCount: number): string {
  const n = Object.keys(votes).length;
  return `${n} of ${aliveCount} have voted`;
}
