import { ArrowUp, FileText } from "lucide-react";
import type { MagazineArticle } from "@/data/magazine";

type Props = {
  section: MagazineArticle;
  onBackToContents: () => void;
};

function contentParagraphs(content?: string | null) {
  if (!content) return [];
  return content
    .split(/\n{2,}|\n/)
    .map((line) => line.trim())
    .filter((line) => line && !/^(Magazine|Issue|Page(?: end)?|Category):/i.test(line));
}

function pageLabel(page: number, pageEnd?: number | null) {
  return pageEnd && pageEnd !== page ? `${page}-${pageEnd}` : String(page);
}

export const ArticleSection = ({ section, onBackToContents }: Props) => {
  const paragraphs = contentParagraphs(section.content);
  const magazineImage = section.magazineImage ?? section.cover;
  const cardImage = section.cardImage ?? section.image;
  const displayImage = magazineImage ?? cardImage;
  const hasMagazineImage = Boolean(magazineImage);

  return (
    <section
      id={section.id}
      className="scroll-mt-24 border-t border-nv-ink/10 bg-nv-paper"
    >
      <article className="container mx-auto py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-nv-red" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
              {section.category} · No. {String(section.number).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] lg:items-start">
            {displayImage && (
              <figure className="overflow-hidden border border-nv-ink/10 bg-white">
                <img
                  src={displayImage}
                  alt={section.title}
                  loading="lazy"
                  width={hasMagazineImage ? 1024 : 900}
                  height={hasMagazineImage ? 1536 : 520}
                  className={
                    hasMagazineImage
                      ? "aspect-[3/4] w-full bg-white object-contain"
                      : "aspect-[16/9] w-full object-cover"
                  }
                />
                <figcaption className="border-t border-nv-ink/10 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-nv-ink/45">
                  Printed edition p. {pageLabel(section.page, section.pageEnd)}
                </figcaption>
              </figure>
            )}

            <div className="min-w-0">
              <h2 className="font-display text-3xl leading-[1.05] tracking-tight text-nv-ink text-balance sm:text-4xl md:text-5xl">
                {section.title}
              </h2>
              <p className="mt-5 text-lg text-nv-ink/75 text-pretty">{section.blurb}</p>

              <div className="mt-8 border border-nv-ink/10 bg-white p-6 sm:p-8">
                {paragraphs.length ? (
                  <div className="space-y-4 text-sm leading-7 text-nv-ink/70">
                    {paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-nv-ink/60">
                    The full feature appears on page {pageLabel(section.page, section.pageEnd)} of the printed edition.
                  </p>
                )}
                <a
                  href="#"
                  className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink transition-colors hover:text-nv-red-bright"
                >
                  <FileText className="h-4 w-4" /> Read in the PDF (p. {pageLabel(section.page, section.pageEnd)})
                </a>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToContents}
            className="mt-10 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-nv-ink/60 transition-colors hover:text-nv-red-bright"
          >
            <ArrowUp className="h-4 w-4" /> Back to contents
          </button>
        </div>
      </article>
    </section>
  );
};
