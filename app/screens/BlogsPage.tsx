"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { BLOG_POSTS } from "@/data/blogs";

const BlogsPage = () => {
  useEffect(() => {
    document.title = "The Journal — Neighbourhood Voice";
    const meta = document.querySelector('meta[name="description"]');
    const content =
      "Long reads, shortlists and features about the people, places and small obsessions of Sydney's neighbourhoods.";
    if (meta) meta.setAttribute("content", content);
  }, []);

  const featured = BLOG_POSTS.filter((p) => p.featured);
  const rest = BLOG_POSTS.filter((p) => !p.featured);

  return (
    <main className="font-body bg-background text-foreground antialiased">
      <Header />

      {/* Masthead */}
      <section className="border-b border-border bg-gradient-paper">
        <div className="container mx-auto py-16 sm:py-24">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-nv-red transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back home
          </Link>
          <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
            The journal
          </p>
          <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl tracking-tight text-balance leading-[0.95]">
            Stories from the{" "}
            <span className="font-script font-semibold text-nv-red">
              neighbourhood
            </span>
            .
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground text-pretty">
            Long reads, shortlists and quiet little features — the things our
            editors keep finding worth writing down.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="container mx-auto py-16">
          <div className="flex items-baseline gap-3 mb-8">
            <span className="h-px flex-1 bg-border" />
            <span className="font-script text-2xl text-nv-red">Featured</span>
            <span className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((p) => (
              <article
                key={p.slug}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-tile hover:border-accent/40 min-h-[300px]"
                style={{ transitionTimingFunction: "var(--ease-out-soft)" }}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-nv-red/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-nv-red">
                    {p.tag ?? "Featured"}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-all duration-500 group-hover:bg-ink group-hover:text-paper group-hover:border-ink group-hover:rotate-45">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
                <div className="mt-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    {p.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl tracking-tight text-balance leading-tight">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground text-pretty">
                    {p.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.author}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                    <span>{p.date}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {p.readTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* All */}
      <section className="container mx-auto pb-24">
        <div className="flex items-baseline gap-3 mb-8">
          <span className="h-px flex-1 bg-border" />
          <span className="font-script text-2xl text-nv-red">More reading</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="divide-y divide-border border-y border-border">
          {rest.map((p) => (
            <article
              key={p.slug}
              className="group grid grid-cols-1 md:grid-cols-[160px_1fr_auto] gap-6 py-8 items-start cursor-pointer"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-nv-red">
                  {p.category}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">{p.date}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl tracking-tight text-balance leading-tight group-hover:text-nv-red transition-colors">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground text-pretty max-w-3xl">
                  {p.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{p.author}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {p.readTime}
                  </span>
                </div>
              </div>
              <span className="hidden md:flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-500 group-hover:bg-ink group-hover:text-paper group-hover:border-ink group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default BlogsPage;
