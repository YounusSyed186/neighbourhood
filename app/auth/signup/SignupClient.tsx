"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, Mail, ShieldCheck, UserPlus, UserRound } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

type AuthStatus = "idle" | "loading" | "sent" | "success" | "error";

export function SignupClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState<AuthStatus>("idle");
  const [message, setMessage] = useState("");
  const redirectTo = searchParams.get("redirectTo")?.startsWith("/") ? searchParams.get("redirectTo")! : "/admin/events";

  const callbackUrl = useMemo(() => {
    if (typeof window === "undefined") return "";
    const url = new URL("/auth/callback", window.location.origin);
    url.searchParams.set("next", redirectTo);
    return url.toString();
  }, [redirectTo]);

  async function signUp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    if (password.length < 6) {
      setStatus("error");
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: callbackUrl,
          data: {
            full_name: fullName.trim() || null
          }
        }
      });

      if (error) throw error;

      if (data.session) {
        setStatus("success");
        router.push(redirectTo);
        router.refresh();
        return;
      }

      setStatus("sent");
      setMessage("Account created. Check your inbox to confirm your email before signing in.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Sign up failed.");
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
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Create access</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] text-balance sm:text-5xl md:text-6xl">
            Create your Neighbourhood Voice account.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground text-pretty">
            Sign up with email and password. Admin access is still controlled separately by `public.users.role = admin`.
          </p>
        </div>

        <div className="nv-panel p-5 shadow-lift">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
              <UserPlus className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-black tracking-tight">Create account</h2>
              <p className="text-sm text-muted-foreground">Email and password signup.</p>
            </div>
          </div>

          <form onSubmit={signUp} className="space-y-3">
            <label className="block text-sm font-semibold" htmlFor="fullName">Full name</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <UserRound className="h-4 w-4 text-muted-foreground" />
              <input id="fullName" type="text" value={fullName} onChange={(event) => setFullName(event.target.value)} placeholder="Jane Smith" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>

            <label className="block text-sm font-semibold" htmlFor="email">Email address</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <input id="email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>

            <label className="block text-sm font-semibold" htmlFor="password">Password</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <input id="password" type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>

            <label className="block text-sm font-semibold" htmlFor="confirmPassword">Confirm password</label>
            <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <input id="confirmPassword" type="password" required minLength={6} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repeat password" className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70" />
            </div>

            <button type="submit" disabled={status === "loading"} className="nv-button w-full">
              Create account <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <Link href={`/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`} className="nv-button-secondary mt-3 w-full">
            Already have an account
          </Link>

          {message && (
            <div className={`mt-4 rounded-md border p-3 text-sm ${status === "error" ? "border-nv-red/30 bg-nv-red/10 text-nv-red" : "border-border bg-background text-foreground/75"}`}>
              {message}
            </div>
          )}

          <div className="mt-5 flex items-start gap-3 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-nv-red" />
            <p>Creating an account does not make the user an admin. Add them to `public.users` with `role = admin` to unlock admin routes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
