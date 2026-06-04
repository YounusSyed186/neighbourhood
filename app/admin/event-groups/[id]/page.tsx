import Link from "next/link";
import { ArrowLeft, ListPlus, Save, Trash2 } from "lucide-react";
import { addEventMapping, deleteEventMapping, updateEventMapping } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDateTime } from "@/lib/utils";
import type { EventGroup, EventMapping, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ id: string }>;

export default async function EventGroupMappingPage({ params }: { params: Params }) {
  const { id } = await params;
  const supabase = createSupabaseAdminClient();
  const [{ data: group }, { data: events }, { data: mappings }] = await Promise.all([
    supabase.from("event_groups").select("*").eq("id", id).single(),
    supabase.from("events").select("*").order("start_at", { ascending: true, nullsFirst: false }).order("name"),
    supabase.from("event_mappings").select("*").eq("event_group_id", id).order("sort_order")
  ]);

  const currentGroup = group as EventGroup;
  const allEvents = (events ?? []) as EventRow[];
  const allMappings = (mappings ?? []) as EventMapping[];
  const suburbIds = Array.from(new Set(allEvents.map((event) => event.suburb_id).filter(Boolean) as string[]));
  const { data: suburbs } = suburbIds.length
    ? await supabase.from("suburbs").select("*").in("id", suburbIds)
    : { data: [] };
  const suburbById = Object.fromEntries(((suburbs ?? []) as Suburb[]).map((suburb) => [suburb.id, suburb.name]));
  const eventById = Object.fromEntries(allEvents.map((event) => [event.id, event]));
  const mappedIds = new Set(allMappings.map((mapping) => mapping.event_id));
  const availableEvents = allEvents.filter((event) => !mappedIds.has(event.id));

  return (
    <div className="space-y-6">
      <Link href="/admin/event-groups" className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-nv-red">
        <ArrowLeft className="h-4 w-4" />
        Back to groups
      </Link>

      <section className="border-b border-border bg-gradient-paper pb-6">
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Event mappings</p>
        <h1 className="mt-2 font-display text-4xl leading-none sm:text-5xl">{currentGroup.name}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{currentGroup.description ?? "Map events into this guide and control their display order."}</p>
      </section>

      <form action={addEventMapping} className="nv-panel grid gap-3 p-5 md:grid-cols-[1fr_140px_auto]">
        <input type="hidden" name="event_group_id" value={currentGroup.id} />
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
          <span className="nv-label">Order</span>
          <input className="nv-input" name="sort_order" type="number" defaultValue={allMappings.length + 1} />
        </label>
        <button className="nv-button self-end" type="submit"><ListPlus className="h-4 w-4" />Add</button>
      </form>

      <section className="nv-panel overflow-hidden">
        <div className="grid grid-cols-[100px_1fr_1fr_auto] gap-4 border-b border-border bg-muted/50 px-4 py-3 text-[11px] font-black uppercase tracking-[0.16em] text-muted-foreground">
          <span>Order</span>
          <span>Event</span>
          <span>Date</span>
          <span>Actions</span>
        </div>
        <div className="divide-y divide-border">
          {allMappings.map((mapping) => {
            const event = eventById[mapping.event_id];
            return (
              <article key={mapping.id} className="grid grid-cols-1 gap-4 px-4 py-4 md:grid-cols-[100px_1fr_1fr_auto] md:items-center">
                <form action={updateEventMapping} className="flex gap-2">
                  <input type="hidden" name="id" value={mapping.id} />
                  <input type="hidden" name="event_group_id" value={currentGroup.id} />
                  <input className="nv-input h-10 min-h-10 w-20" name="sort_order" type="number" defaultValue={mapping.sort_order} />
                  <button className="nv-button-secondary h-10 min-h-10 px-3 py-1" type="submit"><Save className="h-3.5 w-3.5" /></button>
                </form>
                <div>
                  <h3 className="font-display text-xl">{event?.name ?? "Missing event"}</h3>
                  <p className="text-sm text-muted-foreground">{event?.suburb_id ? suburbById[event.suburb_id] ?? event.suburb ?? "No suburb" : event?.suburb ?? "No suburb"} {event?.venue_name ? `- ${event.venue_name}` : ""}</p>
                </div>
                <p className="text-sm text-muted-foreground">{formatDateTime(event?.start_at)}</p>
                <form action={deleteEventMapping}>
                  <input type="hidden" name="id" value={mapping.id} />
                  <input type="hidden" name="event_group_id" value={currentGroup.id} />
                  <button className="nv-button-secondary min-h-9 px-3 py-1 text-xs text-nv-red" type="submit"><Trash2 className="h-3.5 w-3.5" />Remove</button>
                </form>
              </article>
            );
          })}
          {allMappings.length === 0 && <p className="p-8 text-center text-muted-foreground">No events mapped yet.</p>}
        </div>
      </section>
    </div>
  );
}
