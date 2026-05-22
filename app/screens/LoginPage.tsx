"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, KeyRound, Lock, Mail, ShieldCheck, UserPlus } from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { createSupabaseBrowserClient, hasSupabaseBrowserEnv } from "@/lib/supabase/browser";

type AuthMode = "signin" | "signup";
type AuthStatus = "idle" | "loading" | "sent" | "success" | "error";

const LoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMode, setAuthMode] = useState<AuthMode>("signin");
  const [status, setStatus] = useState<AuthStatus>("idle");
  const [message, setMessage] = useState("");
  const [redirectTo, setRedirectTo] = useState("/");
  const isConfigured = hasSupabaseBrowserEnv();
  const isAdminFlow = redirectTo.startsWith("/admin");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = params.get("redirectTo");
    const error = params.get("error");

    if (next?.startsWith("/")) {
      setRedirectTo(next);
    }

    if (error === "supabase-not-configured") {
      setStatus("error");
      setMessage("Supabase is not configured yet. Fill .env.local from .env.example first.");
    }
  }, []);

  const callbackUrl = useMemo(() => {
    if (typeof window === "undefined") return "";

    const url = new URL("/auth/callback", window.location.origin);
    url.searchParams.set("next", redirectTo);
    return url.toString();
  }, [redirectTo]);

  const assertConfigured = () => {
    if (isConfigured) return true;

    setStatus("error");
    setMessage("Supabase public env is missing. Copy .env.example to .env.local and restart the dev server.");
    return false;
  };

  const completePasswordAuth = () => {
    setStatus("success");
    setMessage("Signed in. Redirecting...");
    router.push(redirectTo);
    router.refresh();
  };

  const signInWithPassword = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!assertConfigured()) return;

    if (password.length < 6) {
      setStatus("error");
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const supabase = createSupabaseBrowserClient();
    const { error } =
      authMode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({
            email,
            password,
            options: {
              emailRedirectTo: callbackUrl,
            },
          });

    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    if (authMode === "signup") {
      setStatus("sent");
      setMessage("Account created. Check your inbox if Supabase email confirmation is enabled.");
      return;
    }

    completePasswordAuth();
  };

  const signInWithOtp = async () => {
    if (!assertConfigured()) return;

    if (!email) {
      setStatus("error");
      setMessage("Enter your email address first.");
      return;
    }

    setStatus("loading");
    setMessage("");

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: callbackUrl,
      },
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    setStatus("sent");
    setMessage("Check your inbox for the sign-in link.");
  };

  const signInWithProvider = async (provider: "google" | "facebook") => {
    if (!assertConfigured()) return;

    setStatus("loading");
    setMessage("");

    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: callbackUrl,
      },
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
    }
  };

  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <Header />

      <section className="border-b border-border bg-gradient-paper">
        <div className="container mx-auto grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div>
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground shadow-soft transition-colors hover:border-nv-red/30 hover:text-nv-red"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to journal
            </Link>
            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
              {isAdminFlow ? "Protected access" : "Neighbourhood account"}
            </p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[0.98] tracking-tight text-balance sm:text-5xl md:text-6xl">
              {isAdminFlow ? "Sign in to manage the platform." : "Sign in to your local account."}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground text-pretty">
              {isAdminFlow
                ? "Admin workflows require a Supabase session and an admin-authorized profile."
                : "Save preferences, manage newsletter access and keep your local discovery experience ready as the platform grows."}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-5 shadow-lift">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
                <Lock className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-black tracking-tight">
                  {isAdminFlow ? "Admin sign in" : "Sign in"}
                </h2>
                <p className="text-sm text-muted-foreground">Email, magic link or OAuth.</p>
              </div>
            </div>

            {!isConfigured && (
              <div className="mb-4 rounded-md border border-nv-red/30 bg-nv-red/10 p-3 text-sm text-nv-red">
                Supabase is not configured yet. Fill `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local`.
              </div>
            )}

            <div className="mb-4 grid grid-cols-2 gap-2 rounded-md bg-muted p-1">
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signin");
                  setMessage("");
                  setStatus("idle");
                }}
                className={`h-9 rounded-sm text-sm font-bold transition-colors ${
                  authMode === "signin"
                    ? "bg-card text-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setMessage("");
                  setStatus("idle");
                }}
                className={`h-9 rounded-sm text-sm font-bold transition-colors ${
                  authMode === "signup"
                    ? "bg-card text-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Create account
              </button>
            </div>

            <form onSubmit={signInWithPassword} className="space-y-3">
              <label className="block text-sm font-semibold" htmlFor="email">
                Email address
              </label>
              <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="admin@example.com"
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
                />
              </div>
              <label className="block text-sm font-semibold" htmlFor="password">
                Password
              </label>
              <div className="flex min-h-11 items-center gap-2 rounded-md border border-border bg-background px-3 focus-within:border-nv-red/50">
                <KeyRound className="h-4 w-4 text-muted-foreground" />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="At least 6 characters"
                  className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-nv-red px-4 text-sm font-bold text-nv-paper shadow-soft transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {authMode === "signin" ? "Sign in with email" : "Create email account"}
                {authMode === "signin" ? <ArrowRight className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
              </button>
            </form>

            <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              More options
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              onClick={signInWithOtp}
              disabled={status === "loading"}
              className="mb-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border bg-background text-sm font-bold transition-colors hover:border-nv-red/40 hover:text-nv-red disabled:opacity-60"
            >
              <Mail className="h-4 w-4" />
              Send magic link instead
            </button>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => signInWithProvider("google")}
                disabled={status === "loading"}
                className="h-10 rounded-md border border-border bg-background text-sm font-bold transition-colors hover:border-nv-red/40 hover:text-nv-red disabled:opacity-60"
              >
                Google
              </button>
              <button
                type="button"
                onClick={() => signInWithProvider("facebook")}
                disabled={status === "loading"}
                className="h-10 rounded-md border border-border bg-background text-sm font-bold transition-colors hover:border-nv-red/40 hover:text-nv-red disabled:opacity-60"
              >
                Facebook
              </button>
            </div>

            {message && (
              <div
                className={`mt-4 rounded-md border p-3 text-sm ${
                  status === "error"
                    ? "border-nv-red/30 bg-nv-red/10 text-nv-red"
                    : "border-border bg-background text-foreground/75"
                }`}
              >
                {message}
              </div>
            )}

            <div className="mt-5 flex items-start gap-3 rounded-md bg-muted/60 p-3 text-sm text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-nv-red" />
              <p>
                {isAdminFlow
                  ? "Admin authorization checks `public.users.role = admin`, with `ADMIN_EMAILS` as a server-side bootstrap allowlist."
                  : "Regular sign-in creates a Supabase session. Admin permissions are only checked when you visit protected admin pages."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default LoginPage;
