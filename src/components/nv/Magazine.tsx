import { ArrowRight, Download, Library } from "lucide-react";
import may from "@/assets/mag-may.jpg";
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
    <section id="magazine" className="relative pt-32 pb-24 sm:pt-36 sm:pb-32 bg-ink text-paper overflow-hidden">
      <div className="absolute inset-0 grain opacity-50" />
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-terracotta/20 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute top-20 -right-32 h-[26rem] w-[26rem] rounded-full bg-jacaranda/20 blur-3xl" />

      <div className="container mx-auto relative">
        {/* Hero masthead */}
        <div className="text-center max-w-5xl mx-auto mb-16 sm:mb-20 animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/80">
            <span className="h-1.5 w-1.5 rounded-full bg-ochre animate-pulse" />
            Sydney · Issue 47 · Out now
          </div>
          <h1 className="mt-6 font-display font-medium tracking-tight text-balance text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.95]">
            The <em className="text-ochre font-normal">Neighbourhood</em>
            <br />
            Voice.
          </h1>
          <p className="mt-7 mx-auto max-w-2xl text-paper/70 text-lg sm:text-xl text-pretty">
            Sydney's local magazine — tradies, eats, parties, property, markets,
            deals and the people behind every street corner.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Cover */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-warm opacity-30 blur-3xl group-hover:opacity-50 transition-opacity" />
              <img
                src={may}
                alt="Neighbourhood Voice May 2026 cover"
                width={800}
                height={1024}
                loading="lazy"
                className="relative w-full max-w-md mx-auto rounded-sm shadow-lift transition-transform duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ochre">Current Edition</p>
            <h2 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl font-medium tracking-tight text-balance">
              May <em className="text-ochre font-normal">2026</em>
            </h2>
            <p className="mt-5 text-paper/70 text-lg max-w-xl text-pretty">
              The autumn issue. New openings, the best long lunches, profiles of the
              tradies keeping our streets running, and a deep dive into the
              after-dark food markets.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-full bg-ochre text-ink px-6 py-3 text-sm font-semibold hover:bg-paper transition-colors">
                Read this edition <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-full border border-paper/30 px-6 py-3 text-sm font-semibold hover:bg-paper/10 transition-colors">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>

            {/* Past editions */}
            <div className="mt-14">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/60 mb-5">Past Editions</p>
              <div className="grid grid-cols-3 gap-4">
                {past.map((p) => (
                  <a key={p.month} href="#" className="group block">
                    <div className="overflow-hidden rounded-sm">
                      <img
                        src={p.img}
                        alt={`${p.month} ${p.year} edition cover`}
                        width={800}
                        height={1024}
                        loading="lazy"
                        className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-display text-lg">{p.month}</p>
                    <p className="text-xs text-paper/50">{p.year}</p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* View all CTA */}
        <div className="mt-20 sm:mt-24 flex flex-col items-center text-center">
          <span className="h-px w-16 bg-paper/20 mb-8" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-paper/60">The Archive</p>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight max-w-xl text-balance">
            Every edition, ever printed.
          </h3>
          <a
            href="#"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ochre text-ink px-7 py-3 text-sm font-semibold hover:bg-paper transition-colors"
          >
            <Library className="h-4 w-4" /> View all magazines <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
