import {
  Wrench, Home, UtensilsCrossed, HeartPulse, Tent,
  Tag, CalendarDays, GraduationCap, HandHeart, TreePine, ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { CATEGORY_LIST, type CategoryDef, type CategorySlug } from "@/data/categories";

type TileStyle = {
  icon: React.ComponentType<{ className?: string }>;
  tone: string;
  iconColor: string;
};

type Tile = CategoryDef & TileStyle;

const tileStyles: Record<CategorySlug, TileStyle> = {
  tradies: { icon: Wrench, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  property: { icon: Home, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  eats: { icon: UtensilsCrossed, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  classes: { icon: GraduationCap, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  wellness: { icon: HeartPulse, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  charities: { icon: HandHeart, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  events: { icon: CalendarDays, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  markets: { icon: Tent, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
  deals: { icon: Tag, tone: "bg-nv-red/10", iconColor: "text-nv-red" },
  playgrounds: { icon: TreePine, tone: "bg-nv-ink/10", iconColor: "text-nv-ink" },
};

const TileCard = ({ t }: { t: Tile }) => {
  const Icon = t.icon;

  return (
    <Link
      href={`/c/${t.slug}`}
      className="group relative flex min-h-[330px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-tile"
      style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
    >
      {t.imageUrl ? (
        <div className="relative h-36 w-full overflow-hidden bg-muted">
          <img
            src={t.imageUrl}
            alt={`${t.name} directory`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
        </div>
      ) : (
        <div className={`flex h-28 w-full items-center px-6 ${t.tone}`}>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border/40 bg-background/70">
            <Icon className={`h-5 w-5 ${t.iconColor}`} />
          </div>
        </div>
      )}
      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${t.tone} ${t.iconColor}`}>
            <Icon className="h-3.5 w-3.5" />
            {t.tagline}
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-auto pt-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">NV</p>
          <h3 className="mt-1.5 font-display text-3xl font-medium tracking-tight">{t.name}</h3>
          <p className="mt-3 max-w-[28ch] text-sm text-muted-foreground text-pretty">{t.blurb}</p>
        </div>
      </div>
    </Link>
  );
};

export const Sections = ({ categories = CATEGORY_LIST }: { categories?: CategoryDef[] }) => {
  const tiles = categories.map((category) => ({
    ...category,
    ...tileStyles[category.slug],
  }));
  const discovery = tiles.filter((category) => category.group === "Discovery");
  const services = tiles.filter((category) => category.group === "Services");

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
            <span className="font-script text-2xl text-nv-red">Discovery</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {discovery.map((t) => <TileCard key={t.slug} t={t} />)}
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <span className="font-script text-2xl text-nv-red">Services</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((t) => <TileCard key={t.slug} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
};
