import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Footer } from "@/components/nv/Footer";
import { Header } from "@/components/nv/Header";
import { getHomeMagazineEditions } from "@/lib/homepage";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Magazine Archive",
  description: "Browse every digital edition of The Neighbourhood Voice.",
};

export default async function MagazineArchiveRoute() {
  const editions = await getHomeMagazineEditions();

  return (
    <main className="min-h-screen bg-nv-paper font-body text-nv-ink antialiased">
      <Header />
      <section className="border-b border-nv-ink/10 bg-nv-ink text-nv-paper">
        <div className="container mx-auto py-12 sm:py-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">
            Magazine Archive
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
            <div>
              <h1 className="font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl">
                Every digital edition.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-nv-paper/70">
                Local stories, guides, events, food notes and property snapshots from The Neighbourhood Voice.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-md border border-nv-paper/10 bg-nv-paper/5 p-4">
              <BookOpen className="h-5 w-5 text-nv-red-bright" />
              <p className="text-sm font-semibold text-nv-paper/80">
                {editions.length} {editions.length === 1 ? "edition" : "editions"} available
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto py-12 sm:py-16">
        {editions.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {editions.map((edition) => (
              <Link
                key={edition.slug}
                href={`/magazine/${edition.slug}`}
                className="group block overflow-hidden border border-nv-ink/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-nv-red-bright/60 hover:shadow-lift"
              >
                <div className="aspect-[3/4] overflow-hidden bg-nv-ink/5">
                  {edition.img ? (
                    <img
                      src={edition.img}
                      alt={`Neighbourhood Voice ${edition.month} ${edition.year} cover`}
                      width={800}
                      height={1100}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-white px-5 text-center font-display text-3xl text-nv-ink">
                      {edition.month}
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-nv-red">
                    {edition.label}
                  </p>
                  <h2 className="mt-2 font-display text-3xl leading-none tracking-tight">
                    {edition.month} <span className="text-nv-red">{edition.year}</span>
                  </h2>
                  <p className="mt-2 font-script text-2xl text-nv-ink/70">{edition.feature}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-nv-ink/65">{edition.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink transition-colors group-hover:text-nv-red">
                    Read edition <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-md border border-dashed border-nv-ink/20 bg-white p-8 text-center text-sm text-nv-ink/60">
            No published magazine editions are in the database yet.
          </p>
        )}
      </section>
      <Footer />
    </main>
  );
}
