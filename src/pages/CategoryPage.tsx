import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { CATEGORIES, type CategorySlug } from "@/data/categories";
import { listingsForCategory, TRADE_BUCKETS, bucketForTrade, type ListingItem } from "@/data/listings";
import { CategoryMasthead } from "@/components/category/CategoryMasthead";
import { CategoryFilters } from "@/components/category/CategoryFilters";
import { ListingCard } from "@/components/category/ListingCard";
import { ListingTable } from "@/components/category/ListingTable";
import { InlineAdvertiseBanner } from "@/components/category/InlineAdvertiseBanner";
import { ViewToggle, type ViewMode } from "@/components/category/ViewToggle";
import { TradeBuckets } from "@/components/category/TradeBuckets";
import NotFound from "./NotFound";

// Number of cards per row at the lg breakpoint (matches grid-cols-3)
const CARDS_PER_ROW = 3;
const BANNER_AFTER_ROWS = 2;

const Grid = ({
  items,
  context,
  withBanner = true,
}: {
  items: ListingItem[];
  context: CategorySlug;
  withBanner?: boolean;
}) => {
  if (items.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        No listings yet — check back soon.
      </p>
    );
  }

  const splitAt = CARDS_PER_ROW * BANNER_AFTER_ROWS;
  const showInlineBanner =
    withBanner && items.length > splitAt;
  const first = showInlineBanner ? items.slice(0, splitAt) : items;
  const rest = showInlineBanner ? items.slice(splitAt) : [];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {first.map((item) => (
          <ListingCard key={item.id} item={item} context={context} />
        ))}
      </div>
      {showInlineBanner && <InlineAdvertiseBanner />}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((item) => (
            <ListingCard key={item.id} item={item} context={context} />
          ))}
        </div>
      )}
      {withBanner && !showInlineBanner && <InlineAdvertiseBanner />}
    </>
  );
};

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
  const [view, setView] = useState<ViewMode>("grid");

  useEffect(() => {
    if (!category) return;
    document.title = `NV ${category.name} — Neighbourhood Voice`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", category.blurb);
    window.scrollTo({ top: 0 });
    setActiveSuburb(null);
    setKidsOnly(false);
    setView("grid");
  }, [category]);

  if (!category) return <NotFound />;

  const filtered = all.filter((l) => {
    if (activeSuburb && l.suburb !== activeSuburb) return false;
    if (kidsOnly && !l.tags?.includes("Kids")) return false;
    return true;
  });

  const isTradies = category.slug === "tradies";

  // Bucket tradies
  const buckets = isTradies
    ? TRADE_BUCKETS.map((b) => ({
        ...b,
        items: filtered.filter((l) => bucketForTrade(l.trade) === b.key),
      })).filter((b) => b.items.length > 0)
    : [];

  return (
    <main className="font-body bg-background text-foreground antialiased min-h-screen">
      <Header />
      <CategoryMasthead category={category} count={all.length} />
      <section className="container mx-auto py-8 sm:py-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <CategoryFilters
            suburbs={suburbs}
            activeSuburb={activeSuburb}
            onSuburbChange={setActiveSuburb}
            showKidsToggle={showKids}
            kidsOnly={kidsOnly}
            onKidsToggle={setKidsOnly}
          />
          <div className="py-6">
            <ViewToggle view={view} onChange={setView} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">
            No listings yet — check back soon.
          </p>
        ) : view === "table" ? (
          <>
            <ListingTable items={filtered} context={category.slug} />
            <InlineAdvertiseBanner />
          </>
        ) : isTradies ? (
          <div className="space-y-12">
            {buckets.map((b, idx) => (
              <div key={b.key}>
                <div className="mb-5 flex items-end justify-between gap-4 border-b border-border pb-2">
                  <h2 className="font-display text-2xl sm:text-3xl tracking-tight">
                    {b.label}
                  </h2>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {b.items.length} {b.items.length === 1 ? "listing" : "listings"}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {b.items.map((item) => (
                    <ListingCard key={item.id} item={item} context={category.slug} />
                  ))}
                </div>
                {/* Insert banner after the second bucket */}
                {idx === 1 && <InlineAdvertiseBanner />}
              </div>
            ))}
            {/* If fewer than 2 buckets shown, banner still goes at the end */}
            {buckets.length < 2 && <InlineAdvertiseBanner />}
          </div>
        ) : (
          <Grid items={filtered} context={category.slug} />
        )}
      </section>
      <Footer />
    </main>
  );
};

export default CategoryPage;
