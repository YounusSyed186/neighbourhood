"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type AuthStatus = "idle" | "loading" | "sent" | "success" | "error";

export function LoginClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<AuthStatus>("idle");
  const [message, setMessage] = useState("");
  const redirectTo = searchParams.get("redirectTo")?.startsWith("/") ? searchParams.get("redirectTo")! : "/admin/events";

  useEffect(() => {
    if (searchParams.get("error") === "supabase-not-configured") {
      setStatus("error");
      setMessage("Supabase is not configured yet. Fill `.env.local` and restart the dev server.");
    }
  }, [searchParams]);

  const callbackUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const url = new URL("/auth/callback", window.location.origin);
    url.searchParams.set("next", redirectTo);
    return url.toString();
  }, [redirectTo]);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      setStatus("success");
      router.push(redirectTo);
      router.refresh();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Sign in failed.");
    }
  }

  async function magicLink() {
    if (!email) {
      setStatus("error");
      setMessage("Enter your email address first.");
      return;
    }
    setStatus("loading");
    setMessage("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: callbackUrl }
      });
      if (error) throw error;
      setStatus("sent");
      setMessage("Check your inbox for the admin sign-in link.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Magic link failed.");
    }
  }

  return (
    <section className="border-b border-border bg-gradient-paper">
      <div className="container mx-auto grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
        <div>
          <Link href="/events" className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-black uppercase tracking-[0.16em] text-muted-foreground shadow-soft transition-colors hover:border-nv-red/30 hover:text-nv-red">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to events
          </Link>
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Protected access</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] text-balance sm:text-5xl md:text-6xl">
            Sign in to manage the events desk.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground text-pretty">
            Admin access uses Supabase Auth plus the server-side `ADMIN_EMAILS` allowlist.
          </p>
        </div>

        <div className="nv-panel p-5 shadow-lift">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-black tracking-tight">Admin sign in</h2>
              <p className="text-sm text-muted-foreground">Email password or magic link.</p>
            </div>
          </div>

          <form onSubmit={signIn} className="space-y-3">
            <label className="block text-sm font-semibold" htmlFor="email">Email address</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>
            <label className="block text-sm font-semibold" htmlFor="password">Password</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <input id="password" type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>
            <button type="submit" disabled={status === "loading"} className="nv-button w-full">
              Sign in with email <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <button type="button" onClick={magicLink} disabled={status === "loading"} className="nv-button-secondary mt-3 w-full">
            <Mail className="h-4 w-4" />
            Send magic link
          </button>

          <Link href={`/auth/signup?redirectTo=${encodeURIComponent(redirectTo)}`} className="nv-button-secondary mt-3 w-full">
            Create account
          </Link>

          {message && (
            <div className={`mt-4 rounded-md border p-3 text-sm ${status === "error" ? "border-nv-red/30 bg-nv-red/10 text-nv-red" : "border-border bg-background text-foreground/75"}`}>
              {message}
            </div>
          )}

          <div className="mt-5 flex items-start gap-3 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-nv-red" />
            <p>Only emails listed in `ADMIN_EMAILS` can open the admin area after sign-in.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
