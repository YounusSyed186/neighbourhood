import "server-only";

import { createClient } from "@supabase/supabase-js";
import { CATEGORIES, CATEGORY_LIST, type CategoryDef, type CategorySlug } from "@/data/categories";
import type { HomeMagazineEdition } from "@/data/homeMagazine";
import { getPublicSupabaseEnv } from "@/lib/env";
import type { Database, Json } from "@/lib/supabase/database.types";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function createPublicClient() {
  const { url, anonKey } = getPublicSupabaseEnv();
  return createClient<Database>(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function asRecord(value: Json | undefined): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

function toCategorySlug(value: unknown): CategorySlug | undefined {
  return typeof value === "string" && value in CATEGORIES ? (value as CategorySlug) : undefined;
}

function categoryFromRow(row: Database["public"]["Tables"]["categories"]["Row"]): CategoryDef | undefined {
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

export async function getHomeCategories(): Promise<CategoryDef[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("group_name")
    .order("sort_order");

  if (error || !data?.length) {
    return CATEGORY_LIST;
  }

  const categories = data
    .map(categoryFromRow)
    .filter((category): category is CategoryDef => Boolean(category));

  return categories.length ? categories : CATEGORY_LIST;
}

export async function getHomeMagazineEditions(): Promise<HomeMagazineEdition[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("magazine_editions")
    .select("*")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .order("year", { ascending: false })
    .order("month", { ascending: false })
    .limit(12);

  if (error || !data) {
    return [];
  }

  return data.map((edition, index): HomeMagazineEdition => {
    const metadata = asRecord(edition.metadata_json);
    const month = MONTH_NAMES[edition.month - 1] ?? edition.title;
    const coverImage = stringValue(edition.cover_image) ?? "";

    return {
      id: edition.id,
      month,
      year: String(edition.year),
      img: coverImage,
      slug: edition.slug,
      feature: stringValue(metadata.feature) ?? "Neighbourhood Voice",
      label: stringValue(metadata.label) ?? (index === 0 ? "Latest Magazine" : "Archive Pick"),
      description:
        stringValue(metadata.description) ??
        `Read the ${month} ${edition.year} edition of The Neighbourhood Voice.`,
      pdfUrl: stringValue(metadata.pdfUrl),
    };
  });
}
