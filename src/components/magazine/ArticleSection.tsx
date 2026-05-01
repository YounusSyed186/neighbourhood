import { ArrowUp, FileText } from "lucide-react";
import type { MagazineSection } from "@/data/magazine-may-2026";

type Props = {
  section: MagazineSection;
  onBackToContents: () => void;
};

export const ArticleSection = ({ section, onBackToContents }: Props) => {
  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-t border-nv-ink/10 bg-nv-paper"
    >
      <article className="container mx-auto py-16 sm:py-20 max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-nv-red" />
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
            {section.category} · No. {String(section.number).padStart(2, "0")}
          </span>
        </div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.05] text-nv-ink text-balance">
          {section.title}
        </h2>
        <p className="mt-5 text-lg text-nv-ink/75 text-pretty">{section.blurb}</p>

        <div className="mt-8 border border-nv-ink/10 bg-white p-6 sm:p-8">
          <p className="text-sm text-nv-ink/60">
            The full feature — including photography, tables and listings — appears on
            page {section.page} of the printed edition. We're rolling out the long-form
            digital articles section by section.
          </p>
          <a
            href="#"
            className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink hover:text-nv-red-bright transition-colors"
          >
            <FileText className="h-4 w-4" /> Read in the PDF (p. {section.page})
          </a>
        </div>

        <button
          type="button"
          onClick={onBackToContents}
          className="mt-10 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink/60 hover:text-nv-red-bright transition-colors"
        >
          <ArrowUp className="h-4 w-4" /> Back to contents
        </button>
      </article>
    </section>
  );
};
