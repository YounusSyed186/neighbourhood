import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, BookOpen } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";

export const Blogs = () => {
  const featured = BLOG_POSTS.filter((p) => p.featured).slice(0, 3);
  const [hero, ...rest] = featured;

  return (
    <section id="blogs" className="relative py-24 sm:py-32 bg-gradient-paper">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
              From the journal
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl tracking-tight text-balance leading-[0.95]">
              Stories from the{" "}
              <span className="font-script font-semibold text-nv-red text-5xl sm:text-6xl md:text-7xl">
                neighbourhood
              </span>
              .
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm text-pretty">
            Long reads, shortlists and quiet little features about the people, places
            and small obsessions that make Sydney feel local.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Hero blog */}
          {hero && (
            <Link
              to="/blogs"
              className="group lg:col-span-2 lg:row-span-2 relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-nv-ink text-paper p-8 sm:p-10 min-h-[420px] transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-nv-red/30 blur-3xl transition-all duration-700 group-hover:scale-110"
              />
              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper">
                  <BookOpen className="h-3.5 w-3.5" /> {hero.tag ?? "Featured"}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/30 text-paper transition-all duration-500 group-hover:bg-paper group-hover:text-nv-ink group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/60">
                  {hero.category}
                </p>
                <h3 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl tracking-tight text-balance leading-[1.05]">
                  {hero.title}
                </h3>
                <p className="mt-4 text-paper/75 text-pretty max-w-2xl">
                  {hero.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-paper/60">
                  <span>{hero.author}</span>
                  <span className="h-1 w-1 rounded-full bg-paper/40" />
                  <span>{hero.date}</span>
                  <span className="h-1 w-1 rounded-full bg-paper/40" />
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {hero.readTime}
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Side blogs */}
          {rest.map((p) => (
            <Link
              key={p.slug}
              to="/blogs"
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-tile hover:border-accent/40"
              style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-nv-red">
                  {p.tag ?? "Featured"}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-all duration-500 group-hover:bg-ink group-hover:text-paper group-hover:border-ink group-hover:rotate-45">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="mt-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  {p.category}
                </p>
                <h3 className="mt-2 font-display text-2xl tracking-tight text-balance leading-tight">
                  {p.title}
                </h3>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.date}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {p.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/blogs"
            className="group inline-flex items-center gap-2 rounded-full border border-nv-ink bg-nv-ink px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-500 hover:bg-nv-red hover:border-nv-red"
            style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
          >
            Read more from the journal
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
          </Link>
        </div>
      </div>
    </section>
  );
};
