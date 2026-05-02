import {
  Wrench, Home, UtensilsCrossed, HeartPulse, Tent,
  Tag, CalendarDays, GraduationCap, HandHeart, TreePine, ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { CategorySlug } from "@/data/categories";

type Tile = {
  slug: CategorySlug;
  name: string;
  tag: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: string;
  iconColor: string;
};

const services: Tile[] = [
  { slug: "tradies", name: "NV Tradies", tag: "Services", desc: "Sparkies, plumbers, painters & more — vetted local pros.", icon: Wrench, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  { slug: "property", name: "NV Property", tag: "Property", desc: "Sold, for sale, for rent and quiet off-market listings.", icon: Home, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  { slug: "eats", name: "NV Eats", tag: "Food & Drink", desc: "Restaurants, cafés, pubs, takeaway and new openings.", icon: UtensilsCrossed, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  { slug: "classes", name: "NV Classes", tag: "Learn", desc: "Music, art, dance, sport and learning for all ages.", icon: GraduationCap, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  { slug: "wellness", name: "NV Wellness", tag: "Body & mind", desc: "Gyms, yoga, pilates, PTs and health practitioners.", icon: HeartPulse, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  { slug: "charities", name: "NV Charities", tag: "Give back", desc: "Local causes, community groups and ways to help.", icon: HandHeart, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
];

const discovery: Tile[] = [
  { slug: "events", name: "NV Events", tag: "What's on", desc: "Family, kids and citywide highlights — all on one calendar.", icon: CalendarDays, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  { slug: "markets", name: "NV Markets", tag: "Weekends", desc: "Farmers, artisan and night markets across Sydney.", icon: Tent, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  { slug: "playgrounds", name: "NV Playgrounds", tag: "Outdoors", desc: "Parks, playgrounds and family spots worth the trip.", icon: TreePine, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  { slug: "deals", name: "NV Deals", tag: "Save", desc: "Coupons, vouchers and limited-quantity local offers.", icon: Tag, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
];

const TileCard = ({ t }: { t: Tile }) => {
  const title = t.name.replace(/^NV\s+/, "");
  return (
    <Link
      to={`/c/${t.slug}`}
      className="group relative block overflow-hidden rounded-2xl border border-border/70 bg-card p-7 pb-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-tile hover:border-accent/40"
      style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full ${t.tone} opacity-60 blur-[2px] transition-all duration-700 group-hover:scale-125 group-hover:opacity-90`}
        style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
      />
      <div className="relative flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${t.tone} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105`}
          style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
        >
          <t.icon className={`h-5 w-5 ${t.iconColor}`} />
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-all duration-500 group-hover:bg-ink group-hover:text-paper group-hover:border-ink group-hover:rotate-45">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="relative mt-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">NV</p>
        <h3 className="mt-1.5 font-display text-3xl font-medium tracking-tight">{title}</h3>
        <p className="mt-3 text-sm text-muted-foreground text-pretty max-w-[26ch]">{t.desc}</p>
      </div>
    </Link>
  );
};

export const Sections = () => {
  return (
    <section id="sections" className="relative py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Choose your intent</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-balance leading-[0.95]">
              Ten focused sections.<br/>
              <span className="font-script font-semibold text-nv-red text-5xl sm:text-6xl md:text-7xl">One neighbourhood.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-pretty">
            Pick the door that fits what you need today — each section is its own focused world.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <span className="font-script text-2xl text-nv-red">Services</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((t) => <TileCard key={t.slug} t={t} />)}
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <span className="font-script text-2xl text-nv-red">Discovery</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {discovery.map((t) => <TileCard key={t.slug} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
};
