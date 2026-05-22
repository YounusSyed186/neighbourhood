import { createClient } from "@supabase/supabase-js";
import { getPublicSupabaseEnv, getSupabaseServiceRoleKey } from "@/lib/env";
import type { Database } from "./database.types";

export function createSupabaseAdminClient() {
  const { url } = getPublicSupabaseEnv();

  return createClient<Database>(url, getSupabaseServiceRoleKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
