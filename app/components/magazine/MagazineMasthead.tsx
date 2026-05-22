import { Download, Share2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { MagazineIssue } from "@/data/magazine";

export const MagazineMasthead = ({ issue }: { issue: MagazineIssue }) => {
  return (
    <section className="relative bg-nv-ink text-nv-paper">
      <div className="bg-nv-red text-nv-paper">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-2 py-3 text-center text-[10px] font-bold uppercase tracking-[0.18em] sm:gap-6 sm:text-xs sm:tracking-[0.22em]">
          {issue.suburbs.map((s, i) => (
            <span key={s} className="flex items-center gap-3 sm:gap-6">
              {i > 0 && <span className="text-nv-paper/50">•</span>}
              <span>{s}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container mx-auto pb-16 pt-10 sm:pb-20 sm:pt-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 hover:text-nv-red-bright transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-8">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <img
              src={issue.coverImage}
              alt={`Neighbourhood Voice ${issue.month} ${issue.year} cover`}
              width={800}
              height={1100}
              className="w-full max-w-md mx-auto shadow-lift"
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">
              {issue.editionNumber ? `Edition #${String(issue.editionNumber).padStart(2, "0")} · ` : ""}Digital
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl">
              {issue.month} <span className="text-nv-red-bright">{issue.year}</span>
            </h1>
            <p className="mt-3 font-script text-3xl sm:text-4xl text-nv-paper/80 underline decoration-nv-red-bright decoration-2 underline-offset-4">
              {issue.feature}
            </p>
            <p className="mt-5 text-nv-paper/70 text-lg max-w-xl text-pretty">
              {issue.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contents"
                className="inline-flex items-center gap-2 bg-nv-red-bright text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors"
              >
                Jump to contents
              </a>
              <a
                href={issue.pdfUrl ?? "#contents"}
                className="inline-flex items-center gap-2 border-2 border-nv-paper/40 text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-paper hover:text-nv-ink hover:border-nv-paper transition-colors"
              >
                <Download className="h-4 w-4" /> Download PDF
              </a>
              <button
                type="button"
                className="inline-flex items-center gap-2 border-2 border-nv-paper/40 text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-paper hover:text-nv-ink hover:border-nv-paper transition-colors"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: document.title, url: window.location.href }).catch(() => {});
                  } else {
                    navigator.clipboard?.writeText(window.location.href);
                  }
                }}
              >
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
