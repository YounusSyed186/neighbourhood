import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { CATEGORIES, type CategorySlug } from "@/data/categories";
import { listingsForCategory, TRADE_BUCKETS, bucketForTrade, type ListingItem } from "@/data/listings";
import { CategoryMasthead } from "@/components/category/CategoryMasthead";
import { CategoryFilters } from "@/components/category/CategoryFilters";
import { PropertyFilters, type PropertyStatusFilter } from "@/components/category/PropertyFilters";
import { GenericFilters, type FilterDef } from "@/components/category/GenericFilters";
import { ListingCard } from "@/components/category/ListingCard";
import { ListingTable } from "@/components/category/ListingTable";
import { InlineAdvertiseBanner } from "@/components/category/InlineAdvertiseBanner";
import { InlineAdCard } from "@/components/category/InlineAdCard";
import { ViewToggle, type ViewMode } from "@/components/category/ViewToggle";
import { TradeBuckets } from "@/components/category/TradeBuckets";
import { BucketSponsorAd } from "@/components/category/BucketSponsorAd";
import { getCategorySponsor, getBucketSponsor } from "@/data/sponsors";
import NotFound from "./NotFound";

const CARDS_PER_ROW = 3;
const BANNER_AFTER_ROWS = 2;
const AD_AT = 5; // 6th card

const Grid = ({
  items,
  context,
  withBanner = true,
  adAt = -1,
}: {
  items: ListingItem[];
  context: CategorySlug;
  withBanner?: boolean;
  adAt?: number;
}) => {
  if (items.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        No listings yet — check back soon.
      </p>
    );
  }

  const splitAt = CARDS_PER_ROW * BANNER_AFTER_ROWS;
  const showInlineBanner = withBanner && items.length > splitAt;
  const first = showInlineBanner ? items.slice(0, splitAt) : items;
  const rest = showInlineBanner ? items.slice(splitAt) : [];

  const renderCards = (list: ListingItem[], offset: number) =>
    list.flatMap((item, i) => {
      const globalIdx = offset + i;
      if (adAt >= 0 && globalIdx === adAt) {
        return [
          <InlineAdCard key="ad-card" />,
          <ListingCard key={item.id} item={item} context={context} />,
        ];
      }
      return [<ListingCard key={item.id} item={item} context={context} />];
    });

  const appendAd = adAt >= 0 && adAt >= items.length;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {renderCards(first, 0)}
        {appendAd && rest.length === 0 && <InlineAdCard key="ad-card" />}
      </div>
      {showInlineBanner && <InlineAdvertiseBanner />}
      {rest.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {renderCards(rest, splitAt)}
          {appendAd && <InlineAdCard key="ad-card" />}
        </div>
      )}
      {withBanner && !showInlineBanner && <InlineAdvertiseBanner />}
    </>
  );
};

const parsePrice = (p?: string): number | null => {

// Parse a listing's free-text date and check whether it matches the "When" filter.
// Recurring strings ("Every Wed", "First Sun of month", "Last Fri of month") are
// always treated as upcoming and only match the "Recurring" bucket otherwise.
const MONTHS: Record<string, number> = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};
const parseListingDate = (s?: string): Date | null => {
  if (!s) return null;
  // Match the LAST "DD Mon YYYY" in the string (handles ranges like "Fri 12 – Sun 14 Jun 2026")
  const re = /(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})/g;
  let m: RegExpExecArray | null;
  let last: RegExpExecArray | null = null;
  while ((m = re.exec(s)) !== null) last = m;
  if (!last) return null;
  const month = MONTHS[last[2].slice(0, 3).toLowerCase()];
  if (month === undefined) return null;
  return new Date(Number(last[3]), month, Number(last[1]));
};
const isRecurring = (s?: string): boolean =>
  !!s && /^(every|first|second|third|fourth|last)\b/i.test(s.trim());

const matchesWhen = (date: string | undefined, bucket: string): boolean => {
  if (!date) return false;
  const recurring = isRecurring(date);
  if (bucket === "Recurring") return recurring;
  if (recurring) return bucket === "Upcoming";
  const d = parseListingDate(date);
  if (!d) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = (d.getTime() - today.getTime()) / 86400000;
  if (bucket === "Upcoming") return days >= 0;
  if (bucket === "This week") return days >= 0 && days <= 7;
  if (bucket === "This month") return days >= 0 && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  if (bucket === "Next 3 months") return days >= 0 && days <= 92;
  return true;
};

const _parsePriceUnused = (p?: string): number | null => {
  if (!p) return null;
  const m = p.replace(/,/g, "").match(/(\d+(?:\.\d+)?)\s*(m|k)?/i);
  if (!m) return null;
  let n = parseFloat(m[1]);
  if (m[2]?.toLowerCase() === "m") n *= 1_000_000;
  else if (m[2]?.toLowerCase() === "k") n *= 1_000;
  return n;
};

const uniq = (arr: (string | undefined)[]) =>
  Array.from(new Set(arr.filter((x): x is string => Boolean(x)))).sort();

// Build per-category dropdown filter definitions
const buildGenericFilters = (slug: CategorySlug, items: ListingItem[]): FilterDef[] => {
  switch (slug) {
    case "eats":
      return [
        { key: "cuisine", label: "Cuisine", options: uniq(items.map((i) => i.cuisine)), width: "w-[150px]" },
        { key: "priceRange", label: "Price", options: uniq(items.map((i) => i.priceRange)), width: "w-[120px]" },
      ];
    case "tradies":
      return [
        { key: "trade", label: "Trade", options: uniq(items.map((i) => i.trade)), width: "w-[170px]" },
        { key: "priceTransparency", label: "Pricing", options: uniq(items.map((i) => i.priceTransparency)), width: "w-[170px]" },
      ];
    case "wellness":
      return [
        { key: "classType", label: "Type", options: uniq(items.map((i) => i.classType)), width: "w-[140px]" },
      ];
    case "classes":
      return [
        { key: "classType", label: "Type", options: uniq(items.map((i) => i.classType)), width: "w-[140px]" },
        { key: "ageRange", label: "Ages", options: uniq(items.map((i) => i.ageRange)), width: "w-[130px]" },
      ];
    case "events":
    case "markets":
      return [
        { key: "eventCategory", label: "Category", options: uniq(items.map((i) => i.eventCategory)), width: "w-[170px]" },
        { key: "_when", label: "When", options: ["Upcoming", "This week", "This month", "Next 3 months", "Recurring"], width: "w-[160px]" },
      ];
    case "deals":
      return [];
    case "charities":
    case "playgrounds":
    default:
      return [];
  }
};

const CategoryPage = () => {
  const { slug, bucket } = useParams<{ slug: string; bucket?: string }>();
  const category = slug && (CATEGORIES as Record<string, typeof CATEGORIES[CategorySlug]>)[slug];

  const all = useMemo(
    () => (category ? listingsForCategory(category.slug) : []),
    [category]
  );

  const isTradies = category && category.slug === "tradies";
  const isProperty = category && category.slug === "property";
  const activeBucket = isTradies && bucket ? TRADE_BUCKETS.find((b) => b.key === bucket) : null;
  const showBucketIndex = isTradies && !bucket;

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

  // Property filters
  const [propStatus, setPropStatus] = useState<PropertyStatusFilter>("all");
  const [propBeds, setPropBeds] = useState<number | null>(null);
  const [propBaths, setPropBaths] = useState<number | null>(null);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [listedWithin, setListedWithin] = useState("any");

  // Generic dropdown filter values per slug
  const [genericValues, setGenericValues] = useState<Record<string, string>>({});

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
    setPropStatus("all");
    setPropBeds(null);
    setPropBaths(null);
    setPriceMin("");
    setPriceMax("");
    setListedWithin("any");
    setGenericValues({});
  }, [category, activeBucket]);

  const genericFilters = useMemo(
    () => (category ? buildGenericFilters(category.slug, scoped) : []),
    [category, scoped]
  );

  if (!category) return <NotFound />;
  if (isTradies && bucket && !activeBucket) return <NotFound />;

  const filtered = scoped.filter((l) => {
    if (activeSuburb && l.suburb !== activeSuburb) return false;
    if (kidsOnly && !l.tags?.includes("Kids")) return false;
    if (isProperty) {
      if (propStatus !== "all" && l.propertyStatus !== propStatus) return false;
      if (propBeds != null && (l.bedrooms ?? 0) < propBeds) return false;
      if (propBaths != null && (l.bathrooms ?? 0) < propBaths) return false;
      const n = parsePrice(l.price);
      if (priceMin && (n ?? 0) < Number(priceMin)) return false;
      if (priceMax && (n ?? Infinity) > Number(priceMax)) return false;
      if (listedWithin !== "any") {
        if (!l.listedDate) return false;
        const days = (Date.now() - new Date(l.listedDate).getTime()) / 86400000;
        if (days > Number(listedWithin)) return false;
      }
    }
    for (const f of genericFilters) {
      const v = genericValues[f.key];
      if (!v || v === "all") continue;
      if (f.key === "_when") {
        if (!matchesWhen(l.date, v)) return false;
        continue;
      }
      if ((l as unknown as Record<string, unknown>)[f.key] !== v) return false;
    }
    return true;
  });

  const adEnabled = !showBucketIndex;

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

            {isProperty ? (
              <PropertyFilters
                status={propStatus}
                onStatusChange={setPropStatus}
                beds={propBeds}
                onBedsChange={setPropBeds}
                baths={propBaths}
                onBathsChange={setPropBaths}
                priceMin={priceMin}
                priceMax={priceMax}
                onPriceMinChange={setPriceMin}
                onPriceMaxChange={setPriceMax}
                listedWithin={listedWithin}
                onListedWithinChange={setListedWithin}
              />
            ) : (
              <GenericFilters
                filters={genericFilters}
                values={genericValues}
                onChange={(k, v) => setGenericValues((prev) => ({ ...prev, [k]: v }))}
              />
            )}

            {filtered.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">
                No listings yet — check back soon.
              </p>
            ) : view === "table" ? (
              <>
                <ListingTable items={filtered} context={category.slug} showAdRow={adEnabled} />
                <InlineAdvertiseBanner />
              </>
            ) : (
              <Grid
                items={filtered}
                context={category.slug}
                adAt={adEnabled ? AD_AT : -1}
              />
            )}
          </>
        )}
      </section>
      <Footer />
    </main>
  );
};

export default CategoryPage;
