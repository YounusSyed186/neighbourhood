import Link from "next/link";
import { ArrowLeft, Building2, Plus, Trash2 } from "lucide-react";
import { addBusinessEventMapping, deleteBusinessEventMapping, updateBusinessEventMapping } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDateTime } from "@/lib/utils";
import type { Business, BusinessEventMapping, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function AdminBusinessEventMappingsPage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = createSupabaseAdminClient();
  const [{ data: business }, { data: events }, { data: mappings }] = await Promise.all([
    supabase.from("businesses").select("*").eq("id", id).single(),
    supabase.from("events").select("*").order("start_at", { ascending: true, nullsFirst: false }).order("name"),
    supabase.from("business_event_mappings").select("*").eq("business_id", id).order("sort_order")
  ]);

  const currentBusiness = business as Business | null;
  const allEvents = (events ?? []) as EventRow[];
  const allMappings = (mappings ?? []) as BusinessEventMapping[];
  const suburbIds = Array.from(new Set(allEvents.map((event) => event.suburb_id).filter(Boolean) as string[]));
  const { data: suburbs } = suburbIds.length
    ? await supabase.from("suburbs").select("*").in("id", suburbIds)
    : { data: [] };
  const suburbById = Object.fromEntries(((suburbs ?? []) as Suburb[]).map((suburb) => [suburb.id, suburb.name]));
  const eventById = Object.fromEntries(allEvents.map((event) => [event.id, event]));
  const mappedIds = new Set(allMappings.map((mapping) => mapping.event_id));
  const availableEvents = allEvents.filter((event) => !mappedIds.has(event.id));

  if (!currentBusiness) {
    return (
      <div className="space-y-4">
        <Link href="/admin/businesses" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-nv-red">
          <ArrowLeft className="h-4 w-4" /> Back to businesses
        </Link>
        <p className="rounded-lg border border-border bg-card p-8 text-muted-foreground">Business not found.</p>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      <Link href="/admin/businesses" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-nv-red">
        <ArrowLeft className="h-4 w-4" /> Back to businesses
      </Link>

      <section className="-mx-4 border-b border-border bg-card px-4 py-6 sm:-mx-6 sm:px-10 lg:-mx-8 lg:px-10">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Business event mappings</p>
        <h1 className="mt-2 font-display text-3xl leading-none">{currentBusiness.business_name}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">Connect this business to events and control its display order within event contexts.</p>
      </section>

      <form action={addBusinessEventMapping} className="nv-panel grid gap-3 p-5 md:grid-cols-[1fr_140px_auto]">
        <input type="hidden" name="business_id" value={currentBusiness.id} />
        <label className="grid gap-1.5">
          <span className="nv-label">Add event</span>
          <select className="nv-input" name="event_id" required>
            <option value="">Choose an event</option>
            {availableEvents.map((event) => (
              <option key={event.id} value={event.id}>{event.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="nv-label">Sort order</span>
          <input className="nv-input" name="sort_order" type="number" defaultValue={999} />
        </label>
        <button className="nv-button self-end" type="submit">
          <Plus className="h-4 w-4" /> Add
        </button>
      </form>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[120px_minmax(260px,1fr)_180px_130px_90px] gap-4 border-b border-border px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Order</span>
          <span>Event</span>
          <span>Date</span>
          <span>Status</span>
          <span className="text-right">Remove</span>
        </div>
        <div className="divide-y divide-border">
          {allMappings.map((mapping) => {
            const event = eventById[mapping.event_id];
            return (
              <article key={mapping.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[120px_minmax(260px,1fr)_180px_130px_90px] lg:items-center">
                <form action={updateBusinessEventMapping} className="flex gap-2">
                  <input type="hidden" name="id" value={mapping.id} />
                  <input type="hidden" name="business_id" value={currentBusiness.id} />
                  <input className="nv-input h-10 w-20" name="sort_order" type="number" defaultValue={mapping.sort_order} />
                  <button className="sr-only" type="submit">Save order</button>
                </form>
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-medium leading-tight">{event?.name ?? "Missing event"}</h3>
                  <p className="mt-1 truncate text-sm text-muted-foreground">{event?.suburb_id ? suburbById[event.suburb_id] ?? event.suburb ?? "No suburb" : event?.suburb ?? "No suburb"} {event?.venue_name ? `· ${event.venue_name}` : ""}</p>
                </div>
                <p className="text-sm text-muted-foreground">{formatDateTime(event?.start_at)}</p>
                <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">{event?.status ?? "unknown"}</span>
                <form action={deleteBusinessEventMapping} className="flex justify-start lg:justify-end">
                  <input type="hidden" name="id" value={mapping.id} />
                  <input type="hidden" name="business_id" value={currentBusiness.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Remove ${event?.name ?? "event"}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </article>
            );
          })}
          {allMappings.length === 0 && (
            <div className="p-10 text-center text-muted-foreground">
              <Building2 className="mx-auto h-8 w-8 text-nv-red" />
              <p className="mt-3">This business is not mapped to any events yet.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
