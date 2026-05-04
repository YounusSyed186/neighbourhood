import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { TRADE_BUCKETS, bucketForTrade, type ListingItem } from "@/data/listings";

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
          to={`/c/tradies/${b.key}`}
          className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 min-h-[180px] transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile"
        >
          <div>
            <div className="text-3xl mb-3" aria-hidden>
              {b.icon}
            </div>
            <h3 className="font-display text-2xl tracking-tight leading-tight">
              {b.label}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground text-pretty">
              {b.blurb}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <span>
              {b.count} {b.count === 1 ? "listing" : "listings"}
            </span>
            <span className="inline-flex items-center gap-1 text-nv-red font-bold group-hover:gap-2 transition-all">
              Browse <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};
