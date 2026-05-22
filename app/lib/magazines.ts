import "server-only";

import { createClient } from "@supabase/supabase-js";
import heroCover from "@/assets/mag-cover-hero.webp";
import type { MagazineArticle, MagazineIssue } from "@/data/magazine";
import { mayEdition, sections } from "@/data/magazine-may-2026";
import { assetUrl } from "@/lib/assets";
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

type SupabaseError = { code?: string; message?: string } | null;
type EditionRow = Database["public"]["Tables"]["magazine_editions"]["Row"];
type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];

type LegacyEditionRow = Omit<EditionRow, "metadata_json"> & {
  metadata_json?: Json;
};

type MagazineArticleDbColumns =
  | "magazine_edition_id"
  | "magazine_page"
  | "magazine_page_end"
  | "magazine_section_number"
  | "card_image"
  | "magazine_image";

type LegacyArticleRow = Omit<ArticleRow, MagazineArticleDbColumns> & Partial<Pick<ArticleRow, MagazineArticleDbColumns>>;

function createPublicClient() {
  const { url, anonKey } = getPublicSupabaseEnv();
  return createClient<Database>(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function isMissingColumn(error: SupabaseError, column: string) {
  if (!error) return false;
  return error.code === "42703" || Boolean(error.message?.toLowerCase().includes(column.toLowerCase()));
}

function asRecord(value: Json | undefined): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function stringValue(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

function numberValue(value: unknown): number | undefined {
  const number = typeof value === "number" ? value : Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function stringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const values = value.filter((item): item is string => typeof item === "string" && Boolean(item.trim()));
  return values.length ? values : undefined;
}

function httpUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined;

  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? value : undefined;
  } catch {
    return undefined;
  }
}

function parseContentValue(content: string | null | undefined, label: string) {
  if (!content) return undefined;
  const match = content.match(new RegExp(`${label}:\\s*([^\\n]+)`, "i"));
  return match?.[1]?.trim();
}

function fallbackIssue(slug: string): MagazineIssue | null {
  if (slug !== mayEdition.slug) return null;

  return {
    slug: mayEdition.slug,
    title: `${mayEdition.month} ${mayEdition.year}`,
    month: mayEdition.month,
    year: mayEdition.year,
    editionNumber: mayEdition.editionNumber,
    feature: mayEdition.feature,
    description: mayEdition.description,
    suburbs: mayEdition.suburbs,
    coverImage: assetUrl(heroCover),
    articles: sections.map((section): MagazineArticle => ({
      id: section.id,
      slug: `magazine-${mayEdition.slug}-${section.id}`,
      number: section.number,
      category: section.category,
      title: section.title,
      blurb: section.blurb,
      page: section.page,
      pageEnd: null,
      cardImage: section.image,
      magazineImage: section.cover,
      image: section.image,
      cover: section.cover,
    })),
  };
}

async function getPublishedEdition(slug: string): Promise<LegacyEditionRow | null> {
  const supabase = createPublicClient();
  const now = new Date().toISOString();
  const selectWithMetadata = "*, metadata_json";

  const result = await supabase
    .from("magazine_editions")
    .select(selectWithMetadata)
    .eq("slug", slug)
    .not("published_at", "is", null)
    .lte("published_at", now)
    .maybeSingle();

  if (!result.error) return result.data as LegacyEditionRow | null;

  if (!isMissingColumn(result.error, "metadata_json")) {
    return null;
  }

  const fallback = await supabase
    .from("magazine_editions")
    .select("id,title,slug,cover_image,month,year,published_at,created_at,updated_at")
    .eq("slug", slug)
    .not("published_at", "is", null)
    .lte("published_at", now)
    .maybeSingle();

  return (fallback.data as LegacyEditionRow | null) ?? null;
}

async function getMagazineArticles(edition: LegacyEditionRow): Promise<MagazineArticle[]> {
  const supabase = createPublicClient();
  const now = new Date().toISOString();
  const selectWithMagazineColumns =
    "id,title,slug,excerpt,content,featured_image,card_image,magazine_image,article_type,metadata_json,magazine_edition_id,magazine_page,magazine_page_end,magazine_section_number,published_at,created_at,updated_at";

  const connected = await supabase
    .from("articles")
    .select(selectWithMagazineColumns)
    .eq("magazine_edition_id", edition.id)
    .not("published_at", "is", null)
    .lte("published_at", now)
    .order("magazine_section_number", { ascending: true, nullsFirst: false })
    .order("magazine_page", { ascending: true, nullsFirst: false });

  if (!connected.error && connected.data?.length) {
    return connected.data.map((article, index) => mapArticle(article as LegacyArticleRow, edition.slug, index));
  }

  if (
    connected.error &&
    !isMissingColumn(connected.error, "magazine_edition_id") &&
    !isMissingColumn(connected.error, "magazine_page") &&
    !isMissingColumn(connected.error, "magazine_page_end") &&
    !isMissingColumn(connected.error, "card_image") &&
    !isMissingColumn(connected.error, "magazine_image") &&
    !isMissingColumn(connected.error, "magazine_section_number")
  ) {
    return [];
  }

  const legacy = await supabase
    .from("articles")
    .select("id,title,slug,excerpt,content,featured_image,article_type,metadata_json,published_at,created_at,updated_at")
    .eq("article_type", "magazine_section")
    .like("slug", `magazine-${edition.slug}-%`)
    .not("published_at", "is", null)
    .lte("published_at", now)
    .order("created_at", { ascending: true });

  return (legacy.data ?? [])
    .map((article, index) => mapArticle(article as LegacyArticleRow, edition.slug, index))
    .sort((a, b) => a.number - b.number || a.page - b.page || a.title.localeCompare(b.title));
}

function mapArticle(article: LegacyArticleRow, editionSlug: string, index: number): MagazineArticle {
  const metadata = asRecord(article.metadata_json);
  const page = article.magazine_page ?? numberValue(metadata.page) ?? numberValue(parseContentValue(article.content, "Page")) ?? index + 1;
  const pageEnd =
    article.magazine_page_end ??
    numberValue(metadata.pageEnd) ??
    numberValue(metadata.page_end) ??
    numberValue(parseContentValue(article.content, "Page end")) ??
    null;
  const number = article.magazine_section_number ?? numberValue(metadata.sectionNumber) ?? index + 1;
  const category =
    stringValue(metadata.category) ??
    parseContentValue(article.content, "Category") ??
    "Magazine";
  const id = article.slug.replace(`magazine-${editionSlug}-`, "");
  const cardImage =
    httpUrl(article.card_image) ??
    httpUrl(stringValue(metadata.cardImage)) ??
    httpUrl(stringValue(metadata.card_image)) ??
    httpUrl(article.featured_image);
  const magazineImage =
    httpUrl(article.magazine_image) ??
    httpUrl(stringValue(metadata.magazineImage)) ??
    httpUrl(stringValue(metadata.magazine_image)) ??
    httpUrl(stringValue(metadata.cover));

  return {
    id,
    slug: article.slug,
    number,
    category,
    title: article.title,
    blurb: article.excerpt ?? stringValue(metadata.blurb) ?? "Read this feature in the digital edition.",
    content: article.content,
    page,
    pageEnd,
    cardImage,
    magazineImage,
    image: cardImage,
    cover: magazineImage,
  };
}

export async function getMagazineIssue(slug: string): Promise<MagazineIssue | null> {
  const edition = await getPublishedEdition(slug);

  if (!edition) {
    return fallbackIssue(slug);
  }

  const metadata = asRecord(edition.metadata_json);
  const month = MONTH_NAMES[edition.month - 1] ?? edition.title;
  const articles = await getMagazineArticles(edition);
  const fallback = fallbackIssue(slug);

  return {
    id: edition.id,
    slug: edition.slug,
    title: edition.title,
    month,
    year: edition.year,
    editionNumber: numberValue(metadata.editionNumber),
    feature: stringValue(metadata.feature) ?? fallback?.feature ?? "Neighbourhood Voice",
    description:
      stringValue(metadata.description) ??
      fallback?.description ??
      `Read the ${month} ${edition.year} edition of The Neighbourhood Voice.`,
    suburbs: stringArray(metadata.suburbs) ?? fallback?.suburbs ?? ["Malabar", "Maroubra", "Little Bay & Surrounds"],
    coverImage: httpUrl(edition.cover_image) ?? fallback?.coverImage ?? assetUrl(heroCover),
    pdfUrl: httpUrl(stringValue(metadata.pdfUrl)),
    articles: articles.length ? articles : fallback?.articles ?? [],
  };
}

export async function getMagazineSlugs(): Promise<string[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("magazine_editions")
    .select("slug")
    .not("published_at", "is", null)
    .lte("published_at", new Date().toISOString())
    .order("year", { ascending: false })
    .order("month", { ascending: false })
    .limit(100);

  if (error) return [mayEdition.slug];

  const slugs = data?.map((row) => row.slug).filter(Boolean) ?? [];
  return Array.from(new Set([...slugs, mayEdition.slug]));
}
