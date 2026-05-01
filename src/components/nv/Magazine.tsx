import { ArrowRight, Download, Library, MessageCircle } from "lucide-react";
import cover from "@/assets/mag-cover-hero.jpg";
import may from "@/assets/mag-may.jpg";
import april from "@/assets/mag-april.jpg";
import march from "@/assets/mag-march.jpg";
import feb from "@/assets/mag-feb.jpg";

const past = [
  { month: "May", year: "2026", img: may },
  { month: "April", year: "2026", img: april },
  { month: "March", year: "2026", img: march },
  { month: "February", year: "2026", img: feb },
];

export const Magazine = () => {
  return (
    <section id="magazine" className="relative bg-nv-paper text-nv-ink overflow-hidden">
      {/* Top red banner — like the magazine cover. Pushed below the fixed header. */}
      <div className="bg-nv-red-deep text-nv-paper pt-16">
        <div className="container mx-auto py-3 flex items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-center">
          <span>Malabar</span>
          <span className="text-nv-paper/50">•</span>
          <span>Maroubra</span>
          <span className="text-nv-paper/50">•</span>
          <span>Little Bay &amp; Surrounds</span>
        </div>
      </div>

      <div className="container mx-auto pt-14 sm:pt-20 pb-20 sm:pb-28 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left — masthead */}
          <div className="lg:col-span-7 relative">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-nv-red mb-6">
              <span className="h-px w-8 bg-nv-red" />
              Community of Residents
            </div>

            <h1 className="font-display leading-[0.88] tracking-tight text-balance">
              <span className="block font-script font-semibold text-nv-ink/90 text-4xl sm:text-5xl -mb-1 sm:-mb-2 ml-1">
                The
              </span>
              <span className="block text-nv-red text-[14vw] sm:text-[11vw] lg:text-[4.75rem] xl:text-[5.75rem]">
                Neighbourhood
              </span>
              <span className="inline-flex items-baseline gap-3 text-nv-ink text-[14vw] sm:text-[11vw] lg:text-[4.75rem] xl:text-[5.75rem]">
                Voice
                <span className="inline-flex h-[0.65em] w-[0.8em] items-center justify-center rounded-full bg-nv-red translate-y-[-0.05em]">
                  <MessageCircle className="h-[55%] w-[55%] text-nv-paper" strokeWidth={2.5} />
                </span>
              </span>
            </h1>

            <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">May Edition</span>
              <span className="font-script text-3xl sm:text-4xl text-nv-ink/80 underline decoration-nv-red decoration-2 underline-offset-4">Little Bay</span>
            </div>

            <p className="mt-5 max-w-lg text-nv-ink/70 text-base sm:text-lg text-pretty">
              Your guide to local events, stories, businesses and community happenings — Sydney's most-loved neighbourhood magazine.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#" className="inline-flex items-center gap-2 rounded-none bg-nv-red text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red-deep transition-colors">
                Read this edition <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#" className="inline-flex items-center gap-2 rounded-none border-2 border-nv-ink text-nv-ink px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-ink hover:text-nv-paper transition-colors">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>
          </div>

          {/* Right — cover person */}
          <div className="lg:col-span-5 relative">
            <div className="relative">
              <div className="absolute -top-6 -right-4 sm:right-0 z-10 bg-nv-red text-nv-paper px-5 py-3 text-center shadow-lift rotate-3">
                <p className="font-display text-sm leading-none">FREE</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] mt-1.5">Local<br/>Magazine</p>
              </div>
              <img
                src={cover}
                alt="The Neighbourhood Voice — May edition cover"
                width={800}
                height={1100}
                className="relative w-full max-w-md mx-auto shadow-lift"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Past editions — cream strip */}
      <div className="bg-nv-cream border-t border-b border-nv-ink/10">
        <div className="container mx-auto py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">The Archive</p>
              <h3 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight text-nv-ink">
                Past <span className="text-nv-red">Editions</span>
              </h3>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-none bg-nv-ink text-nv-paper px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors self-start sm:self-auto"
            >
              <Library className="h-4 w-4" /> View all magazines <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {past.map((p) => (
              <a key={p.month} href="#" className="group block">
                <div className="overflow-hidden bg-nv-ink/5">
                  <img
                    src={p.img}
                    alt={`${p.month} ${p.year} edition cover`}
                    width={800}
                    height={1024}
                    loading="lazy"
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 font-display text-lg text-nv-ink">{p.month}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-nv-ink/50">{p.year}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
