import {
  Wrench, Home, UtensilsCrossed, PartyPopper, HeartPulse, Tent,
  Tag, CalendarDays, BookOpen, Newspaper, ArrowUpRight,
} from "lucide-react";

type Tile = {
  name: string;
  tag: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: string; // bg color class for icon chip
  iconColor: string;
};

const services: Tile[] = [
  { name: "NV Tradies", tag: "Services", desc: "Sparkies, plumbers, painters & more — vetted local pros.", icon: Wrench, tone: "bg-terracotta/15", iconColor: "text-terracotta" },
  { name: "NV Homes", tag: "Property", desc: "Sold, for sale, for rent and quiet off-market listings.", icon: Home, tone: "bg-eucalyptus/15", iconColor: "text-eucalyptus" },
  { name: "NV Eats", tag: "Food & Drink", desc: "Restaurants, cafés, pubs, takeaway and new openings.", icon: UtensilsCrossed, tone: "bg-ochre/20", iconColor: "text-ochre" },
  { name: "NV Parties", tag: "Celebrate", desc: "Caterers, entertainers, hire and venues for any do.", icon: PartyPopper, tone: "bg-jacaranda/15", iconColor: "text-jacaranda" },
  { name: "NV Wellness", tag: "Body & mind", desc: "Gyms, yoga, pilates, PTs and health practitioners.", icon: HeartPulse, tone: "bg-eucalyptus-soft/40", iconColor: "text-eucalyptus" },
  { name: "NV Local Markets", tag: "Weekends", desc: "Farmers, artisan and night markets across Sydney.", icon: Tent, tone: "bg-terracotta-soft/30", iconColor: "text-terracotta" },
];

const discovery: Tile[] = [
  { name: "NV Deals", tag: "Save", desc: "Coupons, vouchers and limited-quantity local offers.", icon: Tag, tone: "bg-terracotta/15", iconColor: "text-terracotta" },
  { name: "NV Events", tag: "What's on", desc: "Family, kids and citywide highlights — all on one calendar.", icon: CalendarDays, tone: "bg-jacaranda/15", iconColor: "text-jacaranda" },
  { name: "NV Directory", tag: "Find", desc: "Every local business — home, shopfront and service.", icon: BookOpen, tone: "bg-eucalyptus/15", iconColor: "text-eucalyptus" },
  { name: "NV Magazine", tag: "Read", desc: "Your monthly edition, digital and downloadable.", icon: Newspaper, tone: "bg-ochre/20", iconColor: "text-ochre" },
];

const TileCard = ({ t }: { t: Tile }) => (
  <a href="#" className="nv-tile group block">
    <div className={`nv-tile-icon ${t.tone}`}>
      <t.icon className={`h-6 w-6 ${t.iconColor}`} />
    </div>
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{t.tag}</p>
        <h3 className="mt-1 font-display text-2xl font-medium tracking-tight">{t.name}</h3>
      </div>
      <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </div>
    <p className="mt-3 text-sm text-muted-foreground text-pretty">{t.desc}</p>
  </a>
);

export const Sections = () => {
  return (
    <section id="sections" className="relative py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Choose your intent</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-balance">
              Ten focused sections.<br/>
              <span className="italic text-muted-foreground">One neighbourhood.</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-pretty">
            Pick the door that fits what you need today — each section is its own focused world.
          </p>
        </div>

        {/* Services */}
        <div className="mb-16">
          <div className="flex items-baseline gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <span className="font-display italic text-lg text-muted-foreground">Services</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((t) => <TileCard key={t.name} t={t} />)}
          </div>
        </div>

        {/* Discovery */}
        <div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="h-px flex-1 bg-border" />
            <span className="font-display italic text-lg text-muted-foreground">Discovery</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {discovery.map((t) => <TileCard key={t.name} t={t} />)}
          </div>
        </div>
      </div>
    </section>
  );
};
