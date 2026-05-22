import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TRADE_BUCKETS, bucketForTrade, type ListingItem } from "@/data/listingTypes";
import plumbingImg from "@/assets/trades/plumbing.jpg";
import electricImg from "@/assets/trades/electric.jpg";
import paintingImg from "@/assets/trades/painting.jpg";
import buildingImg from "@/assets/trades/building.jpg";
import gardenImg from "@/assets/trades/garden.jpg";
import cleaningImg from "@/assets/trades/cleaning.jpg";
import otherImg from "@/assets/trades/other.jpg";
import { assetUrl } from "@/lib/assets";

const THUMBS: Record<string, string> = {
  plumbing: assetUrl(plumbingImg),
  electric: assetUrl(electricImg),
  painting: assetUrl(paintingImg),
  building: assetUrl(buildingImg),
  garden: assetUrl(gardenImg),
  cleaning: assetUrl(cleaningImg),
  other: assetUrl(otherImg),
};

interface Props {
  items: ListingItem[];
}

export const TradeBuckets = ({ items }: Props) => {
  const buckets = TRADE_BUCKETS.map((b) => ({
    ...b,
    count: items.filter((l) => bucketForTrade(l.trade) === b.key).length,
  }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {buckets.map((b) => (
        <Link
          key={b.key}
          href={`/c/tradies/${b.key}`}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile"
        >
          <div className="relative aspect-[16/9] overflow-hidden bg-muted">
            <img
              src={THUMBS[b.key]}
              alt={`${b.label} thumbnail`}
              loading="lazy"
              width={800}
              height={450}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute left-3 top-3 rounded-full bg-nv-paper/90 px-2.5 py-1 text-base" aria-hidden>
              {b.icon}
            </span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-2xl tracking-tight leading-tight">
              {b.label}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">
              {b.blurb}
            </p>
            <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
              <span>
                {b.count} {b.count === 1 ? "listing" : "listings"}
              </span>
              <span className="inline-flex items-center gap-1 text-nv-red font-bold group-hover:gap-2 transition-all">
                Browse <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};
