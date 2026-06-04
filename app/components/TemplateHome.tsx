import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CalendarDays,
  Clock,
  Download,
  Facebook,
  GraduationCap,
  HandHeart,
  HeartPulse,
  Home,
  Instagram,
  Library,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  Send,
  Search,
  Sparkles,
  Store,
  Tag,
  Tent,
  TreePine,
  UtensilsCrossed,
  Wrench
} from "lucide-react";

const sponsors = [
  "Ray White Coastline",
  "The Bay Pizzeria",
  "Malabar Coffee Co.",
  "Sparky Joe's Electrical",
  "Headland Dental",
  "Little Bay Pilates",
  "Coastline Builders",
  "Fresh Cut Gardens"
];

const discovery = [
  { slug: "events", name: "Events", tag: "What's on", desc: "Family, kids and citywide highlights, all on one calendar.", icon: CalendarDays, tone: "bg-nv-red/10", iconColor: "text-nv-red", href: "/events" },
  { slug: "markets", name: "Markets", tag: "Weekends", desc: "Farmers, artisan and night markets across Sydney.", icon: Tent, tone: "bg-nv-ink/10", iconColor: "text-nv-ink", href: "/markets" },
  { slug: "deals", name: "Deals", tag: "Save", desc: "Coupons, vouchers and limited-quantity local offers.", icon: Tag, tone: "bg-nv-red/10", iconColor: "text-nv-red", href: "/deals" },
  { slug: "playgrounds", name: "Playgrounds", tag: "Outdoors", desc: "Parks, playgrounds and family spots worth the trip.", icon: TreePine, tone: "bg-nv-ink/10", iconColor: "text-nv-ink", href: "/playgrounds" }
];

const services = [
  { name: "Tradies", desc: "Sparkies, plumbers, painters and more, vetted local pros.", icon: Wrench, tone: "bg-nv-red/10", iconColor: "text-nv-red", href: "/services/tradies" },
  { name: "Property", desc: "Sold, for sale, for rent and quiet off-market listings.", icon: Home, tone: "bg-nv-ink/10", iconColor: "text-nv-ink", href: "/services/property" },
  { name: "Eats", desc: "Restaurants, cafes, pubs, takeaway and new openings.", icon: UtensilsCrossed, tone: "bg-nv-red/10", iconColor: "text-nv-red", href: "/services/eats" },
  { name: "Classes", desc: "Music, art, dance, sport and learning for all ages.", icon: GraduationCap, tone: "bg-nv-ink/10", iconColor: "text-nv-ink", href: "/services/classes" },
  { name: "Wellness", desc: "Gyms, yoga, pilates, PTs and health practitioners.", icon: HeartPulse, tone: "bg-nv-red/10", iconColor: "text-nv-red", href: "/services/wellness" },
  { name: "Charities", desc: "Local causes, community groups and ways to help.", icon: HandHeart, tone: "bg-nv-ink/10", iconColor: "text-nv-ink", href: "/services/charities" }
];

const featured = [
  { kind: "Top Event", icon: Calendar, title: "Surry Hills Jazz Under the Stars", meta: "Sat 9 May - 6:30pm - Free entry", big: true },
  { kind: "Popular Deal", icon: Tag, title: "2-for-1 sourdough at Bourke Street Bakery", meta: "Ends Sunday - 18 left today" },
  { kind: "New Business", icon: Store, title: "Honeysuckle - slow coffee in Marrickville", meta: "Now open - Tues-Sun" },
  { kind: "Market Highlight", icon: Tent, title: "Carriageworks Farmers Market - autumn produce", meta: "Every Saturday - 8am-1pm" }
];

const posts = [
  { slug: "surry-hills-coffee-trail", title: "The Surry Hills coffee trail: 9 cafes worth crossing town for", excerpt: "From single-origin pour-overs to a flat white that locals queue around the block for.", category: "Eats", author: "Maya Chen", date: "28 Apr 2026", readTime: "6 min", tag: "Featured" },
  { slug: "marrickville-makers-rising", title: "Marrickville makers: the warehouse generation rewriting the inner west", excerpt: "Meet the ceramicists, brewers and bike-builders quietly turning old sheds into Sydney's most interesting workshops.", category: "Community", author: "Tom Whitford", date: "24 Apr 2026", readTime: "8 min", tag: "Special" },
  { slug: "best-playgrounds-autumn", title: "10 Sydney playgrounds that come alive in autumn", excerpt: "Crunchy leaves, low sun, no sunscreen wars. Our pick of the parks worth packing the scooter for.", category: "Family", author: "Priya Naidu", date: "20 Apr 2026", readTime: "5 min", tag: "Featured" }
];

const past = [
  { month: "April", year: "2026", img: "/mag-april.webp", slug: "april-2026" },
  { month: "March", year: "2026", img: "/mag-march.webp", slug: "march-2026" },
  { month: "February", year: "2026", img: "/mag-feb.webp", slug: "february-2026" }
];

function TileCard({ item }: { item: (typeof discovery)[number] | (typeof services)[number] }) {
  const Icon = item.icon;
  const href = "href" in item ? item.href : "/events";
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-2xl border border-border/70 bg-card p-7 pb-8 transition-all duration-500 hover:-translate-y-1 hover:border-nv-red/40 hover:shadow-tile"
      style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
    >
      <div aria-hidden className={`pointer-events-none absolute -bottom-10 -right-10 h-36 w-36 rounded-full ${item.tone} opacity-60 blur-[2px] transition-all duration-700 group-hover:scale-125 group-hover:opacity-90`} />
      <div className="relative flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.tone} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105`}>
          <Icon className={`h-5 w-5 ${item.iconColor}`} />
        </div>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-nv-ink group-hover:bg-nv-ink group-hover:text-nv-paper">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
      <div className="relative mt-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">NV</p>
        <h3 className="mt-1.5 font-display text-3xl tracking-tight">{item.name}</h3>
        <p className="mt-3 max-w-[26ch] text-sm text-muted-foreground text-pretty">{item.desc}</p>
      </div>
    </Link>
  );
}

function MagazineHero() {
  return (
    <section id="magazine" className="relative overflow-hidden bg-nv-ink text-nv-paper">
      <div className="bg-nv-red pt-16 text-nv-paper">
        <div className="container mx-auto flex items-center justify-center gap-3 py-3 text-center text-[11px] font-bold uppercase tracking-[0.22em] sm:gap-6 sm:text-xs">
          <span>Malabar</span>
          <span className="text-nv-paper/50">-</span>
          <span>Maroubra</span>
          <span className="text-nv-paper/50">-</span>
          <span>Little Bay &amp; Surrounds</span>
        </div>
      </div>
      <div className="container mx-auto py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Link href="/events" className="group relative block">
              <div className="absolute -top-5 -right-3 z-10 rotate-3 bg-nv-red-bright px-5 py-3 text-center text-nv-paper shadow-lift sm:right-2">
                <p className="font-display text-sm leading-none">FREE</p>
                <p className="mt-1.5 text-[10px] font-bold uppercase tracking-[0.18em]">Local<br />Magazine</p>
              </div>
              <Image src="/mag-cover-hero.webp" alt="Neighbourhood Voice May 2026 cover" width={800} height={1100} priority className="relative mx-auto w-full max-w-md shadow-lift transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]" />
            </Link>
          </div>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">Latest Magazine</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] text-balance sm:text-6xl md:text-7xl">
              May <span className="text-nv-red-bright">2026</span>
            </h1>
            <p className="mt-3 font-script text-3xl text-nv-paper/80 underline decoration-nv-red-bright decoration-2 underline-offset-4 sm:text-4xl">Little Bay</p>
            <p className="mt-5 max-w-xl text-lg text-nv-paper/70 text-pretty">
              The autumn issue. New openings, the best long lunches, profiles of the tradies keeping our streets running, and a deep dive into the after-dark food markets.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/events" className="inline-flex items-center gap-2 bg-nv-red-bright px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-red">
                Read this edition <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#" className="inline-flex items-center gap-2 border-2 border-nv-paper/40 px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:border-nv-paper hover:bg-nv-paper hover:text-nv-ink">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>
            <div className="mt-14">
              <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60">Past Editions</p>
              <div className="grid grid-cols-3 gap-4">
                {past.map((p) => (
                  <Link key={p.month} href="/events" className="group block">
                    <div className="overflow-hidden bg-nv-paper/5">
                      <Image src={p.img} alt={`${p.month} ${p.year} edition cover`} width={800} height={1024} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 font-display text-lg text-nv-paper">{p.month}</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-nv-paper/50">{p.year}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-20 flex flex-col items-center text-center sm:mt-24">
          <span className="mb-8 h-px w-16 bg-nv-paper/20" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">The Archive</p>
          <h3 className="mt-3 max-w-xl font-display text-3xl tracking-tight text-nv-paper text-balance sm:text-4xl">Every edition, ever printed.</h3>
          <Link href="/events" className="mt-6 inline-flex items-center gap-2 bg-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-nv-ink transition-colors hover:bg-nv-red-bright hover:text-nv-paper">
            <Library className="h-4 w-4" /> View all magazines <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function SponsorStrip() {
  const loop = [...sponsors, ...sponsors];
  return (
    <section aria-label="Proudly sponsored by" className="border-y border-nv-paper/10 bg-nv-ink text-nv-paper">
      <div className="container mx-auto flex items-center gap-4 py-3 sm:gap-8 sm:py-3.5">
        <p className="shrink-0 text-[10px] font-bold uppercase tracking-[0.22em] text-nv-red-bright sm:text-[11px]">Proudly <span className="hidden sm:inline">sponsored </span>by</p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex gap-10 whitespace-nowrap animate-marquee hover:[animation-play-state:paused] sm:gap-14">
            {loop.map((name, i) => <span key={`${name}-${i}`} className="font-display text-sm tracking-tight text-nv-paper/80 sm:text-base">{name}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function Sections() {
  return (
    <section id="sections" className="relative py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Choose your intent</p>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] text-balance sm:text-5xl md:text-6xl">
              Ten focused sections.<br />
              <span className="font-script text-5xl font-semibold text-nv-red sm:text-6xl md:text-7xl">One neighbourhood.</span>
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-pretty">Pick the door that fits what you need today; each section is its own focused world.</p>
        </div>
        <div className="mb-16">
          <div className="mb-6 flex items-baseline gap-3">
            <span className="h-px flex-1 bg-border" /><span className="font-script text-2xl text-nv-red">Discovery</span><span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">{discovery.map((item) => <TileCard key={item.slug} item={item} />)}</div>
        </div>
        <div>
          <div className="mb-6 flex items-baseline gap-3">
            <span className="h-px flex-1 bg-border" /><span className="font-script text-2xl text-nv-red">Services</span><span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map((item) => <TileCard key={item.name} item={item} />)}</div>
        </div>
      </div>
    </section>
  );
}

function Ollie() {
  const suggestions = [
    "Best brunch in Bondi this Sunday",
    "Find a sparkie near Newtown",
    "Kid-friendly events this weekend",
    "Open-house listings in the Inner West"
  ];

  return (
    <section id="ollie" className="relative py-20 sm:py-28">
      <div className="container mx-auto">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-nv-ink to-[hsl(358_55%_18%)] text-nv-paper shadow-lift">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-nv-red-bright/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-nv-red/20 blur-3xl" />

          <div className="relative grid min-h-[520px] gap-0 md:grid-cols-[1.4fr_1fr] md:items-stretch">
            <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-nv-paper/15 bg-nv-paper/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-nv-paper/80">
                  <Sparkles className="h-3.5 w-3.5 text-nv-red-bright" />
                  Coming soon
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nv-paper/50">AI Concierge</span>
              </div>

              <h2 className="font-display text-4xl leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
                Meet <span className="text-nv-red-bright">Ollie</span>.
                <br />
                <span className="font-script text-3xl font-semibold text-nv-paper/85 sm:text-4xl md:text-5xl">
                  Your neighbourhood, on demand.
                </span>
              </h2>

              <p className="mt-5 max-w-xl text-nv-paper/70 text-pretty">
                Ask anything local - eats, tradies, events, listings - and Ollie will line up the answers in seconds.
              </p>

              <div className="group relative mt-8">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-nv-red-bright/40 via-nv-red/30 to-nv-red-bright/40 opacity-60 blur-md transition-opacity duration-500 group-focus-within:opacity-90" aria-hidden />
                <div className="relative flex items-center gap-2 rounded-2xl border border-nv-paper/15 bg-nv-ink/80 p-2 pl-5 backdrop-blur-md">
                  <Search className="h-5 w-5 shrink-0 text-nv-paper/50" />
                  <input type="text" disabled placeholder="Ask Ollie... (e.g. 'best Thai near me tonight')" className="flex-1 border-0 bg-transparent py-2.5 text-base text-nv-paper outline-none placeholder:text-nv-paper/40 disabled:cursor-not-allowed" aria-label="Ask Ollie" />
                  <div aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nv-red-bright/90 text-nv-paper">
                    <Send className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <span key={suggestion} className="inline-flex items-center rounded-full border border-nv-paper/15 bg-nv-paper/5 px-3 py-1.5 text-xs text-nv-paper/70">
                    {suggestion}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative hidden md:block">
              <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 55%, hsl(358 60% 38% / 0.55) 0%, hsl(358 55% 22% / 0.3) 40%, transparent 75%)" }} />
              <div aria-hidden className="absolute inset-x-8 bottom-6 h-24 rounded-[50%] bg-nv-red-bright/40 blur-3xl" />
              <Image src="/ollie-mascot.webp" alt="Ollie, the Neighbourhood Voice concierge, waving" fill sizes="(min-width: 768px) 40vw, 0px" className="object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Featured() {
  return (
    <section id="featured" className="relative bg-gradient-paper py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nv-red">Featured this week</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight text-balance sm:text-5xl md:text-6xl">The pulse of the <span className="font-script text-nv-red">neighbourhood</span>.</h2>
          </div>
          <Link href="/events" className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-nv-red">See everything <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href="/events" className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-nv-red/40 hover:shadow-tile ${item.big ? "border-nv-ink bg-nv-ink text-nv-paper lg:col-span-2 lg:row-span-2" : ""}`}>
                <span className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${item.big ? "bg-nv-red/20 text-nv-red-bright" : "bg-nv-red/10 text-nv-red"}`}>
                  <Icon className="h-3.5 w-3.5" /> {item.kind}
                </span>
                <div>
                  <h3 className={`font-display tracking-tight text-balance leading-tight ${item.big ? "mt-8 text-4xl md:text-5xl" : "mt-6 text-2xl"}`}>{item.title}</h3>
                  <p className={`mt-3 text-sm ${item.big ? "text-nv-paper/70" : "text-muted-foreground"}`}>{item.meta}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Blogs() {
  const [hero, ...rest] = posts;
  return (
    <section id="blogs" className="relative bg-gradient-paper py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">From the journal</p>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] text-balance sm:text-5xl md:text-6xl">
              Stories from the <span className="font-script text-5xl font-semibold text-nv-red sm:text-6xl md:text-7xl">neighbourhood</span>.
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground text-pretty">Long reads, shortlists and quiet little features about the people and places that make Sydney feel local.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <Link href="/events" className="group relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-nv-ink p-8 text-nv-paper transition-all duration-500 hover:-translate-y-1 hover:shadow-lift sm:p-10 lg:col-span-2 lg:row-span-2">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-nv-red/30 blur-3xl transition-all duration-700 group-hover:scale-110" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-nv-paper"><BookOpen className="h-3.5 w-3.5" /> {hero.tag}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-nv-paper/30 text-nv-paper transition-all duration-500 group-hover:rotate-45 group-hover:bg-nv-paper group-hover:text-nv-ink"><ArrowUpRight className="h-4 w-4" /></span>
            </div>
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nv-paper/60">{hero.category}</p>
              <h3 className="mt-3 font-display text-3xl leading-[1.05] text-balance sm:text-4xl md:text-5xl">{hero.title}</h3>
              <p className="mt-4 max-w-2xl text-nv-paper/75 text-pretty">{hero.excerpt}</p>
              <div className="mt-6 flex items-center gap-4 text-xs text-nv-paper/60">
                <span>{hero.author}</span><span className="h-1 w-1 rounded-full bg-nv-paper/40" /><span>{hero.date}</span><span className="h-1 w-1 rounded-full bg-nv-paper/40" /><span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {hero.readTime}</span>
              </div>
            </div>
          </Link>
          {rest.map((post) => (
            <Link key={post.slug} href="/events" className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-nv-red/40 hover:shadow-tile">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-nv-red">{post.tag}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-all duration-500 group-hover:rotate-45 group-hover:border-nv-ink group-hover:bg-nv-ink group-hover:text-nv-paper"><ArrowUpRight className="h-3.5 w-3.5" /></span>
              </div>
              <div className="mt-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{post.category}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-balance">{post.title}</h3>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground"><span>{post.date}</span><span className="h-1 w-1 rounded-full bg-muted-foreground/40" /><span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Advertise() {
  return (
    <section className="relative bg-nv-paper py-16 sm:py-20">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-nv-red-bright px-8 py-14 text-nv-paper sm:px-14 sm:py-16">
          <p aria-hidden className="pointer-events-none absolute -bottom-6 -right-4 select-none font-display text-[18vw] leading-none text-nv-paper/[0.08] sm:text-[12vw]">advertise.</p>
          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-nv-paper/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em]"><Megaphone className="h-3.5 w-3.5" /> For local business</div>
              <h2 className="mt-5 font-display text-4xl leading-[0.95] text-balance sm:text-5xl md:text-6xl">Advertise with <span className="font-script">Neighbourhood Voice</span></h2>
              <p className="mt-5 max-w-xl text-lg text-nv-paper/85 text-pretty">Reach thousands of locals every month across our magazine, directory and weekly highlights.</p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <a href="#contact" className="inline-flex items-center gap-2 bg-nv-ink px-7 py-4 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-paper hover:text-nv-ink">Get in touch <ArrowRight className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 bg-nv-paper py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Get in touch</p>
            <h2 className="mt-3 font-display text-4xl leading-[0.95] text-nv-ink text-balance sm:text-5xl md:text-6xl">Say hello to your <span className="font-script text-nv-red">neighbours</span>.</h2>
            <p className="mt-5 max-w-md text-lg text-nv-ink/70 text-pretty">List a business, pitch a story, advertise in the magazine, or just send some local love.</p>
            <ul className="mt-10 space-y-5">
              {[["Email", "hello@neighbourhoodvoice.com.au", Mail], ["Editorial", "stories@neighbourhoodvoice.com.au", MessageCircle], ["Based in", "Little Bay, Sydney", MapPin]].map(([label, value, Icon]) => (
                <li key={label as string} className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-full bg-nv-ink text-nv-paper"><Icon className="h-4 w-4" /></span>
                  <div><p className="text-[11px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">{label as string}</p><p className="mt-0.5 text-nv-ink">{value as string}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <form className="rounded-3xl bg-nv-ink p-8 text-nv-paper shadow-lift sm:p-10">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="grid gap-1"><span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60">Name</span><input className="border-b-2 border-nv-paper/20 bg-transparent py-3 text-base outline-none placeholder:text-nv-paper/30 focus:border-nv-paper" placeholder="Jane Smith" /></label>
                <label className="grid gap-1"><span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60">Email</span><input type="email" className="border-b-2 border-nv-paper/20 bg-transparent py-3 text-base outline-none placeholder:text-nv-paper/30 focus:border-nv-paper" placeholder="you@example.com" /></label>
              </div>
              <label className="mt-6 grid gap-1"><span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60">What's it about?</span><input className="border-b-2 border-nv-paper/20 bg-transparent py-3 text-base outline-none placeholder:text-nv-paper/30 focus:border-nv-paper" placeholder="Advertising, listing, story pitch..." /></label>
              <label className="mt-6 grid gap-1"><span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60">Message</span><textarea rows={5} className="resize-none border-b-2 border-nv-paper/20 bg-transparent py-3 text-base outline-none placeholder:text-nv-paper/30 focus:border-nv-paper" placeholder="Tell us a bit about what you'd like to do..." /></label>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-xs text-xs text-nv-paper/50">We'll only use your details to reply. No spam, ever.</p>
                <button type="button" className="inline-flex items-center gap-2 bg-nv-red-bright px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-red">Send message <Send className="h-4 w-4" /></button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Subscribe() {
  return (
    <section id="subscribe" className="relative scroll-mt-24 overflow-hidden bg-nv-ink py-20 text-nv-paper sm:py-28">
      <div aria-hidden className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-nv-red-bright/30 blur-[120px]" />
      <div className="container relative mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-nv-paper/15 bg-nv-paper/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/80">
            <Sparkles className="h-3.5 w-3.5 text-nv-red-bright" /> Free monthly edition
          </div>
          <h2 className="mt-6 font-display text-4xl leading-[0.95] tracking-tight text-balance sm:text-5xl md:text-6xl">
            Don't miss the next <span className="text-nv-red-bright">edition</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-nv-paper/70 text-pretty">
            One email a month. New openings, the best events, deals, and a fresh issue of the magazine.
          </p>
          <form className="mx-auto mt-10 max-w-lg">
            <div className="flex items-center gap-2 rounded-full border border-nv-paper/20 bg-nv-paper/10 px-4 py-2 transition-colors">
              <Mail className="ml-1 h-4 w-4 text-nv-paper/60" />
              <input type="email" maxLength={255} placeholder="you@example.com" aria-label="Email address" className="flex-1 bg-transparent py-2 text-sm text-nv-paper placeholder:text-nv-paper/40 focus:outline-none" />
              <button type="button" className="rounded-full bg-nv-red-bright px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-red">
                Subscribe
              </button>
            </div>
            <p className="mt-4 text-[11px] uppercase tracking-wider text-nv-paper/40">No spam. Unsubscribe any time.</p>
          </form>
        </div>
      </div>
    </section>
  );
}

export function TemplateFooter() {
  const cols = [
    { title: "Services", links: ["NV Tradies", "NV Homes", "NV Eats", "NV Parties", "NV Wellness", "NV Local Markets"] },
    { title: "Discovery", links: ["NV Deals", "NV Events", "NV Directory", "NV Magazine"] },
    { title: "For business", links: ["List your business", "Advertise", "Sponsored placements", "Partner with us"] },
    { title: "About", links: ["Our story", "Contact", "Privacy", "Terms"] }
  ];
  return (
    <footer className="relative overflow-hidden bg-nv-ink pb-10 pt-20 text-nv-paper">
      <div className="container mx-auto">
        <div className="grid gap-12 border-b border-nv-paper/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block"><Image src="/logo.webp" alt="The Neighbourhood Voice" width={213} height={64} className="h-16 w-auto" style={{ width: "auto" }} /></Link>
            <p className="mt-5 max-w-sm text-nv-paper/70 text-pretty">The local hub for Sydney, built by neighbours, for neighbours. Stories, services and the small businesses we love.</p>
            <form className="mt-8 flex max-w-sm items-center gap-2">
              <div className="flex flex-1 items-center gap-2 rounded-full border border-nv-paper/20 bg-nv-paper/10 px-4 py-2.5"><Mail className="h-4 w-4 text-nv-paper/60" /><input type="email" placeholder="Get the monthly edition" className="flex-1 bg-transparent text-sm text-nv-paper placeholder:text-nv-paper/50 focus:outline-none" /></div>
              <button type="button" className="rounded-full bg-nv-red-bright px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-red">Join</button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {cols.map((col) => (
              <div key={col.title}>
                <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">{col.title}</p>
                <ul className="space-y-2.5">{col.links.map((link) => <li key={link}><a href="#" className="text-sm text-nv-paper/70 transition-colors hover:text-nv-paper">{link}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-sm text-nv-paper/50 sm:flex-row">
          <p>© 2026 Neighbourhood Voice - Made in Sydney</p>
          <div className="flex items-center gap-4"><a href="#" aria-label="Instagram" className="transition-colors hover:text-nv-paper"><Instagram className="h-5 w-5" /></a><a href="#" aria-label="Facebook" className="transition-colors hover:text-nv-paper"><Facebook className="h-5 w-5" /></a></div>
        </div>
      </div>
      <div className="pointer-events-none mt-12 select-none overflow-hidden"><p className="whitespace-nowrap text-center font-display text-[18vw] leading-[0.85] text-nv-paper/[0.04]">neighbourhood.</p></div>
    </footer>
  );
}

export function TemplateHome() {
  return (
    <>
      <MagazineHero />
      <SponsorStrip />
      <Sections />
      <Ollie />
      <Featured />
      <Advertise />
      <Contact />
      <Blogs />
      <Subscribe />
      <TemplateFooter />
    </>
  );
}
