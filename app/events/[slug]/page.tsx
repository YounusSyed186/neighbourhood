import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, MapPin, Tags } from "lucide-react";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { formatDateTime } from "@/lib/utils";
import type { EventCategory, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function EventDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const supabase = await createSupabaseServerClient();
  const { data: event } = await supabase.from("events").select("*").eq("slug", slug).single();
  if (!event) notFound();
  const currentEvent = event as EventRow;
  const { data: category } = currentEvent.event_category_id
    ? await supabase.from("event_categories").select("*").eq("id", currentEvent.event_category_id).maybeSingle()
    : { data: null };
  const { data: suburb } = currentEvent.suburb_id
    ? await supabase.from("suburbs").select("*").eq("id", currentEvent.suburb_id).maybeSingle()
    : { data: null };
  const suburbName = (suburb as Suburb | null)?.name ?? currentEvent.suburb ?? "Sydney";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="bg-nv-ink text-nv-paper">
        <div className="container mx-auto grid gap-10 py-14 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <Link href="/events" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-nv-paper/60 hover:text-nv-red-bright">
              <ArrowLeft className="h-4 w-4" />
              Back to events
            </Link>
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.22em] text-nv-red-bright">{(category as EventCategory | null)?.name ?? "Event"}</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] text-balance sm:text-6xl">{currentEvent.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-nv-paper/70">{currentEvent.description}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-nv-paper/5 shadow-lift">
            {currentEvent.image_url ? <Image src={currentEvent.image_url} alt={currentEvent.name} fill className="object-cover" /> : <div className="h-full w-full bg-nv-red/20" />}
          </div>
        </div>
      </section>

      <section className="container mx-auto grid gap-6 py-10 lg:grid-cols-[1fr_340px]">
        <article className="nv-panel p-6">
          <h2 className="font-display text-3xl">Event details</h2>
          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <p className="flex gap-3"><CalendarDays className="h-5 w-5 text-nv-red" /><span>{formatDateTime(currentEvent.start_at)}{currentEvent.end_at ? ` to ${formatDateTime(currentEvent.end_at)}` : ""}</span></p>
            <p className="flex gap-3"><MapPin className="h-5 w-5 text-nv-red" /><span>{currentEvent.venue_name ?? "Venue TBA"}<br />{currentEvent.venue_address ?? suburbName}</span></p>
            {currentEvent.tags.length > 0 && <p className="flex gap-3"><Tags className="h-5 w-5 text-nv-red" /><span>{currentEvent.tags.join(", ")}</span></p>}
            {currentEvent.source && <p><span className="nv-label">Source</span><br />{currentEvent.source}</p>}
          </div>
          {currentEvent.website_url && (
            <Link href={currentEvent.website_url} target="_blank" className="nv-button mt-8">
              Visit event site <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </article>
        <aside className="nv-panel p-6">
          <p className="nv-label">Created by</p>
          <p className="mt-1 font-bold">{currentEvent.entered_by ?? "NVAdmin"}</p>
          <p className="nv-label mt-6">Suburb</p>
          <p className="mt-1 font-bold">{suburbName}</p>
        </aside>
      </section>
      <Footer />
    </main>
  );
}
