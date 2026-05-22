"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Download, Library } from "lucide-react";
import Link from "next/link";
import type { HomeMagazineEdition } from "@/data/homeMagazine";

const ROTATE_MS = 5000;

export const Magazine = ({ editions: uploadedEditions }: { editions?: HomeMagazineEdition[] }) => {
  const editions = useMemo(() => uploadedEditions ?? [], [uploadedEditions]);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = editions[activeIndex];
  const past = useMemo(
    () => editions.filter((_, index) => index !== activeIndex),
    [activeIndex, editions],
  );

  useEffect(() => {
    if (editions.length <= 1) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % editions.length);
    }, ROTATE_MS);

    return () => window.clearInterval(timer);
  }, [editions.length]);

  useEffect(() => {
    if (activeIndex >= editions.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, editions.length]);

  if (!active) return null;

  return (
    <section id="magazine" className="relative bg-nv-ink text-nv-paper overflow-hidden">
      {/* Top red banner — like the magazine cover. */}
      <div className="bg-nv-red text-nv-paper">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 py-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] sm:gap-6 sm:text-xs sm:tracking-[0.22em]">
          <span>Malabar</span>
          <span className="text-nv-paper/50">•</span>
          <span>Maroubra</span>
          <span className="text-nv-paper/50">•</span>
          <span>Little Bay &amp; Surrounds</span>
        </div>
      </div>

      <div className="container mx-auto relative pb-20 pt-12 sm:pb-28 sm:pt-16">
        {/* Featured + past editions */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Cover */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <Link href={`/magazine/${active.slug}`} className="block relative group">
              <div className="absolute -top-5 -right-3 sm:right-2 z-10 bg-nv-red-bright text-nv-paper px-5 py-3 text-center shadow-lift rotate-3">
                <p className="font-display text-sm leading-none">FREE</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] mt-1.5">Local<br/>Magazine</p>
              </div>
              {active.img ? (
                <img
                  key={active.slug}
                  src={active.img}
                  alt={`Neighbourhood Voice ${active.month} ${active.year} cover`}
                  width={800}
                  height={1100}
                  fetchPriority="high"
                  decoding="async"
                  className="relative w-full max-w-md mx-auto shadow-lift transition-all duration-700 animate-in fade-in zoom-in-95 group-hover:-rotate-1 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="relative mx-auto flex aspect-[3/4] w-full max-w-md flex-col justify-between border border-nv-paper/20 bg-nv-paper p-8 text-nv-ink shadow-lift transition-all duration-700 group-hover:-rotate-1 group-hover:scale-[1.02]">
                  <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-nv-red">
                    The Neighbourhood Voice
                  </p>
                  <div className="text-center">
                    <p className="font-display text-6xl leading-none">{active.month}</p>
                    <p className="mt-2 text-sm font-bold uppercase tracking-[0.24em] text-nv-ink/50">{active.year}</p>
                  </div>
                  <p className="text-center font-script text-3xl text-nv-red">{active.feature}</p>
                </div>
              )}
            </Link>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">{active.label}</p>
            <h1 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl">
              {active.month} <span className="text-nv-red-bright">{active.year}</span>
            </h1>
            <p className="mt-3 font-script text-3xl sm:text-4xl text-nv-paper/80 underline decoration-nv-red-bright decoration-2 underline-offset-4">
              {active.feature}
            </p>
            <p className="mt-5 text-nv-paper/70 text-lg max-w-xl text-pretty">
              {active.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/magazine/${active.slug}#contents`} className="inline-flex min-h-11 items-center justify-center gap-2 bg-nv-red-bright px-5 py-3 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-red sm:px-7 sm:py-3.5">
                Read this edition <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={active.pdfUrl ?? "#"} className="inline-flex min-h-11 items-center justify-center gap-2 border-2 border-nv-paper/40 px-5 py-3 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:border-nv-paper hover:bg-nv-paper hover:text-nv-ink sm:px-7 sm:py-3.5">
                <Download className="h-4 w-4" /> Download PDF
              </a>
            </div>

            {editions.length > 1 && (
              <div className="mt-7 flex flex-wrap items-center gap-2" aria-label="Choose magazine edition">
                {editions.map((edition, index) => (
                  <button
                    key={edition.slug}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={index === activeIndex}
                    className={`h-2.5 rounded-full transition-all ${
                      index === activeIndex
                        ? "w-10 bg-nv-red-bright"
                        : "w-2.5 bg-nv-paper/30 hover:bg-nv-paper/60"
                    }`}
                  >
                    <span className="sr-only">
                      Show {edition.month} {edition.year}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Past editions */}
            {past.length > 0 && (
              <div className="mt-14">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 mb-5">More Editions</p>
                <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-3">
                  {past.map((p) => (
                    <button
                      key={p.slug}
                      type="button"
                      onClick={() => setActiveIndex(editions.findIndex((edition) => edition.slug === p.slug))}
                      className="group block text-left"
                    >
                      <div className="overflow-hidden bg-nv-paper/5">
                        {p.img ? (
                          <img
                            src={p.img}
                            alt={`${p.month} ${p.year} edition cover`}
                            width={800}
                            height={1024}
                            loading="lazy"
                            className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex aspect-[3/4] w-full items-center justify-center bg-nv-paper px-4 text-center font-display text-2xl leading-none text-nv-ink">
                            {p.month}
                          </div>
                        )}
                      </div>
                      <p className="mt-3 font-display text-lg text-nv-paper">{p.month}</p>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-nv-paper/50">{p.year}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* View all CTA */}
        <div className="mt-20 sm:mt-24 flex flex-col items-center text-center">
          <span className="h-px w-16 bg-nv-paper/20 mb-8" />
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">The Archive</p>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight max-w-xl text-balance text-nv-paper">
            Every edition, ever printed.
          </h3>
          <a
            href="/magazine"
            className="mt-6 inline-flex items-center gap-2 bg-nv-paper text-nv-ink px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red-bright hover:text-nv-paper transition-colors"
          >
            <Library className="h-4 w-4" /> View all magazines <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
