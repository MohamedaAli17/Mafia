export async function createDailyRoom(_roomCode: string): Promise<{ url: string } | null> {
  const key = process.env.DAILY_API_KEY;
  if (!key) return null;
  return { url: "" };
}

export async function createDailyToken(_roomName: string, _userName: string): Promise<string | null> {
  const key = process.env.DAILY_API_KEY;
  if (!key) return null;
  return null;
}
