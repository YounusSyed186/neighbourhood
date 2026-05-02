import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { CATEGORIES, type CategorySlug } from "@/data/categories";
import { listingsForCategory } from "@/data/listings";
import { CategoryMasthead } from "@/components/category/CategoryMasthead";
import { CategoryFilters } from "@/components/category/CategoryFilters";
import { ListingCard } from "@/components/category/ListingCard";
import NotFound from "./NotFound";

const CategoryPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = slug && (CATEGORIES as Record<string, typeof CATEGORIES[CategorySlug]>)[slug];

  const all = useMemo(
    () => (category ? listingsForCategory(category.slug) : []),
    [category]
  );
  const suburbs = useMemo(
    () => Array.from(new Set(all.map((l) => l.suburb))).sort(),
    [all]
  );
  const showKids = category?.slug === "events" || category?.slug === "classes";

  const [activeSuburb, setActiveSuburb] = useState<string | null>(null);
  const [kidsOnly, setKidsOnly] = useState(false);

  useEffect(() => {
    if (!category) return;
    document.title = `NV ${category.name} — Neighbourhood Voice`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", category.blurb);
    window.scrollTo({ top: 0 });
    setActiveSuburb(null);
    setKidsOnly(false);
  }, [category]);

  if (!category) return <NotFound />;

  const filtered = all.filter((l) => {
    if (activeSuburb && l.suburb !== activeSuburb) return false;
    if (kidsOnly && !l.tags?.includes("Kids")) return false;
    return true;
  });

  return (
    <main className="font-body bg-background text-foreground antialiased min-h-screen">
      <Header />
      <CategoryMasthead category={category} count={all.length} />
      <section className="container mx-auto py-8 sm:py-10">
        <CategoryFilters
          suburbs={suburbs}
          activeSuburb={activeSuburb}
          onSuburbChange={setActiveSuburb}
          showKidsToggle={showKids}
          kidsOnly={kidsOnly}
          onKidsToggle={setKidsOnly}
        />
        {filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No listings yet — check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <ListingCard key={item.id} item={item} context={category.slug} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </main>
  );
};

export default CategoryPage;
