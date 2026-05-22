"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";

function isUnsetOrPlaceholder(value: string | undefined): value is undefined {
  if (!value) return true;

  return value.includes("YOUR_PROJECT_REF") || value.startsWith("your-");
}

export function hasSupabaseBrowserEnv() {
  return (
    !isUnsetOrPlaceholder(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    !isUnsetOrPlaceholder(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
}

function getPublicClientEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (isUnsetOrPlaceholder(url) || isUnsetOrPlaceholder(anonKey)) {
    throw new Error(
      "Missing Supabase public env. Copy .env.example to .env.local and set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    );
  }

  return { url, anonKey };
}

export function createSupabaseBrowserClient() {
  const { url, anonKey } = getPublicClientEnv();

  return createBrowserClient<Database>(url, anonKey);
}
