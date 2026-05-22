import { ArrowRight, Megaphone } from "lucide-react";

const scrollToContact = (e: React.MouseEvent) => {
  e.preventDefault();
  const el = document.getElementById("contact");
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: "smooth" });
  window.history.replaceState(null, "", "#contact");
};

export const Advertise = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-nv-paper">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-nv-red-bright text-nv-paper px-8 sm:px-14 py-14 sm:py-16">
          {/* Decorative wordmark */}
          <p
            aria-hidden
            className="pointer-events-none select-none absolute -bottom-6 -right-4 font-display text-[18vw] sm:text-[12vw] leading-none text-nv-paper/[0.08] whitespace-nowrap"
          >
            advertise.
          </p>

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-nv-paper/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em]">
                <Megaphone className="h-3.5 w-3.5" /> For local business
              </div>
              <h2 className="mt-5 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95] text-balance">
                Advertise with <span className="font-script">Neighbourhood Voice</span>
              </h2>
              <p className="mt-5 text-nv-paper/85 text-lg max-w-xl text-pretty">
                Reach thousands of locals every month — across our magazine, directory and
                weekly highlights. Made by neighbours, read by neighbours.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2 bg-nv-ink text-nv-paper px-7 py-4 text-sm font-bold uppercase tracking-wider hover:bg-nv-paper hover:text-nv-ink transition-colors"
              >
                Get in touch <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
