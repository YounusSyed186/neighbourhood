import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { MagazineMasthead } from "@/components/magazine/MagazineMasthead";
import { ContentsGrid } from "@/components/magazine/ContentsGrid";
import { ArticleSection } from "@/components/magazine/ArticleSection";
import { sections, mayEdition } from "@/data/magazine-may-2026";

const HEADER_OFFSET = 80;

const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
};

const ComingSoon = ({ slug }: { slug: string }) => (
  <main className="font-body bg-nv-paper text-nv-ink min-h-screen">
    <Header />
    <section className="container mx-auto pt-32 pb-24 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Archive</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl tracking-tight">
        This edition is coming soon
      </h1>
      <p className="mt-4 text-nv-ink/70 max-w-md mx-auto">
        We're still digitising <span className="font-semibold">{slug}</span>. In the meantime,
        the May 2026 issue is live.
      </p>
      <Link
        to="/magazine/may-2026"
        className="mt-8 inline-flex items-center gap-2 bg-nv-ink text-nv-paper px-7 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red-bright transition-colors"
      >
        Read May 2026
      </Link>
    </section>
    <Footer />
  </main>
);

const MagazinePage = () => {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    if (slug !== mayEdition.slug) return;
    document.title = `${mayEdition.month} ${mayEdition.year} · The Neighbourhood Voice`;
    const meta = document.querySelector('meta[name="description"]');
    const content = `Read the ${mayEdition.month} ${mayEdition.year} edition of The Neighbourhood Voice — local events, food, community stories and property in Malabar, Maroubra and Little Bay.`;
    if (meta) meta.setAttribute("content", content);

    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      setTimeout(() => scrollToId(id), 80);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [slug]);

  if (slug !== mayEdition.slug) {
    return <ComingSoon slug={slug ?? ""} />;
  }

  const handleBackToContents = () => scrollToId("contents");

  return (
    <main className="font-body bg-nv-paper text-nv-ink antialiased">
      <Header />
      <MagazineMasthead />
      <ContentsGrid onJump={scrollToId} />
      {sections.map((s) => (
        <ArticleSection key={s.id} section={s} onBackToContents={handleBackToContents} />
      ))}
      <Footer />
    </main>
  );
};

export default MagazinePage;
