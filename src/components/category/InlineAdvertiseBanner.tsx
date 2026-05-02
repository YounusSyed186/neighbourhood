import { ArrowRight, Megaphone } from "lucide-react";
import { Link } from "react-router-dom";

const goToContact = (e: React.MouseEvent) => {
  e.preventDefault();
  // navigate home then scroll
  window.location.href = "/#contact";
};

export const InlineAdvertiseBanner = () => {
  return (
    <div className="my-8 sm:my-10">
      <div className="relative overflow-hidden rounded-3xl bg-nv-red-bright text-nv-paper px-6 sm:px-12 py-10 sm:py-12">
        <p
          aria-hidden
          className="pointer-events-none select-none absolute -bottom-5 -right-3 font-display text-[16vw] sm:text-[10vw] leading-none text-nv-paper/[0.08] whitespace-nowrap"
        >
          advertise.
        </p>
        <div className="relative grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-nv-paper/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em]">
              <Megaphone className="h-3.5 w-3.5" /> For local business
            </div>
            <h3 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[0.95] text-balance">
              Get your business in front of locals
            </h3>
            <p className="mt-3 text-nv-paper/85 max-w-xl text-pretty">
              List with <span className="font-script">Neighbourhood Voice</span> — featured
              cards, magazine spots and weekly highlights.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/#contact"
              onClick={goToContact}
              className="inline-flex items-center gap-2 bg-nv-ink text-nv-paper px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-paper hover:text-nv-ink transition-colors"
            >
              Advertise with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
