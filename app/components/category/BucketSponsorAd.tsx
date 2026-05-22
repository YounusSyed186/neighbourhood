import { ArrowRight } from "lucide-react";
import type { Sponsor } from "@/data/sponsors";

interface Props {
  sponsor: Sponsor;
}

export const BucketSponsorAd = ({ sponsor }: Props) => {
  return (
    <section
      aria-label={`Sponsored by ${sponsor.name}`}
      className="my-6 overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="grid sm:grid-cols-5 items-stretch">
        {sponsor.imageUrl && (
          <div className="relative sm:col-span-2 h-44 sm:h-auto bg-muted">
            <img
              src={sponsor.imageUrl}
              alt={`${sponsor.name} advertisement`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        )}
        <div className="sm:col-span-3 p-6 sm:p-8 flex flex-col justify-center bg-inherit border border-nv-red shadow">
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
            Sponsored
          </span>
          <h3 className="mt-2 font-display text-2xl sm:text-3xl tracking-tight leading-tight">
            {sponsor.name}
          </h3>
          {sponsor.blurb && (
            <p className="mt-2 text-muted-foreground text-pretty max-w-xl">
              {sponsor.blurb}
            </p>
          )}
          {sponsor.url && (
            <a
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="mt-4 inline-flex w-fit items-center gap-2 bg-nv-red text-nv-paper px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-nv-ink transition-colors"
            >
              {sponsor.ctaLabel ?? "Learn more"} <ArrowRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
