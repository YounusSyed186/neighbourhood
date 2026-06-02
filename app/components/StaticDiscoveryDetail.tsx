import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, ExternalLink, MapPin, Tags } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TemplateFooter } from "@/components/TemplateHome";
import type { DiscoveryConfig, DiscoveryItem } from "@/components/DiscoveryCategoryPage";
import { formatDateTime } from "@/lib/utils";

export function StaticDiscoveryDetail({
  config,
  items,
  slug,
  backHref
}: {
  config: DiscoveryConfig;
  items: DiscoveryItem[];
  slug: string;
  backHref: string;
}) {
  const item = items.find((entry) => entry.slug === slug);
  if (!item) notFound();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="bg-nv-ink pt-16 text-nv-paper">
        <div className="container mx-auto grid gap-10 py-14 lg:grid-cols-[1fr_420px] lg:items-center">
          <div>
            <Link href={backHref} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-nv-paper/60 hover:text-nv-red-bright">
              <ArrowLeft className="h-4 w-4" />
              Back to {config.name.toLowerCase()}
            </Link>
            <p className="mt-8 text-[11px] font-black uppercase tracking-[0.22em] text-nv-red-bright">{item.category ?? config.name}</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] text-balance sm:text-6xl">{item.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-nv-paper/70">{item.description}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-nv-paper/5 shadow-lift">
            {item.imageUrl ? <Image src={item.imageUrl} alt={item.name} fill className="object-cover" /> : <div className="h-full w-full bg-nv-red/20" />}
          </div>
        </div>
      </section>

      <section className="container mx-auto grid gap-6 py-10 lg:grid-cols-[1fr_340px]">
        <article className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <h2 className="font-display text-3xl">Details</h2>
          <div className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            {item.startsAt && <p className="flex gap-3"><CalendarDays className="h-5 w-5 text-nv-red" /><span>{formatDateTime(item.startsAt)}</span></p>}
            <p className="flex gap-3"><MapPin className="h-5 w-5 text-nv-red" /><span>{item.venueName ?? item.address ?? item.suburb ?? "Sydney"}</span></p>
            {item.tags && item.tags.length > 0 && <p className="flex gap-3"><Tags className="h-5 w-5 text-nv-red" /><span>{item.tags.join(", ")}</span></p>}
          </div>
          {item.offer && (
            <div className="mt-8 rounded-lg bg-nv-red/10 p-4 text-nv-red">
              <p className="font-bold">{item.offer}</p>
              {item.offerExpires && <p className="mt-1 text-sm opacity-75">{item.offerExpires}</p>}
            </div>
          )}
          {item.websiteUrl && (
            <Link href={item.websiteUrl} target="_blank" className="nv-button mt-8">
              Visit website <ExternalLink className="h-4 w-4" />
            </Link>
          )}
        </article>
        <aside className="rounded-2xl border border-border bg-card p-6 shadow-soft">
          <p className="nv-label">Section</p>
          <p className="mt-1 font-bold">{config.name}</p>
          <p className="nv-label mt-6">Suburb</p>
          <p className="mt-1 font-bold">{item.suburb ?? "Sydney"}</p>
        </aside>
      </section>
      <TemplateFooter />
    </main>
  );
}
