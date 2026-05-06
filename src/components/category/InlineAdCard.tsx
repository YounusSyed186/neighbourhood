import { ArrowRight, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";

export const InlineAdCard = () => {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-nv-red/30 bg-nv-red text-nv-paper transition-all duration-300 hover:-translate-y-0.5 hover:shadow-tile">
      <p
        aria-hidden
        className="pointer-events-none select-none absolute -bottom-3 -right-2 font-display text-[7rem] leading-none text-nv-paper/10 whitespace-nowrap"
      >
        ad.
      </p>
      <div className="relative flex flex-1 flex-col p-6">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-nv-paper/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]">
          <Megaphone className="h-3 w-3" /> Sponsored
        </span>
        <h3 className="mt-3 font-display text-2xl tracking-tight leading-tight">
          List your property here
        </h3>
        <p className="mt-2 text-sm text-nv-paper/85 text-pretty">
          Reach engaged local buyers and renters across the eastern beaches with a featured
          property spot in the Neighbourhood Voice.
        </p>
        <div className="mt-auto pt-6">
          <Link
            to="/#contact"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "/#contact";
            }}
            className="inline-flex items-center gap-2 rounded-md bg-nv-ink px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-paper hover:text-nv-ink"
          >
            Advertise with us <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export const InlineAdTableRow = ({ colSpan }: { colSpan: number }) => {
  return (
    <tr className="border-b bg-nv-red/5">
      <td colSpan={colSpan} className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-nv-red/20 bg-nv-red/10 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-nv-paper">
              <Megaphone className="h-3 w-3" /> Sponsored
            </span>
            <div>
              <p className="font-semibold text-foreground">List your property here</p>
              <p className="text-xs text-muted-foreground">
                Reach local buyers and renters with a featured property spot.
              </p>
            </div>
          </div>
          <Link
            to="/#contact"
            onClick={(e) => {
              e.preventDefault();
              window.location.href = "/#contact";
            }}
            className="inline-flex items-center gap-2 rounded-md bg-nv-red px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-nv-paper hover:bg-nv-ink"
          >
            Advertise <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </td>
    </tr>
  );
};
