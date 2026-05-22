import "server-only";

import { redirect } from "next/navigation";
import { getAdminEmails } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { ApprovalStatus, Database, ImportStatus, Json, NewsletterStatus, UserRole } from "@/lib/supabase/database.types";

type Tables = Database["public"]["Tables"];

type UserRow = Tables["users"]["Row"];
type CategoryRow = Tables["categories"]["Row"];
type SuburbRow = Tables["suburbs"]["Row"];
type TagRow = Tables["semantic_tags"]["Row"];
type MerchantRow = Tables["merchants"]["Row"];
type EventRow = Tables["events"]["Row"];
type OfferRow = Tables["offers"]["Row"];
type ArticleRow = Tables["articles"]["Row"];
type MagazineEditionRow = Tables["magazine_editions"]["Row"];
type AdRow = Tables["ads"]["Row"];
type NewsletterRow = Tables["newsletter_subscriptions"]["Row"];
type ImportJobRow = Tables["import_jobs"]["Row"];
type AuditLogRow = Tables["audit_logs"]["Row"];
type SearchEventRow = Tables["search_events"]["Row"];
type InteractionEventRow = Tables["interaction_events"]["Row"];

export type AdminViewer = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "bootstrap admin";
};

export type AdminMetric = {
  label: string;
  value: string;
  detail: string;
  tone: "red" | "ink" | "green" | "amber";
};

export type ReviewItem = {
  id: string;
  type: "merchant" | "event" | "offer" | "article";
  title: string;
  subtitle: string;
  status: ApprovalStatus | "draft";
  createdAt: string;
  priority: "High" | "Med" | "Low";
};

export type AdminDashboardData = {
  metrics: AdminMetric[];
  reviewQueue: ReviewItem[];
  users: UserRow[];
  categories: CategoryRow[];
  suburbs: SuburbRow[];
  tags: TagRow[];
  merchants: MerchantRow[];
  events: EventRow[];
  offers: OfferRow[];
  articles: ArticleRow[];
  magazineEditions: MagazineEditionRow[];
  ads: AdRow[];
  newsletters: NewsletterRow[];
  importJobs: ImportJobRow[];
  auditLogs: AuditLogRow[];
  searchEvents: SearchEventRow[];
  interactionEvents: InteractionEventRow[];
  lookups: {
    categoriesById: Record<string, Pick<CategoryRow, "name" | "slug">>;
    suburbsById: Record<string, Pick<SuburbRow, "name" | "slug">>;
    merchantsById: Record<string, Pick<MerchantRow, "name" | "slug">>;
    magazineEditionsById: Record<string, Pick<MagazineEditionRow, "title" | "slug">>;
  };
};

export type AdminAction =
  | { action: "setApprovalStatus"; table: "merchants" | "events" | "offers" | "organizers"; id: string; status: ApprovalStatus }
  | { action: "toggleMerchantFlag"; id: string; field: "featured" | "verified"; value: boolean }
  | { action: "updateMerchantMedia"; id: string; values: Partial<Pick<MerchantRow, "logo_url" | "hero_image_url">> }
  | { action: "updateEventImage"; id: string; featured_image: string | null }
  | { action: "updateOfferImage"; id: string; featured_image: string | null }
  | { action: "updateArticleImage"; id: string; featured_image: string | null }
  | { action: "updateArticleLayoutImage"; id: string; field: "card_image" | "magazine_image"; url: string | null }
  | { action: "updateAdImage"; id: string; image_url: string | null }
  | { action: "setUserRole"; id: string; role: UserRole }
  | { action: "updateCategory"; id: string; slug?: string; values: Partial<Pick<CategoryRow, "name" | "group_name" | "blurb" | "tagline" | "sort_order">> }
  | { action: "updateCategoryImage"; id: string; slug?: string; hero_image: string | null }
  | { action: "updateCategoryNavImage"; id: string; slug?: string; nav_image: string | null }
  | { action: "updateSuburb"; id: string; values: Partial<Pick<SuburbRow, "local_vibe" | "family_score" | "wellness_score" | "nightlife_score" | "safety_score">> }
  | { action: "upsertTag"; id?: string; values: Pick<TagRow, "name" | "slug" | "type"> & Partial<Pick<TagRow, "category" | "description">> }
  | { action: "deleteTag"; id: string }
  | { action: "upsertAd"; id?: string; values: Pick<AdRow, "title" | "placement"> & Partial<Pick<AdRow, "image_url" | "target_url" | "start_date" | "end_date" | "is_active">> }
  | { action: "deleteAd"; id: string }
  | { action: "setAdActive"; id: string; is_active: boolean }
  | { action: "setNewsletterStatus"; id: string; status: NewsletterStatus }
  | { action: "deleteNewsletter"; id: string }
  | { action: "setArticlePublished"; id: string; published: boolean }
  | {
      action: "updateArticle";
      id: string;
      values: Partial<
        Pick<
          ArticleRow,
          | "title"
          | "excerpt"
          | "content"
          | "seo_title"
          | "seo_description"
          | "featured_image"
          | "card_image"
          | "magazine_image"
          | "article_type"
          | "magazine_edition_id"
          | "magazine_page"
          | "magazine_page_end"
          | "magazine_section_number"
        >
      >;
    }
  | {
      action: "upsertMagazineEdition";
      id?: string;
      values: {
        title: string;
        slug: string;
        month: number;
        year: number;
        cover_image?: string | null;
        published_at?: string | null;
        feature?: string;
        label?: string;
        description?: string;
        pdfUrl?: string;
      };
    }
  | { action: "deleteMagazineEdition"; id: string }
  | { action: "updateMagazineCover"; id: string; slug?: string; cover_image: string | null }
  | { action: "createImportJob"; values: Pick<ImportJobRow, "import_type" | "file_name"> & Partial<Pick<ImportJobRow, "total_rows" | "valid_rows" | "invalid_rows">> }
  | { action: "setImportStatus"; id: string; status: ImportStatus };

type SupabaseAdmin = ReturnType<typeof createSupabaseAdminClient>;

async function rowsOrThrow<T>(
  label: string,
  request: PromiseLike<{ data: T[] | null; error: { message: string } | null }>,
): Promise<T[]> {
  const { data, error } = await request;
  if (error) throw new Error(`${label} read failed: ${error.message}`);
  return data ?? [];
}

function recordById<T extends { id: string }, K extends keyof T>(rows: T[], keys: K[]) {
  return Object.fromEntries(
    rows.map((row) => [
      row.id,
      Object.fromEntries(keys.map((key) => [key, row[key]])),
    ]),
  ) as Record<string, Pick<T, K>>;
}

function dateDaysAgo(value: string | null): number {
  if (!value) return 999;
  return Math.floor((Date.now() - Date.parse(value)) / 86400000);
}

function pendingPriority(createdAt: string): ReviewItem["priority"] {
  const days = dateDaysAgo(createdAt);
  if (days >= 7) return "High";
  if (days >= 2) return "Med";
  return "Low";
}

function metric(label: string, value: number | string, detail: string, tone: AdminMetric["tone"]): AdminMetric {
  return { label, value: String(value), detail, tone };
}

export async function getAdminViewer(): Promise<AdminViewer> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect("/login?redirectTo=/admin");
  }

  const { data: profile } = await supabase
    .from("users")
    .select("id, email, full_name, role")
    .eq("id", user.id)
    .maybeSingle();

  const email = (profile?.email ?? user.email ?? "").toLowerCase();
  const isAdminRole = profile?.role === "admin";
  const isBootstrapAdmin = getAdminEmails().includes(email);

  if (!isAdminRole && !isBootstrapAdmin) {
    redirect("/unauthorized");
  }

  return {
    id: user.id,
    email,
    name: profile?.full_name ?? user.user_metadata?.full_name ?? user.user_metadata?.name ?? "Admin",
    role: isAdminRole ? "admin" : "bootstrap admin",
  };
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const supabase = createSupabaseAdminClient();
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

  const [
    users,
    categories,
    suburbs,
    tags,
    merchants,
    events,
    offers,
    articles,
    magazineEditions,
    ads,
    newsletters,
    importJobs,
    auditLogs,
    searchEvents,
    interactionEvents,
  ] = await Promise.all([
    rowsOrThrow<UserRow>("users", supabase.from("users").select("*").order("created_at", { ascending: false }).limit(100)),
    rowsOrThrow<CategoryRow>("categories", supabase.from("categories").select("*").order("sort_order")),
    rowsOrThrow<SuburbRow>("suburbs", supabase.from("suburbs").select("*").order("name")),
    rowsOrThrow<TagRow>("semantic_tags", supabase.from("semantic_tags").select("*").order("type").order("name").limit(300)),
    rowsOrThrow<MerchantRow>("merchants", supabase.from("merchants").select("*").order("created_at", { ascending: false }).limit(300)),
    rowsOrThrow<EventRow>("events", supabase.from("events").select("*").order("created_at", { ascending: false }).limit(300)),
    rowsOrThrow<OfferRow>("offers", supabase.from("offers").select("*").order("created_at", { ascending: false }).limit(300)),
    rowsOrThrow<ArticleRow>("articles", supabase.from("articles").select("*").order("updated_at", { ascending: false }).limit(300)),
    rowsOrThrow<MagazineEditionRow>(
      "magazine_editions",
      supabase.from("magazine_editions").select("*").order("year", { ascending: false }).order("month", { ascending: false }).limit(100),
    ),
    rowsOrThrow<AdRow>("ads", supabase.from("ads").select("*").order("created_at", { ascending: false }).limit(200)),
    rowsOrThrow<NewsletterRow>("newsletter_subscriptions", supabase.from("newsletter_subscriptions").select("*").order("created_at", { ascending: false }).limit(300)),
    rowsOrThrow<ImportJobRow>("import_jobs", supabase.from("import_jobs").select("*").order("created_at", { ascending: false }).limit(100)),
    rowsOrThrow<AuditLogRow>("audit_logs", supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(50)),
    rowsOrThrow<SearchEventRow>("search_events", supabase.from("search_events").select("*").gte("created_at", since).order("created_at", { ascending: false }).limit(200)),
    rowsOrThrow<InteractionEventRow>("interaction_events", supabase.from("interaction_events").select("*").gte("created_at", since).order("created_at", { ascending: false }).limit(200)),
  ]);

  const pendingMerchants = merchants.filter((row) => row.approval_status === "pending").length;
  const pendingEvents = events.filter((row) => row.approval_status === "pending").length;
  const pendingOffers = offers.filter((row) => row.approval_status === "pending").length;
  const draftArticles = articles.filter((row) => !row.published_at).length;
  const activeAds = ads.filter((row) => row.is_active).length;
  const subscribed = newsletters.filter((row) => row.status === "subscribed").length;

  const reviewQueue: ReviewItem[] = [
    ...merchants
      .filter((row) => row.approval_status === "pending")
      .map((row) => ({
        id: row.id,
        type: "merchant" as const,
        title: row.name,
        subtitle: row.email ?? row.phone ?? row.slug,
        status: row.approval_status,
        createdAt: row.created_at,
        priority: pendingPriority(row.created_at),
      })),
    ...events
      .filter((row) => row.approval_status === "pending")
      .map((row) => ({
        id: row.id,
        type: "event" as const,
        title: row.title,
        subtitle: row.event_type ?? row.slug,
        status: row.approval_status,
        createdAt: row.created_at,
        priority: pendingPriority(row.created_at),
      })),
    ...offers
      .filter((row) => row.approval_status === "pending")
      .map((row) => ({
        id: row.id,
        type: "offer" as const,
        title: row.title,
        subtitle: row.offer_type ?? row.slug,
        status: row.approval_status,
        createdAt: row.created_at,
        priority: pendingPriority(row.created_at),
      })),
    ...articles
      .filter((row) => !row.published_at)
      .map((row) => ({
        id: row.id,
        type: "article" as const,
        title: row.title,
        subtitle: row.article_type ?? row.slug,
        status: "draft" as const,
        createdAt: row.created_at,
        priority: pendingPriority(row.updated_at),
      })),
  ]
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
    .slice(0, 30);

  return {
    metrics: [
      metric("Pending merchants", pendingMerchants, `${merchants.length} merchant records`, "red"),
      metric("Events in review", pendingEvents, `${events.length} event records`, "amber"),
      metric("Draft articles", draftArticles, `${articles.length} editorial records`, "ink"),
      metric("Active ads", activeAds, `${ads.length} placements configured`, "green"),
      metric("Pending offers", pendingOffers, `${offers.length} offer records`, "red"),
      metric("Subscribers", subscribed, `${newsletters.length} newsletter records`, "green"),
      metric("Imports", importJobs.length, `${importJobs.filter((row) => row.status === "failed").length} failed`, "ink"),
      metric("24h searches", searchEvents.length, `${interactionEvents.length} tracked interactions`, "amber"),
    ],
    reviewQueue,
    users,
    categories,
    suburbs,
    tags,
    merchants,
    events,
    offers,
    articles,
    magazineEditions,
    ads,
    newsletters,
    importJobs,
    auditLogs,
    searchEvents,
    interactionEvents,
    lookups: {
      categoriesById: recordById(categories, ["name", "slug"]),
      suburbsById: recordById(suburbs, ["name", "slug"]),
      merchantsById: recordById(merchants, ["name", "slug"]),
      magazineEditionsById: recordById(magazineEditions, ["title", "slug"]),
    },
  };
}

function cleanString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function cleanHttpUrl(value: unknown, label: string): string | null {
  const clean = cleanString(value);
  if (!clean) return null;

  try {
    const parsed = new URL(clean);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return clean;
    }
  } catch {
    // Handled by the validation error below.
  }

  throw new Error(`${label} must be a full http(s) URL. Use the Upload button or paste a Cloudinary URL.`);
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function sanitizeJson(value: unknown): Json {
  if (Array.isArray(value)) return value.map(sanitizeJson) as Json;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>).map(([key, item]) => [key, sanitizeJson(item)]),
    ) as Json;
  }
  if (["string", "number", "boolean"].includes(typeof value) || value === null) return value as Json;
  return null;
}

function dateInputToIso(value?: string | null) {
  const clean = cleanString(value);
  if (!clean) return null;
  if (clean.includes("T")) return clean;
  return `${clean}T08:00:00+10:00`;
}

function positiveIntegerOrNull(value: unknown, label: string): number | null {
  if (value == null || value === "") return null;
  const number = Number(value);
  if (Number.isInteger(number) && number > 0) return number;
  throw new Error(`${label} must be a positive whole number.`);
}

async function currentMagazineCover(
  supabase: SupabaseAdmin,
  lookup: { id?: string; slug?: string },
) {
  let query = supabase.from("magazine_editions").select("cover_image").limit(1);
  if (lookup.id) {
    query = query.eq("id", lookup.id);
  } else if (lookup.slug) {
    query = query.eq("slug", lookup.slug);
  } else {
    return null;
  }

  const { data } = await query.maybeSingle();
  return data?.cover_image ?? null;
}

function isMissingColumnError(error: { code?: string; message?: string } | null, column: string) {
  if (!error) return false;
  return error.code === "42703" || Boolean(error.message?.toLowerCase().includes(column.toLowerCase()));
}

function actionTable(action: AdminAction): string {
  if ("table" in action) return action.table;
  if (action.action.includes("Merchant")) return "merchants";
  if (action.action.includes("Event")) return "events";
  if (action.action.includes("Offer")) return "offers";
  if (action.action.includes("User")) return "users";
  if (action.action.includes("Category")) return "categories";
  if (action.action.includes("Suburb")) return "suburbs";
  if (action.action.includes("Tag")) return "semantic_tags";
  if (action.action.includes("Ad")) return "ads";
  if (action.action.includes("Newsletter")) return "newsletter_subscriptions";
  if (action.action.includes("Article")) return "articles";
  if (action.action.includes("Magazine")) return "magazine_editions";
  if (action.action.includes("Import")) return "import_jobs";
  return "admin";
}

async function audit(supabase: SupabaseAdmin, viewer: AdminViewer, action: AdminAction, entityId?: string | null) {
  await supabase.from("audit_logs").insert({
    actor_user_id: viewer.id,
    action: action.action,
    entity_type: actionTable(action),
    entity_id: entityId ?? ("id" in action ? action.id : null),
    metadata_json: sanitizeJson(action),
  });
}

export async function runAdminAction(viewer: AdminViewer, action: AdminAction) {
  const supabase = createSupabaseAdminClient();
  const now = new Date().toISOString();

  switch (action.action) {
    case "setApprovalStatus": {
      const payload = { approval_status: action.status };
      const merchantPayload =
        action.status === "approved"
          ? { approval_status: action.status, approved_at: now }
          : { approval_status: action.status };
      const { error } =
        action.table === "merchants"
          ? await supabase.from("merchants").update(merchantPayload).eq("id", action.id)
          : action.table === "events"
            ? await supabase.from("events").update(payload).eq("id", action.id)
            : action.table === "offers"
              ? await supabase.from("offers").update(payload).eq("id", action.id)
              : await supabase.from("organizers").update(payload).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "toggleMerchantFlag": {
      const payload = action.field === "featured" ? { featured: action.value } : { verified: action.value };
      const { error } = await supabase
        .from("merchants")
        .update(payload)
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateMerchantMedia": {
      const { error } = await supabase.from("merchants").update(action.values).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateEventImage": {
      const { error } = await supabase
        .from("events")
        .update({ featured_image: cleanHttpUrl(action.featured_image, "Event image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateOfferImage": {
      const { error } = await supabase
        .from("offers")
        .update({ featured_image: cleanHttpUrl(action.featured_image, "Offer image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateArticleImage": {
      const { error } = await supabase
        .from("articles")
        .update({ featured_image: cleanHttpUrl(action.featured_image, "Article featured image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateArticleLayoutImage": {
      const label = action.field === "card_image" ? "Article card image" : "Article magazine image";
      const imageUrl = cleanHttpUrl(action.url, label);
      const payload = action.field === "card_image" ? { card_image: imageUrl } : { magazine_image: imageUrl };
      const { error } = await supabase
        .from("articles")
        .update(payload)
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateAdImage": {
      const { error } = await supabase.from("ads").update({ image_url: action.image_url }).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "setUserRole": {
      const { error } = await supabase.from("users").update({ role: action.role }).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateCategory": {
      const values = {
        name: cleanString(action.values.name) ?? undefined,
        group_name: action.values.group_name,
        blurb: cleanString(action.values.blurb),
        tagline: cleanString(action.values.tagline),
        sort_order: action.values.sort_order == null ? undefined : Number(action.values.sort_order),
      };
      const { error } = await supabase.from("categories").update(values).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateCategoryImage": {
      const { error } = await supabase
        .from("categories")
        .update({ hero_image: cleanHttpUrl(action.hero_image, "Category image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateCategoryNavImage": {
      const { error } = await supabase
        .from("categories")
        .update({ nav_image: cleanHttpUrl(action.nav_image, "Navbar image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateSuburb": {
      const { error } = await supabase.from("suburbs").update(action.values).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "upsertTag": {
      const payload = {
        name: action.values.name.trim(),
        slug: action.values.slug ? slugify(action.values.slug) : slugify(action.values.name),
        type: action.values.type.trim(),
        category: cleanString(action.values.category),
        description: cleanString(action.values.description),
      };
      const query = action.id
        ? supabase.from("semantic_tags").update(payload).eq("id", action.id)
        : supabase.from("semantic_tags").insert(payload);
      const { error } = await query;
      if (error) throw error;
      await audit(supabase, viewer, action, action.id ?? null);
      return;
    }
    case "deleteTag": {
      const { error } = await supabase.from("semantic_tags").delete().eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "upsertAd": {
      const payload = {
        title: action.values.title.trim(),
        placement: action.values.placement.trim(),
        image_url: cleanString(action.values.image_url),
        target_url: cleanString(action.values.target_url),
        start_date: cleanString(action.values.start_date),
        end_date: cleanString(action.values.end_date),
        is_active: action.values.is_active ?? true,
      };
      const query = action.id
        ? supabase.from("ads").update(payload).eq("id", action.id)
        : supabase.from("ads").insert(payload);
      const { error } = await query;
      if (error) throw error;
      await audit(supabase, viewer, action, action.id ?? null);
      return;
    }
    case "deleteAd": {
      const { error } = await supabase.from("ads").delete().eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "setAdActive": {
      const { error } = await supabase.from("ads").update({ is_active: action.is_active }).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "setNewsletterStatus": {
      const { error } = await supabase.from("newsletter_subscriptions").update({ status: action.status }).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "deleteNewsletter": {
      const { error } = await supabase.from("newsletter_subscriptions").delete().eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "setArticlePublished": {
      const { error } = await supabase
        .from("articles")
        .update({ published_at: action.published ? now : null })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateArticle": {
      const values = { ...action.values };

      if ("featured_image" in values) values.featured_image = cleanHttpUrl(values.featured_image, "Article featured image");
      if ("card_image" in values) values.card_image = cleanHttpUrl(values.card_image, "Article card image");
      if ("magazine_image" in values) values.magazine_image = cleanHttpUrl(values.magazine_image, "Article magazine image");
      if ("magazine_page" in values) values.magazine_page = positiveIntegerOrNull(values.magazine_page, "Magazine page");
      if ("magazine_page_end" in values) values.magazine_page_end = positiveIntegerOrNull(values.magazine_page_end, "Magazine page end");
      if (values.magazine_page && values.magazine_page_end && values.magazine_page_end < values.magazine_page) {
        throw new Error("Magazine page end must be the same as or after the start page.");
      }

      let result = await supabase.from("articles").update(values).eq("id", action.id);
      if (
        isMissingColumnError(result.error, "magazine_edition_id") ||
        isMissingColumnError(result.error, "magazine_page") ||
        isMissingColumnError(result.error, "magazine_page_end") ||
        isMissingColumnError(result.error, "card_image") ||
        isMissingColumnError(result.error, "magazine_image") ||
        isMissingColumnError(result.error, "magazine_section_number")
      ) {
        const valuesWithoutMagazineLink = { ...values };
        delete valuesWithoutMagazineLink.magazine_edition_id;
        delete valuesWithoutMagazineLink.magazine_page;
        delete valuesWithoutMagazineLink.magazine_page_end;
        delete valuesWithoutMagazineLink.magazine_section_number;
        delete valuesWithoutMagazineLink.card_image;
        delete valuesWithoutMagazineLink.magazine_image;
        result = await supabase.from("articles").update(valuesWithoutMagazineLink).eq("id", action.id);
      }

      const { error } = result;
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "upsertMagazineEdition": {
      const title = cleanString(action.values.title);
      const slug = slugify(cleanString(action.values.slug) ?? title ?? "");
      const month = Number(action.values.month);
      const year = Number(action.values.year);

      if (!title) throw new Error("Magazine title is required.");
      if (!slug) throw new Error("Magazine slug is required.");
      if (!Number.isInteger(month) || month < 1 || month > 12) throw new Error("Magazine month must be 1-12.");
      if (!Number.isInteger(year) || year < 1900) throw new Error("Magazine year is required.");

      const metadata = {
        feature: cleanString(action.values.feature),
        label: cleanString(action.values.label),
        description: cleanString(action.values.description),
        pdfUrl: cleanString(action.values.pdfUrl),
      };
      const submittedCover = cleanHttpUrl(action.values.cover_image, "Magazine cover image");
      const preservedCover = submittedCover
        ?? await currentMagazineCover(supabase, { id: action.id, slug });
      const payloadWithoutMetadata = {
        title,
        slug,
        month,
        year,
        cover_image: preservedCover,
        published_at: dateInputToIso(action.values.published_at),
      };
      const payloadWithMetadata = {
        ...payloadWithoutMetadata,
        metadata_json: sanitizeJson(metadata),
      };
      let result = await (action.id
        ? supabase.from("magazine_editions").update(payloadWithMetadata).eq("id", action.id).select("id").single()
        : supabase.from("magazine_editions").upsert(payloadWithMetadata, { onConflict: "slug" }).select("id").single());

      if (isMissingColumnError(result.error, "metadata_json")) {
        result = await (action.id
          ? supabase.from("magazine_editions").update(payloadWithoutMetadata).eq("id", action.id).select("id").single()
          : supabase.from("magazine_editions").upsert(payloadWithoutMetadata, { onConflict: "slug" }).select("id").single());
      }

      const { data, error } = result;
      if (error) throw error;
      await audit(supabase, viewer, action, data?.id ?? action.id ?? null);
      return;
    }
    case "deleteMagazineEdition": {
      const { error } = await supabase.from("magazine_editions").delete().eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "updateMagazineCover": {
      const { error } = await supabase
        .from("magazine_editions")
        .update({ cover_image: cleanHttpUrl(action.cover_image, "Magazine cover image") })
        .eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    case "createImportJob": {
      const { error } = await supabase.from("import_jobs").insert({
        uploaded_by: viewer.id,
        import_type: action.values.import_type,
        file_name: action.values.file_name,
        total_rows: action.values.total_rows ?? 0,
        valid_rows: action.values.valid_rows ?? 0,
        invalid_rows: action.values.invalid_rows ?? 0,
        report_json: {},
      });
      if (error) throw error;
      await audit(supabase, viewer, action, null);
      return;
    }
    case "setImportStatus": {
      const { error } = await supabase.from("import_jobs").update({ status: action.status }).eq("id", action.id);
      if (error) throw error;
      await audit(supabase, viewer, action);
      return;
    }
    default:
      throw new Error("Unsupported admin action.");
  }
}
