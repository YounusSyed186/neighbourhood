import "server-only";

import { createClient } from "@supabase/supabase-js";
import { CATEGORIES, CATEGORY_LIST, type CategoryDef, type CategorySlug } from "@/data/categories";
import type { ListingItem } from "@/data/listingTypes";
import type { Sponsor } from "@/data/sponsors";
import { getPublicSupabaseEnv } from "@/lib/env";
import type { Database, Json } from "@/lib/supabase/database.types";

type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
type SuburbRow = Database["public"]["Tables"]["suburbs"]["Row"];
type MerchantRow = Database["public"]["Tables"]["merchants"]["Row"];
type MerchantTagRow = Database["public"]["Tables"]["merchant_tags"]["Row"];
type SemanticTagRow = Database["public"]["Tables"]["semantic_tags"]["Row"];
type OfferRow = Database["public"]["Tables"]["offers"]["Row"];
type EventRow = Database["public"]["Tables"]["events"]["Row"];
type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];
type AdRow = Database["public"]["Tables"]["ads"]["Row"];

type DirectoryMaps = {
  categoriesById: Map<string, CategoryDef>;
  suburbsById: Map<string, SuburbRow>;
  tagsByMerchantId: Map<string, SemanticTagRow[]>;
  offersByMerchantId: Map<string, OfferRow[]>;
};

export type CategoryDirectoryData = {
  category: CategoryDef;
  listings: ListingItem[];
  categorySponsor?: Sponsor;
  bucketSponsors: Record<string, Sponsor>;
};

const CATEGORY_SLUGS = new Set<CategorySlug>(Object.keys(CATEGORIES) as CategorySlug[]);
const PROPERTY_STATUSES = new Set<ListingItem["propertyStatus"]>([
  "For sale",
  "For rent",
  "Sold",
  "Off-market",
]);

function createPublicClient() {
  const { url, anonKey } = getPublicSupabaseEnv();
  return createClient<Database>(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

async function rowsOrThrow<T>(
  label: string,
  request: PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<T[]> {
  const { data, error } = await request;
  if (error) throw new Error(`${label} read failed: ${error.message}`);
  return data ?? [];
}

function toCategorySlug(value: unknown): CategorySlug | undefined {
  return typeof value === "string" && CATEGORY_SLUGS.has(value as CategorySlug)
    ? (value as CategorySlug)
    : undefined;
}

function asRecord(value: Json | unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

function numberValue(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function stringArrayValue(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim().length > 0)
    : [];
}

function unique<T>(items: T[]): T[] {
  return Array.from(new Set(items));
}

function categoryFromRow(row: CategoryRow): CategoryDef | undefined {
  const slug = toCategorySlug(row.slug);
  if (!slug) return undefined;

  const fallback = CATEGORIES[slug];
  return {
    slug,
    name: row.name || fallback.name,
    group: row.group_name === "Discovery" ? "Discovery" : "Services",
    blurb: row.blurb || fallback.blurb,
    tagline: row.tagline || fallback.tagline,
    imageUrl: row.hero_image ?? fallback.imageUrl,
    navImageUrl: row.nav_image ?? row.hero_image ?? fallback.navImageUrl ?? fallback.imageUrl,
  };
}

function categoriesFromMetadata(
  metadata: Record<string, unknown>,
  fallbacks: (CategorySlug | undefined)[],
): CategorySlug[] {
  const fromMetadata = stringArrayValue(metadata.categories)
    .map(toCategorySlug)
    .filter((slug): slug is CategorySlug => Boolean(slug));

  return unique([...fromMetadata, ...fallbacks.filter((slug): slug is CategorySlug => Boolean(slug))]);
}

function tagValue(tags: SemanticTagRow[], type: string): string | undefined {
  return tags.find((tag) => tag.type === type)?.name;
}

function tagsOfType(tags: SemanticTagRow[], type: string): string[] {
  return tags.filter((tag) => tag.type === type).map((tag) => tag.name);
}

function propertyStatusValue(value: unknown): ListingItem["propertyStatus"] | undefined {
  return typeof value === "string" && PROPERTY_STATUSES.has(value as ListingItem["propertyStatus"])
    ? (value as ListingItem["propertyStatus"])
    : undefined;
}

function latestReviewValue(value: unknown): ListingItem["latestReview"] | undefined {
  const review = asRecord(value);
  const author = stringValue(review.author);
  const rating = numberValue(review.rating);
  const date = stringValue(review.date);
  const text = stringValue(review.text);

  if (!author || rating == null || !date || !text) return undefined;
  return { author, rating, date, text };
}

function instagramHandle(value: string | null): string | undefined {
  if (!value) return undefined;
  return value
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@?/, "@")
    .replace(/\/$/, "");
}

function isActiveWindow(startDate: string | null, endDate: string | null): boolean {
  const now = Date.now();
  if (startDate && Date.parse(startDate) > now) return false;
  if (endDate && Date.parse(endDate) < now) return false;
  return true;
}

function formatDate(iso: string | null): string | undefined {
  if (!iso) return undefined;
  return new Intl.DateTimeFormat("en-AU", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Australia/Sydney",
  }).format(new Date(iso));
}

function formatTime(iso: string | null): string | undefined {
  if (!iso) return undefined;
  return new Intl.DateTimeFormat("en-AU", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Australia/Sydney",
  }).format(new Date(iso));
}

function formatOfferExpiry(iso: string | null): string | undefined {
  if (!iso) return undefined;
  const date = new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Australia/Sydney",
  }).format(new Date(iso));
  return `Expires ${date}`;
}

function contentField(content: string | null, label: string): string | undefined {
  if (!content) return undefined;
  const match = content.match(new RegExp(`^${label}:\\s*(.+)$`, "im"));
  return match?.[1]?.trim();
}

function activeOffersForMerchant(offersByMerchantId: Map<string, OfferRow[]>, merchantId: string): OfferRow[] {
  return (offersByMerchantId.get(merchantId) ?? []).filter((offer) =>
    offer.approval_status === "approved" && isActiveWindow(offer.start_date, offer.expiry_date),
  );
}

function mapMerchant(row: MerchantRow, maps: DirectoryMaps): ListingItem {
  const metadata = asRecord(row.metadata_json);
  const tags = maps.tagsByMerchantId.get(row.id) ?? [];
  const primaryCategory = row.category_id ? maps.categoriesById.get(row.category_id)?.slug : undefined;
  const activeOffer = activeOffersForMerchant(maps.offersByMerchantId, row.id)[0];
  const offerMetadata = asRecord(activeOffer?.metadata_json);
  const categories = categoriesFromMetadata(metadata, [primaryCategory]);

  if (activeOffer && !categories.includes("deals")) {
    categories.push("deals");
  }

  return {
    id: row.slug,
    name: row.name,
    suburb: row.suburb_id ? maps.suburbsById.get(row.suburb_id)?.name ?? "Local" : "Local",
    categories,
    description: row.short_description ?? row.description ?? undefined,
    tags: stringArrayValue(metadata.tags).length ? stringArrayValue(metadata.tags) : tagsOfType(tags, "audience"),
    website: row.website_url ?? undefined,
    phone: row.phone ?? undefined,
    email: row.email ?? undefined,
    address: row.address ?? undefined,
    instagram: instagramHandle(row.instagram_url),
    cuisine: stringValue(metadata.cuisine) ?? tagValue(tags, "cuisine"),
    priceRange: stringValue(metadata.priceRange) ?? tagValue(tags, "price_position"),
    rating: numberValue(metadata.rating),
    googleReviewCount: numberValue(metadata.googleReviewCount),
    priceTransparency: stringValue(metadata.priceTransparency) ?? tagValue(tags, "service_signal"),
    latestReview: latestReviewValue(metadata.latestReview),
    trade: stringValue(metadata.trade) ?? tagValue(tags, "trade"),
    classType: stringValue(metadata.classType) ?? tagValue(tags, "class_type"),
    ageRange: stringValue(metadata.ageRange),
    eventCategory: stringValue(metadata.eventCategory),
    offer: activeOffer?.title ?? stringValue(metadata.offer),
    offerExpires: stringValue(offerMetadata.offerExpires) ?? stringValue(metadata.offerExpires) ?? formatOfferExpiry(activeOffer?.expiry_date ?? null),
    voucherUrl: stringValue(offerMetadata.voucherUrl) ?? stringValue(metadata.voucherUrl),
    voucherLabel: stringValue(offerMetadata.voucherLabel) ?? stringValue(metadata.voucherLabel),
    logoUrl: row.logo_url ?? undefined,
    imageUrl: row.hero_image_url ?? activeOffer?.featured_image ?? undefined,
  };
}

function mapEvent(row: EventRow, maps: DirectoryMaps): ListingItem {
  const metadata = asRecord(row.metadata_json);
  const fallbackCategory: CategorySlug = row.event_type?.toLowerCase().includes("market") ? "markets" : "events";
  const suburb = row.suburb_id ? maps.suburbsById.get(row.suburb_id)?.name ?? "Local" : "Local";

  return {
    id: row.slug,
    name: row.title,
    suburb,
    categories: categoriesFromMetadata(metadata, [fallbackCategory]),
    description: row.description?.split("\n")[0] ?? undefined,
    tags: stringArrayValue(metadata.tags),
    website: row.ticket_url ?? undefined,
    imageUrl: row.featured_image ?? undefined,
    date: stringValue(metadata.date) ?? formatDate(row.start_date),
    time: stringValue(metadata.time) ?? formatTime(row.start_date),
    venue: stringValue(metadata.venue) ?? suburb,
    eventCategory: stringValue(metadata.eventCategory) ?? row.event_type ?? undefined,
    offer: stringValue(metadata.offer),
    offerExpires: stringValue(metadata.offerExpires),
    voucherUrl: stringValue(metadata.voucherUrl),
    voucherLabel: stringValue(metadata.voucherLabel),
  };
}

function mapPropertyArticle(row: ArticleRow, maps: DirectoryMaps): ListingItem {
  const metadata = asRecord(row.metadata_json);
  const suburb = row.suburb_id ? maps.suburbsById.get(row.suburb_id)?.name ?? "Local" : "Local";
  const bedroomsFromContent = Number(contentField(row.content, "Bedrooms"));
  const bathroomsFromContent = Number(contentField(row.content, "Bathrooms"));
  const bedrooms = numberValue(metadata.bedrooms) ?? (Number.isFinite(bedroomsFromContent) && bedroomsFromContent > 0 ? bedroomsFromContent : undefined);
  const bathrooms = numberValue(metadata.bathrooms) ?? (Number.isFinite(bathroomsFromContent) && bathroomsFromContent > 0 ? bathroomsFromContent : undefined);

  return {
    id: row.slug.replace(/^property-/, ""),
    name: row.title,
    suburb,
    categories: categoriesFromMetadata(metadata, ["property"]),
    description: row.excerpt ?? undefined,
    imageUrl: row.featured_image ?? undefined,
    propertyStatus: propertyStatusValue(metadata.propertyStatus) ?? propertyStatusValue(contentField(row.content, "Status")),
    propertyType: stringValue(metadata.propertyType) ?? contentField(row.content, "Type"),
    price: stringValue(metadata.price) ?? contentField(row.content, "Price"),
    bedrooms,
    bathrooms,
    agent: stringValue(metadata.agent) ?? contentField(row.content, "Agent"),
    agency: stringValue(metadata.agency) ?? contentField(row.content, "Agency"),
    listedDate: stringValue(metadata.listedDate) ?? contentField(row.content, "Listed date") ?? row.published_at?.slice(0, 10),
  };
}

function mapSponsor(row: AdRow): Sponsor {
  const metadata = asRecord(row.metadata_json);
  const isBucketSponsor = row.placement.startsWith("tradies_bucket_");

  return {
    id: row.id,
    name: row.title,
    blurb: stringValue(metadata.blurb),
    logoUrl: isBucketSponsor ? stringValue(metadata.logoUrl) : row.image_url ?? stringValue(metadata.logoUrl),
    imageUrl: isBucketSponsor ? row.image_url ?? stringValue(metadata.imageUrl) : stringValue(metadata.imageUrl),
    url: row.target_url ?? undefined,
    ctaLabel: stringValue(metadata.ctaLabel),
  };
}

function buildMaps(
  categoryRows: CategoryRow[],
  suburbRows: SuburbRow[],
  merchantTags: MerchantTagRow[],
  semanticTags: SemanticTagRow[],
  offers: OfferRow[],
): DirectoryMaps {
  const categoriesById = new Map<string, CategoryDef>();
  for (const row of categoryRows) {
    const category = categoryFromRow(row);
    if (category) categoriesById.set(row.id, category);
  }

  const suburbsById = new Map(suburbRows.map((row) => [row.id, row]));
  const semanticTagsById = new Map(semanticTags.map((row) => [row.id, row]));
  const tagsByMerchantId = new Map<string, SemanticTagRow[]>();
  for (const row of merchantTags) {
    const tag = semanticTagsById.get(row.tag_id);
    if (!tag) continue;
    tagsByMerchantId.set(row.merchant_id, [...(tagsByMerchantId.get(row.merchant_id) ?? []), tag]);
  }

  const offersByMerchantId = new Map<string, OfferRow[]>();
  for (const offer of offers) {
    offersByMerchantId.set(offer.merchant_id, [...(offersByMerchantId.get(offer.merchant_id) ?? []), offer]);
  }

  return { categoriesById, suburbsById, tagsByMerchantId, offersByMerchantId };
}

function sortListings(slug: CategorySlug, listings: ListingItem[]): ListingItem[] {
  if (slug === "events" || slug === "markets") {
    return [...listings].sort((a, b) => (a.date ?? "").localeCompare(b.date ?? "") || a.name.localeCompare(b.name));
  }

  if (slug === "property") {
    return [...listings].sort((a, b) => (b.listedDate ?? "").localeCompare(a.listedDate ?? "") || a.name.localeCompare(b.name));
  }

  return [...listings].sort((a, b) => a.name.localeCompare(b.name));
}

function scopedListings(
  slug: CategorySlug,
  merchants: MerchantRow[],
  events: EventRow[],
  articles: ArticleRow[],
  maps: DirectoryMaps,
): ListingItem[] {
  if (slug === "events" || slug === "markets") {
    return sortListings(
      slug,
      events
        .filter((row) => row.approval_status === "approved")
        .map((row) => mapEvent(row, maps))
        .filter((listing) => listing.categories.includes(slug)),
    );
  }

  if (slug === "property") {
    return sortListings(
      slug,
      articles
        .filter((row) => row.article_type === "property_listing" && (!row.published_at || Date.parse(row.published_at) <= Date.now()))
        .map((row) => mapPropertyArticle(row, maps)),
    );
  }

  const merchantListings = merchants
    .filter((row) => row.approval_status === "approved")
    .map((row) => mapMerchant(row, maps));

  if (slug === "deals") {
    return sortListings(slug, merchantListings.filter((listing) => Boolean(listing.offer)));
  }

  return sortListings(slug, merchantListings.filter((listing) => listing.categories.includes(slug)));
}

function sponsorsByPlacement(ads: AdRow[]): Map<string, Sponsor> {
  const activeAds = ads.filter((row) => row.is_active && isActiveWindow(row.start_date, row.end_date));
  return new Map(activeAds.map((row) => [row.placement, mapSponsor(row)]));
}

export async function getCategoryDirectoryData(slug: string): Promise<CategoryDirectoryData | null> {
  const categorySlug = toCategorySlug(slug);
  if (!categorySlug) return null;

  const supabase = createPublicClient();
  const [
    categoryRows,
    suburbRows,
    merchantRows,
    merchantTagRows,
    semanticTagRows,
    offerRows,
    eventRows,
    articleRows,
    adRows,
  ] = await Promise.all([
    rowsOrThrow("categories", supabase.from("categories").select("*").order("sort_order")),
    rowsOrThrow("suburbs", supabase.from("suburbs").select("*").order("name")),
    rowsOrThrow("merchants", supabase.from("merchants").select("*").eq("approval_status", "approved").order("featured", { ascending: false }).order("name")),
    rowsOrThrow("merchant_tags", supabase.from("merchant_tags").select("*")),
    rowsOrThrow("semantic_tags", supabase.from("semantic_tags").select("*")),
    rowsOrThrow("offers", supabase.from("offers").select("*").eq("approval_status", "approved").order("created_at", { ascending: false })),
    rowsOrThrow("events", supabase.from("events").select("*").eq("approval_status", "approved").order("start_date", { ascending: true, nullsFirst: false })),
    rowsOrThrow("articles", supabase.from("articles").select("*").eq("article_type", "property_listing").order("published_at", { ascending: false, nullsFirst: false })),
    rowsOrThrow("ads", supabase.from("ads").select("*").eq("is_active", true)),
  ]);

  const categories = categoryRows
    .map(categoryFromRow)
    .filter((category): category is CategoryDef => Boolean(category));
  const category = categories.find((item) => item.slug === categorySlug) ?? CATEGORIES[categorySlug];
  if (!category) return null;

  const maps = buildMaps(categoryRows, suburbRows, merchantTagRows, semanticTagRows, offerRows);
  const placements = sponsorsByPlacement(adRows);

  const bucketSponsors: Record<string, Sponsor> = {};
  for (const [placement, sponsor] of placements) {
    if (!placement.startsWith("tradies_bucket_")) continue;
    bucketSponsors[placement.replace("tradies_bucket_", "")] = sponsor;
  }

  return {
    category,
    listings: scopedListings(categorySlug, merchantRows, eventRows, articleRows, maps),
    categorySponsor: placements.get(`category_${categorySlug}`),
    bucketSponsors,
  };
}

export async function getPublicCategoryBySlug(slug: string): Promise<CategoryDef | null> {
  const categorySlug = toCategorySlug(slug);
  if (!categorySlug) return null;

  const supabase = createPublicClient();
  const rows = await rowsOrThrow(
    "categories",
    supabase.from("categories").select("*").eq("slug", categorySlug).limit(1),
  );
  return rows[0] ? categoryFromRow(rows[0]) ?? CATEGORIES[categorySlug] : CATEGORIES[categorySlug] ?? null;
}

export async function getPublicCategoryStaticParams(): Promise<{ slug: CategorySlug }[]> {
  try {
    const supabase = createPublicClient();
    const rows = await rowsOrThrow(
      "categories",
      supabase.from("categories").select("slug").order("sort_order"),
    );
    const slugs = rows
      .map((row) => toCategorySlug(row.slug))
      .filter((slug): slug is CategorySlug => Boolean(slug));

    return slugs.length
      ? slugs.map((slug) => ({ slug }))
      : CATEGORY_LIST.map((category) => ({ slug: category.slug }));
  } catch {
    return CATEGORY_LIST.map((category) => ({ slug: category.slug }));
  }
}
