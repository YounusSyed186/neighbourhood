import type { Metadata } from "next";
import Link from "next/link";
import { LockKeyhole, LogOut } from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";

export const metadata: Metadata = {
  title: "Unauthorized",
  description: "This account does not have permission to access the requested workflow.",
};

export default function UnauthorizedPage() {
  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <Header />
      <section className="container mx-auto flex min-h-[70vh] items-center py-16 sm:py-20">
        <div className="max-w-2xl">
          <span className="flex h-12 w-12 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
            <LockKeyhole className="h-6 w-6" />
          </span>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
            Authorization required
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            This account is signed in, but it is not an admin.
          </h1>
          <p className="mt-5 text-muted-foreground">
            Ask an existing admin to set your `public.users.role` to `admin`, or add your email to `ADMIN_EMAILS` for bootstrap access.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/blogs"
              className="inline-flex h-11 items-center rounded-md bg-nv-red px-4 text-sm font-bold text-nv-paper shadow-soft"
            >
              Read the journal
            </Link>
            <Link
              href="/logout"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-bold text-foreground shadow-soft transition-colors hover:border-nv-red/40 hover:text-nv-red"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
