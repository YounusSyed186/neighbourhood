import { Sparkles, Search, Send } from "lucide-react";
import ollieMascot from "@/assets/ollie-mascot.webp";
import { assetUrl } from "@/lib/assets";

export const Ollie = () => {
  const suggestions = [
    "Best brunch in Bondi this Sunday",
    "Find a sparkie near Newtown",
    "Kid-friendly events this weekend",
    "Open-house listings in the Inner West",
  ];

  return (
    <section id="ollie" className="relative py-20 sm:py-28">
      <div className="container mx-auto">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-nv-ink to-[hsl(358_55%_18%)] text-nv-paper shadow-lift">
          {/* decorative blobs */}
          <div aria-hidden className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-nv-red-bright/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-nv-red/20 blur-3xl" />

          <div className="relative grid gap-0 md:grid-cols-[1.4fr_1fr] md:items-stretch min-h-[520px]">
            {/* Left: content */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-paper/10 border border-nv-paper/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-nv-paper/80">
                  <Sparkles className="h-3.5 w-3.5 text-nv-red-bright" />
                  Coming soon
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nv-paper/50">
                  AI Concierge
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.95]">
                Meet <span className="text-nv-red-bright">Ollie</span>.
                <br />
                <span className="font-script font-semibold text-3xl sm:text-4xl md:text-5xl text-nv-paper/85">
                  Your neighbourhood, on demand.
                </span>
              </h2>

              <p className="mt-5 text-nv-paper/70 max-w-xl text-pretty">
                Ask anything local — eats, tradies, events, listings — and Ollie will line up the answers in seconds.
              </p>

              {/* Search bar */}
              <div className="mt-8 group relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-nv-red-bright/40 via-nv-red/30 to-nv-red-bright/40 blur-md opacity-60 transition-opacity duration-500 group-focus-within:opacity-90" aria-hidden />
                <div className="relative flex items-center gap-2 rounded-2xl border border-nv-paper/15 bg-nv-ink/80 backdrop-blur-md p-2 pl-5">
                  <Search className="h-5 w-5 text-nv-paper/50 shrink-0" />
                  <input
                    type="text"
                    disabled
                    placeholder="Ask Ollie… (e.g. ‘best Thai near me tonight’)"
                    className="flex-1 bg-transparent border-0 outline-none text-base text-nv-paper placeholder:text-nv-paper/40 py-2.5 disabled:cursor-not-allowed"
                    aria-label="Ask Ollie"
                  />
                  <div
                    aria-hidden
                    className="inline-flex items-center justify-center rounded-xl bg-nv-red-bright/90 text-nv-paper h-10 w-10 shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* suggestion chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-nv-paper/15 bg-nv-paper/5 px-3 py-1.5 text-xs text-nv-paper/70"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Ollie mascot integrated full-height */}
            <div className="relative hidden md:block">
              {/* warm radial glow behind him */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 60% 55%, hsl(358 60% 38% / 0.55) 0%, hsl(358 55% 22% / 0.3) 40%, transparent 75%)",
                }}
              />
              {/* floor glow */}
              <div aria-hidden className="absolute inset-x-8 bottom-6 h-24 rounded-[50%] bg-nv-red-bright/40 blur-3xl" />
              <img
                src={assetUrl(ollieMascot)}
                alt="Ollie, the Neighbourhood Voice concierge, waving"
                className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] [mask-image:linear-gradient(to_right,transparent_0%,black_18%,black_100%)]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
