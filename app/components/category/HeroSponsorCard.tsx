import { ArrowUpRight } from "lucide-react";
import type { Sponsor } from "@/data/sponsors";
import { ListingLogo } from "@/components/category/ListingLogo";

interface Props {
  sponsor: Sponsor;
}

export const HeroSponsorCard = ({ sponsor }: Props) => {
  return (
    <aside
      aria-label={`Sponsored by ${sponsor.name}`}
      className="relative rounded-2xl border p-5 shadow-sm px-[40px] py-[40px] pr-[40px] border-inherit bg-red-950"
    >
      <span className="absolute top-3 right-3 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
        Sponsor
      </span>
      <div className="flex items-start gap-3">
        <ListingLogo name={sponsor.name} logoUrl={sponsor.logoUrl} size="md" />
        <div className="min-w-0">
          <p className="font-display text-xl tracking-tight leading-tight text-slate-50">
            {sponsor.name}
          </p>
          {sponsor.blurb && (
            <p className="mt-1 text-sm text-pretty text-slate-500">
              {sponsor.blurb}
            </p>
          )}
        </div>
      </div>
      {sponsor.url && (
        <a
          href={sponsor.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-nv-red hover:gap-2.5 transition-all"
        >
          {sponsor.ctaLabel ?? "Visit"} <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </aside>
  );
};
