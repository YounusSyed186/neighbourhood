import { sections, mayEdition, type SectionCategory } from "@/data/magazine-may-2026";

const categoryColor: Record<SectionCategory, string> = {
  Events: "text-nv-red-bright",
  Food: "text-nv-red",
  Community: "text-nv-red-bright",
  Property: "text-nv-red",
  Business: "text-nv-red-bright",
};

export const MagazineCovers = () => {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
      {sections.map((s) => (
        <li key={s.id}>
          <button
            type="button"
            className="group relative w-full text-left bg-nv-paper border border-nv-ink/15 shadow-sm hover:shadow-lift hover:-translate-y-1 hover:border-nv-red-bright/60 transition-all duration-300 aspect-[3/4] flex flex-col overflow-hidden"
          >
            <span
              aria-hidden
              className="absolute left-0 top-0 bottom-0 w-1 bg-nv-red-bright scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300 z-10"
            />

            {s.cover ? (
              <>
                <img
                  src={s.cover}
                  alt={`${s.title} — magazine cover`}
                  loading="lazy"
                  width={1024}
                  height={1536}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 z-10 bg-nv-paper/90 backdrop-blur-sm text-nv-ink text-[9px] font-bold uppercase tracking-[0.18em] px-2 py-1">
                  p.{s.page}
                </span>
              </>
            ) : (
              <>
                {/* Masthead */}
                <div className="px-4 pt-4">
                  <p className="text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.22em] text-nv-red text-center leading-tight">
                    The Neighbourhood Voice
                  </p>
                  <div className="mt-2 h-px bg-nv-red/40" />
                </div>

                {/* Title */}
                <div className="flex-1 flex items-center justify-center px-4 py-4">
                  <h3 className="font-display text-lg sm:text-xl lg:text-2xl tracking-tight leading-[1.05] text-nv-ink text-center text-balance">
                    {s.title}
                  </h3>
                </div>

                {/* Footer */}
                <div className="px-4 pb-4">
                  <div className="h-px bg-nv-ink/15 mb-3" />
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[9px] font-bold uppercase tracking-[0.18em] ${categoryColor[s.category]}`}>
                      {s.category}
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">
                      p.{s.page}
                    </span>
                  </div>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-nv-ink/40 text-center">
                    {mayEdition.month} {mayEdition.year} · Issue {String(mayEdition.editionNumber).padStart(2, "0")}
                  </p>
                </div>
              </>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
};
