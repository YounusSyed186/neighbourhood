import { HOMEPAGE_SPONSORS } from "@/data/sponsors";


export const SponsorStrip = () => {
  // Duplicate list so the marquee loop is seamless
  const loop = [...HOMEPAGE_SPONSORS, ...HOMEPAGE_SPONSORS];

  return (
    <section
      aria-label="Proudly sponsored by"
      className="bg-nv-ink text-nv-paper border-y border-nv-paper/10"
    >
      <div className="container mx-auto py-3 sm:py-3.5 flex items-center gap-4 sm:gap-8">
        <p className="shrink-0 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">
          Proudly <span className="hidden sm:inline">sponsored </span>by
        </p>
        <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex gap-10 sm:gap-14 animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
            {loop.map((s, i) => (
              <a
                key={`${s.id}-${i}`}
                href={s.url ?? "#"}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="text-sm sm:text-base font-display tracking-tight text-nv-paper/80 hover:text-nv-paper transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
