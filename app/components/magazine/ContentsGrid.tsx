import { useState } from "react";
import { ArrowUpRight, CalendarDays, UtensilsCrossed, Users, Home, Store, LayoutGrid, BookOpen, FileText, type LucideIcon } from "lucide-react";
import type { MagazineIssue } from "@/data/magazine";
import { ArticleSection } from "./ArticleSection";
import { MagazineCovers } from "./MagazineCovers";

const categoryColor: Record<string, string> = {
  Events: "text-nv-red-bright",
  Food: "text-nv-red",
  Community: "text-nv-red-bright",
  Property: "text-nv-red",
  Business: "text-nv-red-bright",
};

const categoryIcon: Record<string, LucideIcon> = {
  Events: CalendarDays,
  Food: UtensilsCrossed,
  Community: Users,
  Property: Home,
  Business: Store,
};

type ViewMode = "cards" | "magazine";

function colorFor(category: string) {
  return categoryColor[category] ?? "text-nv-red-bright";
}

function iconFor(category: string) {
  return categoryIcon[category] ?? FileText;
}

function pageLabel(page: number, pageEnd?: number | null) {
  return pageEnd && pageEnd !== page ? `p.${page}-${pageEnd}` : `p.${page}`;
}

export const ContentsGrid = ({ issue }: { issue: MagazineIssue }) => {
  const [view, setView] = useState<ViewMode>("magazine");
  const sections = issue.articles;

  return (
    <>
      <section id="contents" className="bg-nv-paper text-nv-ink">
        <div className="container mx-auto py-20 sm:py-24">
          <div className="mb-10 flex flex-col gap-6 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Contents</p>
              <h2 className="mt-3 font-display text-4xl leading-[1] tracking-tight text-balance sm:text-5xl">
                Inside this <span className="text-nv-red">edition</span>
              </h2>
              <p className="mt-3 max-w-xs text-sm text-nv-ink/60">
                {sections.length} pieces in this issue.
              </p>
            </div>

            <div className="inline-flex items-stretch self-start border border-nv-ink/20 sm:self-auto">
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
                className={`inline-flex items-center gap-2 border-l border-nv-ink/20 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                  view === "magazine" ? "bg-nv-ink text-nv-paper" : "bg-transparent text-nv-ink/70 hover:text-nv-ink"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" /> Magazine
              </button>
            </div>
          </div>

          {sections.length === 0 ? (
            <p className="mt-10 border border-dashed border-nv-ink/20 bg-white p-8 text-center text-sm text-nv-ink/60">
              No articles have been connected to this edition yet.
            </p>
          ) : view === "magazine" ? (
            <MagazineCovers issue={issue} articles={sections} />
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {sections.map((s) => {
                const Icon = iconFor(s.category);
                const cardImage = s.cardImage ?? s.image;
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="group relative flex h-full min-h-[420px] w-full flex-col overflow-hidden border border-nv-ink/10 bg-white text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red-bright/60"
                    >
                      <span
                        aria-hidden
                        className="absolute bottom-0 left-0 top-0 z-10 w-1 origin-top scale-y-0 bg-nv-red-bright transition-transform duration-300 group-hover:scale-y-100"
                      />
                      {cardImage && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-nv-ink/5">
                          <img
                            src={cardImage}
                            alt={s.title}
                            loading="lazy"
                            width={800}
                            height={450}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] ${colorFor(s.category)}`}
                          >
                            <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
                            {s.category}
                          </span>
                          <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-nv-ink/40">
                            {String(s.number).padStart(2, "0")} · {pageLabel(s.page, s.pageEnd)}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl leading-[1.1] tracking-tight text-nv-ink sm:text-2xl">
                          {s.title}
                        </h3>
                        <p className="mt-3 flex-1 text-sm text-nv-ink/70 text-pretty">{s.blurb}</p>

                        <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink/60 transition-colors group-hover:text-nv-red-bright">
                          Read story
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      {sections.map((section) => (
        <ArticleSection
          key={section.id}
          section={section}
          onBackToContents={() => {
            document.getElementById("contents")?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      ))}
    </>
  );
};
