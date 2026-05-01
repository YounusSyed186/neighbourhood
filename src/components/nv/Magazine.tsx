import { ArrowRight, Download, Library } from "lucide-react";
import cover from "@/assets/mag-cover-hero.jpg";
import april from "@/assets/mag-april.jpg";
import march from "@/assets/mag-march.jpg";
import feb from "@/assets/mag-feb.jpg";

const past = [
  { month: "April", year: "2026", img: april },
  { month: "March", year: "2026", img: march },
  { month: "February", year: "2026", img: feb },
];

export const Magazine = () => {
  return (
    <section id="magazine" className="relative bg-nv-ink text-nv-paper overflow-hidden">
      {/* Top red banner — like the magazine cover. Pushed below the fixed header. */}
      <div className="bg-nv-red text-nv-paper pt-16">
        <div className="container mx-auto py-3 flex items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-center">
          <span>Malabar</span>
          <span className="text-nv-paper/50">•</span>
          <span>Maroubra</span>
          <span className="text-nv-paper/50">•</span>
          <span>Little Bay &amp; Surrounds</span>
        </div>
      </div>

      <div className="container mx-auto pt-16 sm:pt-20 pb-20 sm:pb-28 relative">
        {/* Hero masthead */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">
            <span className="h-px w-8 bg-nv-red-bright" />
            Sydney · Issue 47
            <span className="h-px w-8 bg-nv-red-bright" />
          </p>
          <h1 className="mt-5 font-display tracking-tight text-balance leading-[0.92]">
            <span className="block font-script font-semibold text-nv-paper/90 text-4xl sm:text-5xl -mb-1">
              The
            </span>
            <span className="block text-5xl sm:text-6xl md:text-7xl">
              <span className="text-nv-red-bright">Neighbourhood</span> <span className="text-nv-paper">Voice</span>
            </span>
          </h1>
          <p className="mt-6 mx-auto max-w-xl text-nv-paper/65 text-base sm:text-lg text-pretty">
            Sydney's local magazine — tradies, eats, parties, property, markets and the people behind every street corner.
          </p>
        </div>

        {/* Featured + past editions */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Cover */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -top-5 -right-3 sm:right-2 z-10 bg-nv-red-bright text-nv-paper px-5 py-3 text-center shadow-lift rotate-3">
                <p className="font-display text-sm leading-none">FREE</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] mt-1.5">Local<br/>Magazine</p>
              </div>
              <img
                src={cover}
                alt="Neighbourhood Voice May 2026 cover"
                width={800}
                height={1100}
                className="relative w-full max-w-md mx-auto shadow-lift transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">Current Edition</p>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl tracking-tight text-balance leading-[0.95]">
              May <span className="text-nv-red-bright">2026</span>
            </h2>
            <p className="mt-3 font-script text-3xl sm:text-4xl text-nv-paper/80 underline decoration-nv-red-bright decoration-2 underline-offset-4">
              Little Bay
            </p>
            <p className="mt-5 text-nv-paper/70 text-lg max-w-xl text-pretty">
              The autumn issue. New openings, the best long lunches, profiles of the
              tradies keeping our streets running, and a deep dive into the
              after-dark food markets.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-2 bg-nv-red-bright text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors">
                Read this edition <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 border-2 border-nv-paper/40 text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-paper hover:text-nv-ink hover:border-nv-paper transition-colors">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>

            {/* Past editions */}
            <div className="mt-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-5">Past Editions</p>
              <div className="grid grid-cols-3 gap-4">
                {past.map((p) => (
                  <a key={p.month} href="#" className="group block">
                    <div className="overflow-hidden bg-nv-paper/5">
                      <img
                        src={p.img}
                        alt={`${p.month} ${p.year} edition cover`}
                        width={800}
                        height={1024}
                        loading="lazy"
                        className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-display text-lg text-nv-paper">{p.month}</p>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-nv-paper/50">{p.year}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* View all CTA */}
        <div className="mt-20 sm:mt-24 flex flex-col items-center text-center">
          <span className="h-px w-16 bg-nv-paper/20 mb-8" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">The Archive</p>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight max-w-xl text-balance text-nv-paper">
            Every edition, ever printed.
          </h3>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 bg-nv-paper text-nv-ink px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red-bright hover:text-nv-paper transition-colors"
          >
            <Library className="h-4 w-4" /> View all magazines <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
