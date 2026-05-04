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
import { BucketSponsorAd } from "@/components/category/BucketSponsorAd";
import { getCategorySponsor, getBucketSponsor } from "@/data/sponsors";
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
  const { slug, bucket } = useParams<{ slug: string; bucket?: string }>();
  const category = slug && (CATEGORIES as Record<string, typeof CATEGORIES[CategorySlug]>)[slug];

  const all = useMemo(
    () => (category ? listingsForCategory(category.slug) : []),
    [category]
  );

  const isTradies = category && category.slug === "tradies";
  const activeBucket = isTradies && bucket ? TRADE_BUCKETS.find((b) => b.key === bucket) : null;
  const showBucketIndex = isTradies && !bucket;

  // For tradie sub-pages, narrow the listing pool to that bucket
  const scoped = useMemo(() => {
    if (activeBucket) return all.filter((l) => bucketForTrade(l.trade) === activeBucket.key);
    return all;
  }, [all, activeBucket]);

  const suburbs = useMemo(
    () => Array.from(new Set(scoped.map((l) => l.suburb))).sort(),
    [scoped]
  );
  const showKids = category?.slug === "events" || category?.slug === "classes";

  const [activeSuburb, setActiveSuburb] = useState<string | null>(null);
  const [kidsOnly, setKidsOnly] = useState(false);
  const [view, setView] = useState<ViewMode>("grid");

  useEffect(() => {
    if (!category) return;
    const subTitle = activeBucket ? ` · ${activeBucket.label}` : "";
    document.title = `NV ${category.name}${subTitle} — Neighbourhood Voice`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", activeBucket?.blurb ?? category.blurb);
    window.scrollTo({ top: 0 });
    setActiveSuburb(null);
    setKidsOnly(false);
    setView("grid");
  }, [category, activeBucket]);

  if (!category) return <NotFound />;
  if (isTradies && bucket && !activeBucket) return <NotFound />;

  const filtered = scoped.filter((l) => {
    if (activeSuburb && l.suburb !== activeSuburb) return false;
    if (kidsOnly && !l.tags?.includes("Kids")) return false;
    return true;
  });

  return (
    <main className="font-body bg-background text-foreground antialiased min-h-screen">
      <Header />
      <CategoryMasthead
        category={category}
        count={scoped.length}
        sponsor={getCategorySponsor(category.slug)}
      />
      <section className="container mx-auto py-8 sm:py-10">
        {showBucketIndex ? (
          <>
            <div className="mb-8">
              <h2 className="font-display text-3xl sm:text-4xl tracking-tight">
                Browse by trade
              </h2>
              <p className="mt-2 text-muted-foreground max-w-2xl">
                Pick a service to see vetted local tradies in your neighbourhood.
              </p>
            </div>
            <TradeBuckets items={all} />
            <InlineAdvertiseBanner />
          </>
        ) : (
          <>
            {activeBucket && (
              <div className="mb-6">
                <Link
                  to="/c/tradies"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-nv-red transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  All trades
                </Link>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl tracking-tight">
                  {activeBucket.label}
                </h2>
                <p className="mt-1 text-muted-foreground max-w-2xl">
                  {activeBucket.blurb}
                </p>
              </div>
            )}

            {activeBucket && getBucketSponsor(activeBucket.key) && (
              <BucketSponsorAd sponsor={getBucketSponsor(activeBucket.key)!} />
            )}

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
            ) : (
              <Grid items={filtered} context={category.slug} />
            )}
          </>
        )}
      </section>
      <Footer />
    </main>
  );
};

export default CategoryPage;
