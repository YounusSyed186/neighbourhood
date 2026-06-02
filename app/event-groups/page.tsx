import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { EventGroup } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function EventGroupsPage() {
  let groups: EventGroup[] = [];
  if (hasPublicSupabaseEnv()) {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.from("event_groups").select("*").order("starts_at", { ascending: true, nullsFirst: false });
    groups = (data ?? []) as EventGroup[];
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="border-b border-border bg-gradient-paper">
        <div className="container mx-auto py-16 sm:py-24">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Guides</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[0.95] text-balance sm:text-6xl md:text-7xl">
            Curated event collections.
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">Programs, monthly picks and local guides powered by event mappings.</p>
        </div>
      </section>
      <section className="container mx-auto py-10">
        {groups.length === 0 ? (
          <div className="nv-panel p-10 text-center">
            <h2 className="font-display text-3xl">No published guides yet</h2>
            <Link href="/admin/event-groups" className="nv-button mt-6">Open admin</Link>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <Link key={group.id} href={`/event-groups/${group.slug}`} className="nv-card group overflow-hidden">
                <div className="relative h-44 bg-muted">
                  {group.cover_image_url ? <Image src={group.cover_image_url} alt={group.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="h-full bg-gradient-to-br from-nv-red/15 via-nv-red/5 to-transparent" />}
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-black uppercase tracking-[0.18em] text-nv-red">Guide</span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-nv-red" />
                  </div>
                  <h2 className="mt-3 font-display text-2xl">{group.name}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{group.description}</p>
                  <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays className="h-4 w-4 text-nv-red" />{formatDateTime(group.starts_at)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
}
