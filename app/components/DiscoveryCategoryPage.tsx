import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Download, ExternalLink, MapPin, Megaphone, Star, Tag, Tags } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TemplateFooter } from "@/components/TemplateHome";
import { formatDateTime } from "@/lib/utils";

export type DiscoveryItem = {
  id: string;
  slug: string;
  name: string;
  description?: string | null;
  suburb?: string | null;
  venueName?: string | null;
  address?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  category?: string | null;
  tags?: string[];
  websiteUrl?: string | null;
  imageUrl?: string | null;
  offer?: string | null;
  offerExpires?: string | null;
  voucherUrl?: string | null;
  rating?: number | null;
};

export type DiscoveryConfig = {
  name: string;
  group: "Discovery" | "Services";
  tagline: string;
  blurb: string;
  countLabel?: string;
  emptyTitle: string;
  emptyBody: string;
  primaryHref?: string;
};

function InlineAdvertiseBanner() {
  return (
    <div className="my-8 sm:my-10">
      <div className="relative overflow-hidden rounded-3xl bg-nv-red-bright px-6 py-10 text-nv-paper sm:px-12 sm:py-12">
        <p aria-hidden className="pointer-events-none absolute -bottom-5 -right-3 select-none whitespace-nowrap font-display text-[16vw] leading-none text-nv-paper/[0.08] sm:text-[10vw]">
          advertise.
        </p>
        <div className="relative grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-nv-paper/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em]">
              <Megaphone className="h-3.5 w-3.5" /> For local business
            </div>
            <h3 className="mt-4 font-display text-3xl leading-[0.95] tracking-tight text-balance sm:text-4xl md:text-5xl">
              Get your business in front of locals
            </h3>
            <p className="mt-3 max-w-xl text-nv-paper/85 text-pretty">
              List with <span className="font-script">Neighbourhood Voice</span> - featured cards, magazine spots and weekly highlights.
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <Link href="/#contact" className="inline-flex items-center gap-2 bg-nv-ink px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-paper hover:text-nv-ink">
              Advertise with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function InlineAdCard() {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-nv-red/30 bg-nv-red text-nv-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-tile">
      <p aria-hidden className="pointer-events-none absolute -bottom-3 -right-2 select-none whitespace-nowrap font-display text-[7rem] leading-none text-nv-paper/10">
        ad.
      </p>
      <div className="relative flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-nv-paper/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
          <Megaphone className="h-3 w-3" /> Sponsored
        </span>
        <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight">List your business here</h3>
        <p className="mt-2 text-sm text-nv-paper/85 text-pretty">
          Reach engaged locals with a featured spot in Neighbourhood Voice.
        </p>
        <div className="mt-auto pt-6">
          <Link href="/#contact" className="inline-flex items-center gap-2 rounded-md bg-nv-ink px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-paper hover:text-nv-ink">
            Advertise with us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

function DiscoveryCard({ item, basePath }: { item: DiscoveryItem; basePath: string }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile">
      {item.imageUrl ? (
        <div className="relative h-40 w-full overflow-hidden bg-muted">
          <Image src={item.imageUrl} alt={`${item.name} cover`} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="relative flex h-20 w-full items-end bg-gradient-to-br from-nv-red/10 via-nv-red/5 to-transparent px-6 pb-3" />
      )}
      <div className="flex flex-1 flex-col p-6 pt-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nv-red">{item.category ?? "Local"}</span>
            {item.tags?.slice(0, 2).map((tag) => (
              <span key={tag} className="rounded-full bg-nv-red/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-nv-red">{tag}</span>
            ))}
          </div>
          {item.rating && (
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-nv-ink/5 px-2.5 py-1 text-xs font-semibold">
              <Star className="h-3 w-3 fill-nv-red text-nv-red" />
              {item.rating.toFixed(1)}
            </div>
          )}
        </div>
        <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{item.name}</h3>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {item.suburb ?? "Sydney"}
        </p>
        <p className="mt-3 min-h-[2.5rem] text-sm text-muted-foreground line-clamp-2 text-pretty">{item.description ?? ""}</p>
        {(item.startsAt || item.venueName || item.category) && (
          <div className="mt-4 rounded-lg bg-secondary/60 px-3 py-2 text-sm">
            {item.category && (
              <span className="mb-1.5 inline-flex rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-nv-red">
                {item.category}
              </span>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {item.startsAt && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <CalendarDays className="h-3.5 w-3.5 text-nv-red" />
                  {formatDateTime(item.startsAt)}
                </span>
              )}
              {item.venueName && <span className="text-muted-foreground">- {item.venueName}</span>}
            </div>
          </div>
        )}
        {item.offer && (
          <div className="mt-4 flex items-start gap-2 rounded-lg bg-nv-red/10 px-3 py-2.5 text-sm text-nv-red">
            <Tag className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0">
              <p className="font-semibold leading-tight">{item.offer}</p>
              {item.offerExpires && <p className="mt-0.5 text-xs opacity-70">{item.offerExpires}</p>}
            </div>
          </div>
        )}
        {item.voucherUrl && (
          <a href={item.voucherUrl} download className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg border border-nv-red bg-background px-3 py-2 text-sm font-semibold text-nv-red transition-colors hover:bg-nv-red hover:text-nv-paper">
            <Download className="h-3.5 w-3.5" />
            Download voucher
          </a>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
            <Tags className="h-3.5 w-3.5" />
            {item.tags.join(", ")}
          </div>
        )}
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">
            <Link href={`${basePath}/${item.slug}`} className="inline-flex items-center gap-1.5 text-sm text-nv-red hover:underline">
              View details <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {item.websiteUrl && (
              <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red">
                Website <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function DiscoveryCategoryPage({ config, items, basePath }: { config: DiscoveryConfig; items: DiscoveryItem[]; basePath: string }) {
  const suburbs = Array.from(new Set(items.map((item) => item.suburb).filter(Boolean))).sort();
  const tags = Array.from(new Set(items.flatMap((item) => item.tags ?? []))).sort();

  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <SiteHeader />
      <section className="border-b border-border bg-nv-paper pt-16">
        <div className="container mx-auto py-12 sm:py-16">
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-nv-red">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">NV {config.group}</p>
              <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl">{config.name}</h1>
              <p className="mt-2 font-script text-3xl text-nv-red">{config.tagline}</p>
              <p className="mt-5 max-w-2xl text-muted-foreground text-pretty">{config.blurb}</p>
              <p className="mt-4 text-sm text-muted-foreground">{items.length} {config.countLabel ?? "listings"}</p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-nv-red">Sponsored</p>
                <h2 className="mt-2 font-display text-2xl">Neighbourhood Voice</h2>
                <p className="mt-2 text-sm text-muted-foreground">Feature your local business in this section.</p>
                <Link href="/#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-nv-red">
                  Advertise <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-8 sm:py-10">
        <div className="flex flex-wrap items-center gap-2 py-6">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Filter</span>
          <span className="rounded-full border border-nv-red bg-nv-red px-3.5 py-1.5 text-xs font-medium text-nv-paper">All suburbs</span>
          {suburbs.map((suburb) => (
            <span key={suburb} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground">{suburb}</span>
          ))}
          {tags.length > 0 && <span className="mx-2 h-4 w-px bg-border" />}
          {tags.slice(0, 6).map((tag) => (
            <span key={tag} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground">#{tag}</span>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="rounded-2xl border border-border bg-card p-12 text-center">
            <h2 className="font-display text-3xl">{config.emptyTitle}</h2>
            <p className="mx-auto mt-2 max-w-md text-muted-foreground">{config.emptyBody}</p>
            <Link href={config.primaryHref ?? "/admin/events"} className="nv-button mt-6">Open admin</Link>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.slice(0, 5).map((item) => <DiscoveryCard key={item.id} item={item} basePath={basePath} />)}
              <InlineAdCard />
              {items.slice(5).map((item) => <DiscoveryCard key={item.id} item={item} basePath={basePath} />)}
            </div>
            <InlineAdvertiseBanner />
          </>
        )}
      </section>
      <TemplateFooter />
    </main>
  );
}
