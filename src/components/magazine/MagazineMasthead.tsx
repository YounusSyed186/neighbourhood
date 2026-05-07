import { Download, Share2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import cover from "@/assets/mag-cover-hero.webp";
import { mayEdition } from "@/data/magazine-may-2026";

export const MagazineMasthead = () => {
  return (
    <section className="relative bg-nv-ink text-nv-paper">
      <div className="bg-nv-red text-nv-paper pt-16">
        <div className="container mx-auto py-3 flex items-center justify-center gap-3 sm:gap-6 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-center">
          {mayEdition.suburbs.map((s, i) => (
            <span key={s} className="flex items-center gap-3 sm:gap-6">
              {i > 0 && <span className="text-nv-paper/50">•</span>}
              <span>{s}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container mx-auto pt-12 sm:pt-16 pb-16 sm:pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-paper/60 hover:text-nv-red-bright transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center mt-8">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <img
              src={cover}
              alt={`Neighbourhood Voice ${mayEdition.month} ${mayEdition.year} cover`}
              width={800}
              height={1100}
              className="w-full max-w-md mx-auto shadow-lift"
            />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">
              Edition #{String(mayEdition.editionNumber).padStart(2, "0")} · Digital
            </p>
            <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl tracking-tight text-balance leading-[0.95]">
              {mayEdition.month} <span className="text-nv-red-bright">{mayEdition.year}</span>
            </h1>
            <p className="mt-3 font-script text-3xl sm:text-4xl text-nv-paper/80 underline decoration-nv-red-bright decoration-2 underline-offset-4">
              {mayEdition.feature}
            </p>
            <p className="mt-5 text-nv-paper/70 text-lg max-w-xl text-pretty">
              {mayEdition.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contents"
                className="inline-flex items-center gap-2 bg-nv-red-bright text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors"
              >
                Jump to contents
              </a>
              <a
                href="#"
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
