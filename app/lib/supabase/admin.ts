import { createClient } from "@supabase/supabase-js";
import { getPublicSupabaseEnv, getServiceRoleKey } from "@/lib/env";
import type { Database } from "./types";

export function createSupabaseAdminClient() {
  const { url } = getPublicSupabaseEnv();
  return createClient<Database>(url, getServiceRoleKey(), {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }) as any;
}
