import Link from "next/link";
import { CalendarDays, Edit, ExternalLink, Plus, Search, Trash2 } from "lucide-react";
import { deleteEvent } from "@/admin/actions";
import { EventForm } from "@/components/EventForm";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDateTime } from "@/lib/utils";
import type { EventCategory, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ create?: string; edit?: string; status?: string; category?: string; suburb?: string; q?: string }>;

export default async function AdminEventsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();

  const [{ data: categories }, { data: events }, { data: suburbs }] = await Promise.all([
    supabase.from("event_categories").select("*").order("sort_order").order("name"),
    supabase.from("events").select("*").order("start_at", { ascending: true, nullsFirst: false }).order("created_at", { ascending: false }),
    supabase.from("suburbs").select("*").order("name")
  ]);

  const allCategories = (categories ?? []) as EventCategory[];
  const allEvents = (events ?? []) as EventRow[];
  const allSuburbs = (suburbs ?? []) as Suburb[];
  const editing = params.edit ? allEvents.find((event) => event.id === params.edit) : null;
  const showModal = params.create === "1" || Boolean(editing);
  const query = params.q?.trim().toLowerCase() ?? "";
  const categoryById = Object.fromEntries(allCategories.map((category) => [category.id, category.name]));
  const suburbById = Object.fromEntries(allSuburbs.map((suburb) => [suburb.id, suburb.name]));
  const filtered = allEvents.filter((event) => {
    if (query) {
      const haystack = [event.name, event.suburb_id ? suburbById[event.suburb_id] : null, event.venue_name, event.description, event.tags.join(" ")]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    if (params.status && event.status !== params.status) return false;
    if (params.category && event.event_category_id !== params.category) return false;
    if (params.suburb && event.suburb_id !== params.suburb) return false;
    return true;
  });

  return (
    <div className="space-y-7">
      <section className="-mx-4 border-b border-border bg-card px-4 py-6 sm:-mx-6 sm:px-10 lg:-mx-8 lg:px-10">
        <h1 className="font-display text-3xl leading-none text-foreground">Event Management</h1>
        <p className="mt-2 text-base text-muted-foreground">Manage your events and users</p>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="grid min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(240px,420px)_176px_200px_180px]">
          <label className="relative min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input name="q" className="nv-input h-12 pl-12" defaultValue={params.q ?? ""} placeholder="Search events..." />
          </label>
          <select name="status" className="nv-input h-12" defaultValue={params.status ?? ""} aria-label="Status filter">
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          <select name="category" className="nv-input h-12" defaultValue={params.category ?? ""} aria-label="Event type filter">
            <option value="">All types</option>
            {allCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <select name="suburb" className="nv-input h-12" defaultValue={params.suburb ?? ""} aria-label="Suburb filter">
            <option value="">All suburbs</option>
            {allSuburbs.map((suburb) => <option key={suburb.id} value={suburb.id}>{suburb.name}</option>)}
          </select>
          <button className="sr-only" type="submit">Apply filters</button>
        </form>
        <Link className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-nv-red px-6 text-sm font-black text-white shadow-soft transition-colors hover:bg-nv-red-deep" href="/admin/events?create=1">
          <Plus className="h-4 w-4" />
          Create Event
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[minmax(240px,1fr)_110px_110px_110px_60px_90px_160px] gap-3 border-b border-border bg-card px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Event</span>
          <span>Event type</span>
          <span>Event Date</span>
          <span>Created On</span>
          <span>Price</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((event) => (
            <article key={event.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(240px,1fr)_110px_110px_110px_60px_90px_160px] lg:items-center lg:gap-3">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-nv-red/10">
                  {event.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={event.image_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <CalendarDays className="h-5 w-5 text-nv-red" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-medium leading-tight text-foreground">{event.name}</h3>
                  <p className="mt-1 truncate text-sm text-muted-foreground">{event.suburb_id ? suburbById[event.suburb_id] ?? "Unknown suburb" : "No suburb"}</p>
                </div>
              </div>
              <p className="text-sm font-medium">{event.event_category_id ? categoryById[event.event_category_id] ?? "Unknown" : "Events"}</p>
              <p className="text-sm text-muted-foreground">{formatDateTime(event.start_at)}</p>
              <p className="text-sm text-muted-foreground">{formatDateTime(event.created_at)}</p>
              <p className="text-sm font-medium text-foreground">-</p>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                event.status === "published"
                  ? "bg-emerald-100 text-emerald-700"
                  : event.status === "archived"
                    ? "bg-muted text-muted-foreground"
                    : "bg-amber-100 text-amber-700"
              }`}>
                {event.status}
              </span>
              <div className="flex items-center gap-2 lg:justify-end">
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold text-foreground transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/events?edit=${event.id}`}>
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Link>
                <Link className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" href={`/events/${event.slug}`} aria-label={`View ${event.name}`}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <form action={deleteEvent}>
                  <input type="hidden" name="id" value={event.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Delete ${event.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="p-8 text-center text-muted-foreground">No events match these filters.</p>}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/45 px-3 py-6 backdrop-blur-sm sm:px-6">
          <div className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card shadow-lift">
            <EventForm event={editing} categories={allCategories} suburbs={allSuburbs} variant="modal" />
          </div>
        </div>
      )}
    </div>
  );
}
