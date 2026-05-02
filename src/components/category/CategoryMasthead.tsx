import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import type { CategoryDef } from "@/data/categories";

interface Props {
  category: CategoryDef;
  count: number;
}

export const CategoryMasthead = ({ category, count }: Props) => {
  return (
    <section className="border-b border-border bg-nv-paper">
      <div className="container mx-auto py-12 sm:py-16">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-nv-red transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">
          NV {category.group}
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[0.95] text-balance">
          {category.name}
        </h1>
        <p className="mt-2 font-script text-3xl text-nv-red">{category.tagline}</p>
        <p className="mt-5 max-w-2xl text-muted-foreground text-pretty">
          {category.blurb}
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          {count} {count === 1 ? "listing" : "listings"}
        </p>
      </div>
    </section>
  );
};
