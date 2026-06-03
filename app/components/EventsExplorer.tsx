"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  LayoutGrid,
  MapPin,
  Table as TableIcon,
  Tags
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TemplateFooter } from "@/components/TemplateHome";
import { cn, formatDateTime } from "@/lib/utils";
import type { DiscoveryItem } from "@/components/DiscoveryCategoryPage";

export type EventsCategoryFilter = {
  id: string;
  slug: string;
  name: string;
};

type ViewMode = "grid" | "table" | "calendar";
type WhenFilter = "all" | "week" | "month" | "weekend";
const DAY_MS = 24 * 60 * 60 * 1000;

function chipClass(active: boolean) {
  return cn(
    "rounded-full border px-3 py-1 text-[10px] font-black transition-colors",
    active
      ? "border-nv-red bg-nv-red text-nv-paper"
      : "border-border bg-card text-foreground hover:border-nv-red/40"
  );
}

function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (view: ViewMode) => void }) {
  const buttonClass = (active: boolean) =>
    cn(
      "inline-flex min-h-7 items-center gap-1.5 px-2.5 text-[10px] font-black uppercase tracking-wider transition-colors",
      active ? "bg-nv-ink text-nv-paper" : "bg-card text-muted-foreground hover:text-foreground"
    );

  return (
    <div className="inline-flex overflow-hidden rounded-md border border-border">
      <button type="button" className={buttonClass(view === "grid")} onClick={() => onChange("grid")} aria-pressed={view === "grid"}>
        <LayoutGrid className="h-3.5 w-3.5" />
        Grid
      </button>
      <button type="button" className={buttonClass(view === "table")} onClick={() => onChange("table")} aria-pressed={view === "table"}>
        <TableIcon className="h-3.5 w-3.5" />
        Table
      </button>
      <button type="button" className={buttonClass(view === "calendar")} onClick={() => onChange("calendar")} aria-pressed={view === "calendar"}>
        <CalendarDays className="h-3.5 w-3.5" />
        Calendar
      </button>
    </div>
  );
}

function EventCard({ item }: { item: DiscoveryItem }) {
  const date = item.startsAt ? new Date(item.startsAt) : null;
  const day = date ? new Intl.DateTimeFormat("en-AU", { weekday: "short" }).format(date).slice(0, 2).toUpperCase() : "TBA";

  return (
    <article className="group flex min-h-[260px] flex-col rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-nv-red/10 px-2 text-[10px] font-black text-nv-red">
          {day}
        </span>
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-black uppercase tracking-[0.18em] text-nv-red">Events</span>
          <span className="text-[9px] font-black uppercase tracking-[0.18em] text-muted-foreground">Class</span>
          {item.tags?.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-nv-red/10 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wider text-nv-red">{tag}</span>
          ))}
        </div>
        <h2 className="mt-2 text-xl font-black leading-tight tracking-tight">{item.name}</h2>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" />
          {item.suburb ?? "Sydney"}
        </p>
        <p className="mt-3 line-clamp-2 min-h-9 text-xs leading-5 text-muted-foreground">{item.description ?? ""}</p>
        <div className="mt-4 rounded-md bg-nv-red/10 px-3 py-2 text-xs">
          <p className="text-[9px] font-black uppercase tracking-[0.14em] text-nv-red">{item.category ?? "Event"}</p>
          <span className="mt-1 inline-flex items-center gap-1.5 font-semibold">
            <CalendarDays className="h-3.5 w-3.5 text-nv-red" />
            {formatDateTime(item.startsAt)}
          </span>
          {item.venueName && <span className="mt-1 block text-muted-foreground">{item.venueName}</span>}
        </div>
        <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3">
          {item.websiteUrl && (
            <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-bold hover:text-nv-red">
              Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          <Link href={`/events/${item.slug}`} className="inline-flex items-center gap-1.5 text-xs font-bold text-nv-red hover:underline">
            Details <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function InlineAdCard() {
  return (
    <article className="relative min-h-[260px] overflow-hidden rounded-lg bg-nv-red p-6 text-white">
      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/80">Sponsored</p>
      <h2 className="mt-3 max-w-xs text-2xl font-black leading-tight">List your property here</h2>
      <p className="mt-2 max-w-xs text-xs font-semibold leading-5 text-white/90">
        Reach engaged local buyers and renters with a featured property spot in the Neighbourhood Voice.
      </p>
      <p aria-hidden className="absolute -bottom-5 -right-2 text-[7rem] font-black leading-none text-white/10">ad.</p>
      <Link href="/#contact" className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-md bg-nv-ink px-3 py-2 text-[10px] font-black uppercase tracking-wider text-white">
        Advertise with us <ArrowUpRight className="h-3 w-3" />
      </Link>
    </article>
  );
}

function BottomAdBanner() {
  return (
    <div className="relative mt-8 overflow-hidden rounded-lg bg-nv-red-bright p-8 text-white">
      <p aria-hidden className="absolute -bottom-8 right-10 text-[9rem] font-black leading-none text-white/10">advertise</p>
      <p className="relative text-[10px] font-black uppercase tracking-[0.18em] text-white/80">For local business</p>
      <div className="relative mt-2 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-4xl font-black leading-none">Get your business<br />in front of locals</h2>
          <p className="mt-2 max-w-xl text-sm text-white/85">List with Neighbourhood Voice - featured cards, magazine spots and weekly highlights.</p>
        </div>
        <Link href="/#contact" className="inline-flex w-fit items-center gap-2 rounded-md bg-nv-ink px-4 py-2 text-[10px] font-black uppercase tracking-wider text-white">
          Advertise with us <ArrowUpRight className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}

function EventsTable({ items }: { items: DiscoveryItem[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] caption-bottom text-left text-sm">
          <thead className="border-b border-border text-sm font-medium text-muted-foreground">
            <tr>
              <th className="h-12 w-[230px] px-4 text-left align-middle font-medium">Title</th>
              <th className="h-12 w-[180px] px-4 text-left align-middle font-medium">Date &amp; time</th>
              <th className="h-12 w-[190px] px-4 text-left align-middle font-medium">Location</th>
              <th className="h-12 w-[90px] px-4 text-right align-middle font-medium">Link</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-muted/35">
                <td className="p-4 align-middle font-semibold">
                  <Link href={`/events/${item.slug}`} className="block max-w-[190px] whitespace-normal leading-snug transition-colors hover:text-nv-red md:max-w-none">
                    {item.name}
                  </Link>
                  <span className="mt-2 inline-flex rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[11px] font-semibold leading-4 text-nv-red">
                    {item.category ?? "Event"}
                  </span>
                </td>
                <td className="whitespace-nowrap p-4 align-middle text-muted-foreground">{formatDateTime(item.startsAt)}</td>
                <td className="p-4 align-middle text-muted-foreground">
                  <span className="block max-w-[170px] truncate">{item.venueName ?? item.address ?? item.suburb ?? "TBA"}</span>
                </td>
                <td className="p-4 text-right align-middle">
                  {item.websiteUrl ? (
                    <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-nv-red hover:underline">
                      Visit <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <Link href={`/events/${item.slug}`} className="inline-flex items-center gap-1 text-sm text-nv-red hover:underline">
                      View <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function startOfWeek(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  const mondayOffset = (copy.getDay() + 6) % 7;
  copy.setDate(copy.getDate() - mondayOffset);
  return copy;
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function formatCalendarTime(value?: string | null) {
  if (!value) return "TBA";
  return new Intl.DateTimeFormat("en-AU", { hour: "numeric", minute: "2-digit" }).format(new Date(value));
}

function hourLabel(hour: number) {
  return hour === 12 ? "12 PM" : hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}

function eventHour(value?: string | null) {
  if (!value) return 6;
  return new Date(value).getHours();
}

function CalendarView({
  items,
  weekStart,
  onWeekStartChange
}: {
  items: DiscoveryItem[];
  weekStart: Date;
  onWeekStartChange: (date: Date) => void;
}) {
  const days = Array.from({ length: 7 }, (_, index) => new Date(weekStart.getTime() + index * DAY_MS));
  const weekEnd = new Date(weekStart.getTime() + 6 * DAY_MS);
  const today = new Date();
  const dateLabel = `${new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short" }).format(weekStart)} - ${new Intl.DateTimeFormat("en-AU", { day: "numeric", month: "short", year: "numeric" }).format(weekEnd)}`;
  const hours = Array.from({ length: 16 }, (_, index) => index + 6);
  const eventsByDay = days.map((day) => ({
    day,
    events: items
      .filter((item) => item.startsAt && sameDay(new Date(item.startsAt), day))
      .sort((a, b) => new Date(a.startsAt ?? 0).getTime() - new Date(b.startsAt ?? 0).getTime())
  }));

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted" onClick={() => onWeekStartChange(new Date(weekStart.getTime() - 7 * DAY_MS))} aria-label="Previous week">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted" onClick={() => onWeekStartChange(new Date(weekStart.getTime() + 7 * DAY_MS))} aria-label="Next week">
            <ChevronRight className="h-4 w-4" />
          </button>
          <button type="button" className="h-10 rounded-md border border-border px-4 text-sm font-medium hover:bg-muted" onClick={() => onWeekStartChange(startOfWeek(new Date()))}>
            Today
          </button>
        </div>
        <p className="text-center text-base font-semibold leading-none sm:text-right">{dateLabel}</p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[600px] md:min-w-[980px]">
          <div className="grid grid-cols-[58px_repeat(7,minmax(72px,1fr))] items-center gap-1 border-b border-border px-2 py-2 md:grid-cols-[64px_repeat(7,minmax(120px,1fr))] md:gap-0 md:px-0 md:py-0">
            <div />
            {days.map((day) => (
              <div key={day.toISOString()} className={cn("rounded-full border border-border bg-card px-2 py-2 text-center md:rounded-none md:border-0 md:border-l md:px-3 md:py-3", sameDay(day, today) && "border-nv-red bg-nv-red text-white md:bg-nv-red/5 md:text-foreground")}>
                <span className="inline text-sm font-medium md:block md:text-xs md:font-normal md:text-muted-foreground">{new Intl.DateTimeFormat("en-AU", { weekday: "short" }).format(day)}</span>
                <span className={cn("ml-1 inline text-sm font-medium md:mx-auto md:mt-1 md:flex md:h-8 md:w-8 md:items-center md:justify-center md:rounded-full md:font-semibold", sameDay(day, today) && "md:bg-nv-red md:text-white")}>
                  {day.getDate()}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-[58px_repeat(7,minmax(72px,1fr))] md:grid-cols-[64px_repeat(7,minmax(120px,1fr))]">
            <div className="border-r border-border">
              {hours.map((hour) => (
                <div key={hour} className="h-16 border-b border-border px-2 py-1 text-right text-xs text-muted-foreground">
                  {hourLabel(hour)}
                </div>
              ))}
            </div>
            {eventsByDay.map(({ day, events }) => {
              const eventsByHour = hours.map((hour) => ({
                hour,
                events: events.filter((item) => {
                  const startsHour = eventHour(item.startsAt);
                  if (startsHour < hours[0]) return hour === hours[0];
                  if (startsHour > hours[hours.length - 1]) return hour === hours[hours.length - 1];
                  return startsHour === hour;
                })
              }));

              return (
                <div key={day.toISOString()} className="relative border-r border-border">
                  {hours.map((hour) => (
                    <div key={hour} className="h-16 border-b border-border" />
                  ))}
                  {eventsByHour.map(({ hour, events: hourEvents }, hourIndex) => (
                    <div key={hour} className="absolute inset-x-1 space-y-1" style={{ top: hourIndex * 64 + 4 }}>
                      {hourEvents.map((item) => (
                        <Link key={item.id} href={`/events/${item.slug}`} className="block rounded-md bg-nv-red/10 px-2 py-1 text-xs font-medium leading-tight text-foreground transition-colors hover:bg-nv-red hover:text-white">
                          <span className="block truncate">{item.name}</span>
                          <span className="block truncate text-[10px] opacity-70">{formatCalendarTime(item.startsAt)}</span>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EventsExplorer({
  items,
  categories
}: {
  items: DiscoveryItem[];
  categories: EventsCategoryFilter[];
}) {
  const [category, setCategory] = useState<string | null>(null);
  const [suburb, setSuburb] = useState<string | null>(null);
  const [kidsOnly, setKidsOnly] = useState(false);
  const [when, setWhen] = useState<WhenFilter>("all");
  const [view, setView] = useState<ViewMode>("grid");
  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date()));

  const suburbs = useMemo(() => Array.from(new Set(items.map((item) => item.suburb).filter(Boolean) as string[])).sort(), [items]);
  const filtered = useMemo(() => {
    const now = new Date();
    const weekEnd = new Date(now);
    weekEnd.setDate(now.getDate() + 7);
    return items.filter((item) => {
      if (category && item.category !== category) return false;
      if (suburb && item.suburb !== suburb) return false;
      if (when !== "all") {
        if (!item.startsAt) return false;
        const starts = new Date(item.startsAt);
        if (when === "week" && (starts < now || starts > weekEnd)) return false;
        if (when === "month" && (starts.getMonth() !== now.getMonth() || starts.getFullYear() !== now.getFullYear())) return false;
        if (when === "weekend" && starts.getDay() !== 0 && starts.getDay() !== 6) return false;
      }
      if (kidsOnly) {
        const text = [...(item.tags ?? []), item.category ?? "", item.name, item.description ?? ""].join(" ").toLowerCase();
        if (!/(kid|kids|family|toddler|teen)/.test(text)) return false;
      }
      return true;
    });
  }, [category, items, kidsOnly, suburb, when]);

  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <SiteHeader />
      <section className="border-b border-border bg-nv-paper pt-14">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-nv-red">NV Discovery</p>
              <h1 className="mt-3 font-display text-5xl leading-none tracking-tight md:text-6xl">Events</h1>
              <p className="mt-1 font-script text-3xl text-nv-red">What's on</p>
              <p className="mt-4 max-w-xl text-sm text-muted-foreground">Family, kids and citywide highlights - all on one calendar.</p>
              <p className="mt-4 text-xs text-muted-foreground">{filtered.length} listings</p>
            </div>
            <div className="rounded-lg bg-[#5b0909] p-5 text-white shadow-soft">
              <p className="text-right text-[9px] font-black uppercase tracking-[0.16em] text-white/60">Sponsored</p>
              <h2 className="mt-2 text-lg font-black leading-tight">Little Bay Events Co.</h2>
              <p className="mt-1 text-xs text-white/80">Markets, parties and weekend pop-ups.</p>
              <Link href="/#contact" className="mt-5 inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-wider text-nv-red-bright">
                What's on <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-2 text-[9px] font-black uppercase tracking-[0.22em] text-muted-foreground">Filter</span>
              <button type="button" className={chipClass(!suburb)} onClick={() => setSuburb(null)}>All suburbs</button>
              {suburbs.map((item) => (
                <button key={item} type="button" className={chipClass(suburb === item)} onClick={() => setSuburb(item)}>
                  {item}
                </button>
              ))}
              <button type="button" className={chipClass(kidsOnly)} onClick={() => setKidsOnly((value) => !value)}>Kids only</button>
            </div>
            <ViewToggle view={view} onChange={setView} />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="mr-2 text-[9px] font-black uppercase tracking-[0.22em] text-muted-foreground">Category</span>
            <select className="h-8 rounded-full border border-border bg-card px-3 text-xs font-semibold outline-none focus:border-nv-red" value={category ?? ""} onChange={(event) => setCategory(event.target.value || null)}>
              <option value="">All category</option>
              {categories.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>
            <span className="text-[9px] font-black uppercase tracking-[0.22em] text-muted-foreground">When</span>
            <select className="h-8 rounded-full border border-border bg-card px-3 text-xs font-semibold outline-none focus:border-nv-red" value={when} onChange={(event) => setWhen(event.target.value as WhenFilter)}>
              <option value="all">All when</option>
              <option value="week">Next 7 days</option>
              <option value="month">This month</option>
              <option value="weekend">Weekend</option>
            </select>
          </div>
        </div>

        <div className="mt-7">
          {filtered.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-12 text-center">
              <Tags className="mx-auto h-8 w-8 text-nv-red" />
              <h2 className="mt-4 font-display text-3xl">No events match these filters</h2>
              <p className="mx-auto mt-2 max-w-md text-muted-foreground">Try clearing a category, suburb, or search term.</p>
            </div>
          ) : view === "calendar" ? (
            <CalendarView items={filtered} weekStart={weekStart} onWeekStartChange={setWeekStart} />
          ) : view === "table" ? (
            <EventsTable items={filtered} />
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.slice(0, 5).map((item) => <EventCard key={item.id} item={item} />)}
              <InlineAdCard />
              {filtered.slice(5).map((item) => <EventCard key={item.id} item={item} />)}
            </div>
          )}
        </div>
        <BottomAdBanner />
      </section>
      <TemplateFooter />
    </main>
  );
}
