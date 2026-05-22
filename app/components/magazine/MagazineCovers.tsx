import type { MagazineArticle, MagazineIssue } from "@/data/magazine";

const categoryColor: Record<string, string> = {
  Events: "text-nv-red-bright",
  Food: "text-nv-red",
  Community: "text-nv-red-bright",
  Property: "text-nv-red",
  Business: "text-nv-red-bright",
};

function colorFor(category: string) {
  return categoryColor[category] ?? "text-nv-red-bright";
}

function pageLabel(page: number, pageEnd?: number | null) {
  return pageEnd && pageEnd !== page ? `p.${page}-${pageEnd}` : `p.${page}`;
}

export const MagazineCovers = ({ issue, articles }: { issue: MagazineIssue; articles: MagazineArticle[] }) => {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
      {articles.map((s) => {
        const magazineImage = s.magazineImage ?? s.cover;

        return (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="group relative flex aspect-[3/4] w-full flex-col overflow-hidden border border-nv-ink/15 bg-nv-paper text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-nv-red-bright/60 hover:shadow-lift"
            >
              <span
                aria-hidden
                className="absolute bottom-0 left-0 top-0 z-10 w-1 origin-top scale-y-0 bg-nv-red-bright transition-transform duration-300 group-hover:scale-y-100"
              />

              {magazineImage ? (
                <>
                  <img
                    src={magazineImage}
                    alt={`${s.title} magazine page`}
                    loading="lazy"
                    width={1024}
                    height={1536}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-2 right-2 z-10 bg-nv-paper/90 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-nv-ink backdrop-blur-sm">
                    {pageLabel(s.page, s.pageEnd)}
                  </span>
                </>
              ) : (
                <>
                  <div className="px-4 pt-4">
                    <p className="text-center text-[8px] font-bold uppercase leading-tight tracking-[0.22em] text-nv-red sm:text-[9px]">
                      The Neighbourhood Voice
                    </p>
                    <div className="mt-2 h-px bg-nv-red/40" />
                  </div>

                  <div className="flex flex-1 items-center justify-center px-4 py-4">
                    <h3 className="text-center font-display text-lg leading-[1.05] tracking-tight text-nv-ink text-balance sm:text-xl lg:text-2xl">
                      {s.title}
                    </h3>
                  </div>

                  <div className="px-4 pb-4">
                    <div className="mb-3 h-px bg-nv-ink/15" />
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[9px] font-bold uppercase tracking-[0.18em] ${colorFor(s.category)}`}>
                        {s.category}
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-nv-ink/50">
                        {pageLabel(s.page, s.pageEnd)}
                      </span>
                    </div>
                    <p className="mt-1 text-center text-[9px] uppercase tracking-[0.18em] text-nv-ink/40">
                      {issue.month} {issue.year}
                      {issue.editionNumber ? ` · Issue ${String(issue.editionNumber).padStart(2, "0")}` : ""}
                    </p>
                  </div>
                </>
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
};
