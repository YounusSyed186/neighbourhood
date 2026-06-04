import { type DiscoveryItem } from "@/components/DiscoveryCategoryPage";
import { EventsExplorer } from "@/components/EventsExplorer";
import { hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { EventCategory, EventRow, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  let events: EventRow[] = [];
  let categories: EventCategory[] = [];
  let suburbs: Suburb[] = [];

  if (hasPublicSupabaseEnv()) {
    const supabase = await createSupabaseServerClient();
    const [{ data: eventRows }, { data: categoryRows }, { data: suburbRows }] = await Promise.all([
      supabase.from("events").select("*").order("start_at", { ascending: true, nullsFirst: false }),
      supabase.from("event_categories").select("*").order("sort_order").order("name"),
      supabase.from("suburbs").select("*").order("name")
    ]);
    events = (eventRows ?? []) as EventRow[];
    categories = (categoryRows ?? []) as EventCategory[];
    suburbs = (suburbRows ?? []) as Suburb[];
  }

  const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]));
  const suburbById = Object.fromEntries(suburbs.map((suburb) => [suburb.id, suburb]));
  const items: DiscoveryItem[] = events.map((event) => ({
    id: event.id,
    slug: event.slug,
    name: event.name,
    description: event.description,
    suburb: event.suburb_id ? suburbById[event.suburb_id]?.name ?? event.suburb : event.suburb,
    venueName: event.venue_name,
    address: event.venue_address,
    startsAt: event.start_at,
    endsAt: event.end_at,
    category: categoryById[event.event_category_id ?? ""]?.name ?? "Event",
    tags: event.tags,
    websiteUrl: event.website_url,
    imageUrl: event.image_url
  }));

  return (
    <EventsExplorer
      items={items}
      categories={categories.map((category) => ({
        id: category.id,
        slug: category.slug,
        name: category.name
      }))}
    />
  );
}
