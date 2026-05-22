import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Settings } from "lucide-react";
import AdminPage from "@/screens/AdminPage";
import { Footer } from "@/components/nv/Footer";
import { Header } from "@/components/nv/Header";
import { hasPublicSupabaseEnv } from "@/lib/env";
import { getAdminDashboardData, getAdminViewer } from "@/lib/admin/dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Neighbourhood Voice operations dashboard for approvals, imports, content and intelligence workflows.",
};

export const dynamic = "force-dynamic";

function AdminSetupRequired() {
  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <Header />
      <section className="container mx-auto flex min-h-[70vh] items-center py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-center">
          <div>
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
              <Settings className="h-6 w-6" />
            </span>
            <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
              Backend setup needed
            </p>
            <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
              Connect Supabase before using admin workflows.
            </h1>
            <p className="mt-5 max-w-2xl text-muted-foreground">
              The admin page is protected by Supabase Auth and role authorization. Copy `.env.example` to `.env.local`, fill the Supabase public keys, then restart the dev server.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-3">
              <Lock className="h-5 w-5 text-nv-red" />
              <p className="font-bold">Required env</p>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>`NEXT_PUBLIC_SUPABASE_URL`</p>
              <p>`NEXT_PUBLIC_SUPABASE_ANON_KEY`</p>
              <p>`ADMIN_EMAILS` or `public.users.role = admin`</p>
            </div>
            <Link
              href="/login"
              className="mt-5 inline-flex h-10 items-center rounded-md bg-nv-red px-4 text-sm font-bold text-nv-paper"
            >
              Go to sign in
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

export default async function AdminRoute() {
  if (!hasPublicSupabaseEnv()) {
    return <AdminSetupRequired />;
  }

  const viewer = await getAdminViewer();
  const data = await getAdminDashboardData();

  return <AdminPage viewer={viewer} data={data} />;
}
