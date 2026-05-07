import { useState } from "react";
import { ArrowUpRight, CalendarDays, UtensilsCrossed, Users, Home, Store, LayoutGrid, BookOpen, type LucideIcon } from "lucide-react";
import { sections, type SectionCategory } from "@/data/magazine-may-2026";
import { MagazineCovers } from "./MagazineCovers";

const categoryColor: Record<SectionCategory, string> = {
  Events: "text-nv-red-bright",
  Food: "text-nv-red",
  Community: "text-nv-red-bright",
  Property: "text-nv-red",
  Business: "text-nv-red-bright",
};

const categoryIcon: Record<SectionCategory, LucideIcon> = {
  Events: CalendarDays,
  Food: UtensilsCrossed,
  Community: Users,
  Property: Home,
  Business: Store,
};

type ViewMode = "cards" | "magazine";

export const ContentsGrid = () => {
  const [view, setView] = useState<ViewMode>("magazine");

  return (
    <section id="contents" className="bg-nv-paper text-nv-ink">
      <div className="container mx-auto py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Contents</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl tracking-tight text-balance leading-[1]">
              Inside this <span className="text-nv-red">edition</span>
            </h2>
            <p className="mt-3 text-sm text-nv-ink/60 max-w-xs">
              {sections.length} pieces in this issue.
            </p>
          </div>

          {/* View toggle */}
          <div className="inline-flex items-stretch border border-nv-ink/20 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setView("cards")}
              aria-pressed={view === "cards"}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                view === "cards" ? "bg-nv-ink text-nv-paper" : "bg-transparent text-nv-ink/70 hover:text-nv-ink"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Cards
            </button>
            <button
              type="button"
              onClick={() => setView("magazine")}
              aria-pressed={view === "magazine"}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors border-l border-nv-ink/20 ${
                view === "magazine" ? "bg-nv-ink text-nv-paper" : "bg-transparent text-nv-ink/70 hover:text-nv-ink"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" /> Magazine
            </button>
          </div>
        </div>

        {view === "magazine" ? (
          <MagazineCovers />
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {sections.map((s) => {
              const Icon = categoryIcon[s.category];
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className="group relative w-full text-left bg-white border border-nv-ink/10 hover:border-nv-red-bright/60 hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col overflow-hidden"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-0 bottom-0 w-1 bg-nv-red-bright scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300 z-10"
                    />
                    {s.image && (
                      <div className="relative w-full aspect-[16/9] overflow-hidden bg-nv-ink/5">
                        <img
                          src={s.image}
                          alt={s.title}
                          loading="lazy"
                          width={800}
                          height={450}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] ${categoryColor[s.category]}`}
                        >
                          <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                          {s.category}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-nv-ink/40">
                          {String(s.number).padStart(2, "0")} · p.{s.page}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl sm:text-2xl tracking-tight leading-[1.1] text-nv-ink">
                        {s.title}
                      </h3>
                      <p className="mt-3 text-sm text-nv-ink/70 text-pretty flex-1">{s.blurb}</p>

                      <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink/60 group-hover:text-nv-red-bright transition-colors">
                        Read story
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
