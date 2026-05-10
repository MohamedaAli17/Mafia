import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;

function serviceKey(): string | undefined {
  return process.env.SUPABASE_SERVICE_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
}

export function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const key = serviceKey();
  if (!url || !key) return null;
  if (!client) {
    client = createClient(url, key);
  }
  return client;
}
