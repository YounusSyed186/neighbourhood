import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { EventGroup, EventMapping, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function EventGroupDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: group } = await supabase.from("event_groups").select("*").eq("slug", slug).single();
  if (!group) notFound();

  const currentGroup = group as EventGroup;
  const { data: mappings } = await supabase.from("event_mappings").select("*").eq("event_group_id", currentGroup.id).order("sort_order");
  const allMappings = (mappings ?? []) as EventMapping[];
  const eventIds = allMappings.map((mapping) => mapping.event_id);
  const { data: events } = eventIds.length
    ? await supabase.from("events").select("*").in("id", eventIds)
    : { data: [] };
  const suburbIds = Array.from(new Set(((events ?? []) as EventRow[]).map((event) => event.suburb_id).filter(Boolean) as string[]));
  const { data: suburbs } = suburbIds.length
    ? await supabase.from("suburbs").select("*").in("id", suburbIds)
    : { data: [] };
  const suburbById = Object.fromEntries(((suburbs ?? []) as Suburb[]).map((suburb) => [suburb.id, suburb.name]));
  const eventById = Object.fromEntries(((events ?? []) as EventRow[]).map((event) => [event.id, event]));
  const orderedEvents = allMappings.map((mapping) => eventById[mapping.event_id]).filter(Boolean);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="bg-nv-ink text-nv-paper">
        <div className="container mx-auto py-16 sm:py-24">
          <Link href="/event-groups" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-nv-paper/60 hover:text-nv-red-bright">
            <ArrowLeft className="h-4 w-4" />
            Back to guides
          </Link>
          <p className="mt-8 text-[11px] font-black uppercase tracking-[0.22em] text-nv-red-bright">Event guide</p>
          <h1 className="mt-3 max-w-4xl font-display text-5xl leading-[0.95] text-balance sm:text-6xl">{currentGroup.name}</h1>
          <p className="mt-5 max-w-2xl text-lg text-nv-paper/70">{currentGroup.description}</p>
        </div>
      </section>
      <section className="container mx-auto py-10">
        <div className="mb-8 flex items-baseline gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="font-script text-2xl text-nv-red">{orderedEvents.length} events</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="divide-y divide-border border-y border-border">
          {orderedEvents.map((event) => (
            <Link key={event.id} href={`/events/${event.slug}`} className="group grid gap-5 py-7 md:grid-cols-[160px_1fr_auto] md:items-start">
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-nv-red">{event.suburb_id ? suburbById[event.suburb_id] ?? event.suburb ?? "Sydney" : event.suburb ?? "Sydney"}</p>
                <p className="mt-2 text-xs text-muted-foreground">{formatDateTime(event.start_at)}</p>
              </div>
              <div>
                <h2 className="font-display text-2xl leading-tight transition-colors group-hover:text-nv-red sm:text-3xl">{event.name}</h2>
                <p className="mt-2 max-w-3xl text-sm text-muted-foreground">{event.description}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" />{formatDateTime(event.start_at)}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{event.venue_name ?? (event.suburb_id ? suburbById[event.suburb_id] : event.suburb) ?? "Venue TBA"}</span>
                </div>
              </div>
              <span className="hidden h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-nv-ink group-hover:bg-nv-ink group-hover:text-nv-paper md:flex">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
          {orderedEvents.length === 0 && <p className="py-16 text-center text-muted-foreground">No published events mapped to this guide yet.</p>}
        </div>
      </section>
      <Footer />
    </main>
  );
}
