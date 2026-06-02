import Link from "next/link";
import { CalendarDays, FolderKanban, Tags } from "lucide-react";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const cards = [
  {
    href: "/admin/events",
    label: "Events",
    description: "Create, edit, tag, publish, and archive local events.",
    icon: CalendarDays
  },
  {
    href: "/admin/event-categories",
    label: "event_catagories",
    description: "Manage the primary filters used across the events directory.",
    icon: Tags
  },
  {
    href: "/admin/event-groups",
    label: "Event Group",
    description: "Build guide-style collections and map events into them.",
    icon: FolderKanban
  }
];

export default async function AdminOverviewPage() {
  const supabase = createSupabaseAdminClient();
  const [{ count: eventCount }, { count: categoryCount }, { count: groupCount }] = await Promise.all([
    supabase.from("events").select("id", { count: "exact", head: true }),
    supabase.from("event_categories").select("id", { count: "exact", head: true }),
    supabase.from("event_groups").select("id", { count: "exact", head: true })
  ]);

  const stats = [
    { label: "Events", value: eventCount ?? 0 },
    { label: "event_catagories", value: categoryCount ?? 0 },
    { label: "Event Group", value: groupCount ?? 0 }
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-lg border border-border bg-card shadow-soft">
        <div className="border-b border-border bg-gradient-paper px-5 py-6 sm:px-6">
          <p className="text-[11px] font-black uppercase tracking-[0.22em] text-nv-red">Control room</p>
          <h1 className="mt-2 font-display text-4xl leading-none sm:text-5xl">Admin panel</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Manage the clean events system from one focused workspace.
          </p>
        </div>
        <div className="grid divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.label} className="p-5">
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-muted-foreground">{stat.label}</p>
              <p className="mt-2 font-display text-4xl leading-none">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} className="nv-card group p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-nv-red/10 text-nv-red transition-colors group-hover:bg-nv-red group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-display text-2xl">{card.label}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{card.description}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
