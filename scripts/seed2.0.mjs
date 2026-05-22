#!/usr/bin/env node

import fs from "node:fs/promises";
import fsSync from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const flags = new Set(args.filter((arg) => arg.startsWith("--")));

const dryRun = flags.has("--dry-run");
const skipEmbeddings = flags.has("--skip-embeddings");
const skipImages = flags.has("--skip-images");
const requireEmbeddings = flags.has("--require-embeddings");
const allowImageFallback = flags.has("--allow-image-fallback");

const SYDNEY_OFFSET = "+10:00";
const EMBEDDABLE_TABLES = new Set(["suburbs", "merchants", "events", "offers", "articles"]);
const IMAGE_PROVIDERS = new Set(["cloudinary", "supabase"]);
const IMAGE_CACHE = new Map();
const EMBEDDING_CACHE = new Map();
let cloudinaryPresetAvailable = false;

await loadEnvFiles([".env.local", ".env"]);

const uploadRemoteImages = flags.has("--upload-remote-images") || process.env.SEED_UPLOAD_REMOTE_IMAGES === "true";
const imageProvider = readArgValue("--image-provider") || process.env.SEED_IMAGE_PROVIDER || "cloudinary";
const cloudinaryFolder = process.env.CLOUDINARY_FOLDER || "neighbourhood-voice/seed2";
const cloudinaryUploadPreset = process.env.CLOUDINARY_UPLOAD_PRESET;
cloudinaryPresetAvailable = Boolean(cloudinaryUploadPreset);
const bucketName =
  readArgValue("--bucket") || process.env.SUPABASE_SEED_ASSET_BUCKET || "neighbourhood-voice-seed-assets";

const content = await loadWebsiteContent();
const plan = createSeedPlan(content);

if (dryRun) {
  printPlan(plan);
  console.log("\nDry run only. Run `pnpm seed:2` to write data, images and embeddings.");
  process.exit(0);
}

const supabaseUrl = requireEnv("NEXT_PUBLIC_SUPABASE_URL");
const serviceRoleKey = requireEnv("SUPABASE_SERVICE_ROLE_KEY");
const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

if (!skipImages) {
  await ensureImageProvider();
}

if (!skipEmbeddings && !process.env.GEMINI_API_KEY) {
  const message = "GEMINI_API_KEY is required for seed2.0 embeddings. Pass --skip-embeddings to seed without vectors.";
  if (requireEmbeddings) {
    throw new Error(message);
  }

  console.warn(`Warning: ${message}`);
}

console.log("Starting seed2.0...");

await seedCategories(plan.categories);
const categoryIds = await selectIdMap("categories", "slug");

await seedSuburbs(plan.suburbs);
const suburbIds = await selectIdMap("suburbs", "slug");

await seedSemanticTags(plan.semanticTags);
const tagIds = await selectIdMap("semantic_tags", "slug");

await seedOrganizers(plan.organizers);
const organizerIds = await selectIdMap("organizers", "slug");

await seedMerchants(plan.merchantListings, categoryIds, suburbIds);
const merchantIds = await selectIdMap("merchants", "slug");

await seedMerchantTags(plan.merchantListings, merchantIds, tagIds);

await seedEvents(plan.eventListings, organizerIds, merchantIds, suburbIds);
const eventIds = await selectIdMap("events", "slug");

await seedOffers(plan.merchantListings, merchantIds);

await seedMagazineEdition(plan.magazineEdition);
const magazineEditionIds = await selectIdMap("magazine_editions", "slug");

await seedArticles(plan, suburbIds, magazineEditionIds);
const articleIds = await selectIdMap("articles", "slug");

await seedArticleTags(plan, articleIds, tagIds);
await seedArticleLinks(plan, articleIds, merchantIds, eventIds);

await seedAds(plan.ads);

console.log("\nseed2.0 finished.");
printPlan(plan);
console.log(
  skipImages
    ? "\nImages: skipped"
    : imageProvider === "cloudinary"
      ? `\nImages: Cloudinary folder ${cloudinaryFolder}`
      : `\nImages: Supabase Storage bucket ${bucketName}`,
);
console.log(skipEmbeddings ? "Embeddings: skipped" : "Embeddings: Gemini");

function readArgValue(name) {
  const direct = args.find((arg) => arg.startsWith(`${name}=`));
  if (direct) return direct.slice(name.length + 1);

  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
}

async function loadEnvFiles(files) {
  for (const file of files) {
    const fullPath = path.join(ROOT, file);
    if (!fsSync.existsSync(fullPath)) continue;

    const text = await fs.readFile(fullPath, "utf8");
    for (const line of text.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;

      const equals = trimmed.indexOf("=");
      if (equals === -1) continue;

      const key = trimmed.slice(0, equals).trim();
      let value = trimmed.slice(equals + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      if (!process.env[key]) {
        process.env[key] = value;
      }
    }
  }
}

function requireEnv(key) {
  const value = process.env[key];
  if (!value || value.startsWith("your-") || value.includes("YOUR_PROJECT_REF")) {
    throw new Error(`Missing ${key}. Fill it in .env.local before running seed2.0.`);
  }

  return value;
}

async function loadWebsiteContent() {
  const [categories, listings, blogs, sponsors, reviews, magazine] = await Promise.all([
    loadTsModule("app/data/categories.ts"),
    loadTsModule("app/data/listings.ts"),
    loadTsModule("app/data/blogs.ts"),
    loadTsModule("app/data/sponsors.ts"),
    loadTsModule("app/data/tradieReviews.ts"),
    loadTsModule("app/data/magazine-may-2026.ts", { magazineAssets: true }),
  ]);

  return {
    categories: categories.CATEGORY_LIST,
    listings: listings.LISTINGS,
    blogs: blogs.BLOG_POSTS,
    homepageSponsors: sponsors.HOMEPAGE_SPONSORS,
    categorySponsors: sponsors.CATEGORY_SPONSORS,
    bucketSponsors: sponsors.BUCKET_SPONSORS,
    latestReviews: reviews.LATEST_REVIEWS,
    mayEdition: magazine.mayEdition,
    magazineSections: magazine.sections,
  };
}

async function loadTsModule(relativePath, options = {}) {
  const fullPath = path.join(ROOT, relativePath);
  let source = await fs.readFile(fullPath, "utf8");

  if (options.magazineAssets) {
    source = source
      .replace(/import\s+(\w+)\s+from\s+"@\/([^"]+)";/g, 'const $1 = "app/$2";')
      .replace(/import\s+\{\s*assetUrl\s*\}\s+from\s+"@\/lib\/assets";/g, "const assetUrl = (asset) => asset;");
  }

  const output = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.ESNext,
      target: ts.ScriptTarget.ES2020,
      verbatimModuleSyntax: false,
    },
    fileName: fullPath,
  });

  const encoded = Buffer.from(output.outputText).toString("base64");
  return import(`data:text/javascript;base64,${encoded}`);
}

function createSeedPlan(site) {
  const eventListings = site.listings.filter(isEventListing);
  const propertyListings = site.listings.filter(isPropertyListing);
  const merchantListings = site.listings.filter((listing) => !isEventListing(listing) && !isPropertyListing(listing));
  const semanticTags = collectSemanticTags(site);

  return {
    categories: site.categories.map((category, index) => ({
      slug: category.slug,
      name: category.name,
      group_name: category.group,
      blurb: category.blurb,
      tagline: category.tagline,
      sort_order: (index + 1) * 10,
    })),
    suburbs: buildSuburbs(site.listings),
    semanticTags,
    organizers: [
      {
        slug: "neighbourhood-voice",
        name: "Neighbourhood Voice",
        description: "Editorial and community calendar team for local stories, guides and events.",
        website_url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:8080",
        email: "hello@neighbourhoodvoice.example",
        phone: null,
        approval_status: "approved",
      },
      {
        slug: "local-community-partners",
        name: "Local Community Partners",
        description: "Seed organizer used for imported recurring markets, classes and community listings.",
        website_url: null,
        email: null,
        phone: null,
        approval_status: "approved",
      },
    ],
    merchantListings,
    eventListings,
    propertyListings,
    blogPosts: site.blogs,
    magazineEdition: site.mayEdition,
    magazineSections: site.magazineSections,
    ads: buildAds(site),
    latestReviews: site.latestReviews,
  };
}

function printPlan(planToPrint) {
  console.log("\nseed2.0 content plan");
  console.log(`- categories: ${planToPrint.categories.length}`);
  console.log(`- suburbs: ${planToPrint.suburbs.length}`);
  console.log(`- semantic tags: ${planToPrint.semanticTags.length}`);
  console.log(`- merchants/places: ${planToPrint.merchantListings.length}`);
  console.log(`- events/markets: ${planToPrint.eventListings.length}`);
  console.log(`- merchant offers: ${planToPrint.merchantListings.filter((listing) => listing.offer).length}`);
  console.log(`- blog articles: ${planToPrint.blogPosts.length}`);
  console.log(`- property articles: ${planToPrint.propertyListings.length}`);
  console.log(`- magazine section articles: ${planToPrint.magazineSections.length}`);
  console.log(`- ads/sponsors: ${planToPrint.ads.length}`);
}

function isEventListing(listing) {
  return listing.categories.includes("events") || listing.categories.includes("markets");
}

function isPropertyListing(listing) {
  return listing.categories.includes("property");
}

function buildSuburbs(listings) {
  const fixtureByName = {
    "Little Bay": {
      slug: "little-bay",
      postcode: "2036",
      population: 4900,
      family_score: 86,
      wellness_score: 76,
      nightlife_score: 42,
      safety_score: 82,
      local_vibe: "Coastal, family-oriented and quietly village-like.",
      hero_image: "app/assets/hero-sydney.jpg",
    },
    Maroubra: {
      slug: "maroubra",
      postcode: "2035",
      population: 31000,
      family_score: 82,
      wellness_score: 78,
      nightlife_score: 64,
      safety_score: 76,
      local_vibe: "Beach energy, food culture and a broad local services base.",
      hero_image: "app/assets/trades/other.jpg",
    },
    Malabar: {
      slug: "malabar",
      postcode: "2036",
      population: 5200,
      family_score: 84,
      wellness_score: 70,
      nightlife_score: 38,
      safety_score: 80,
      local_vibe: "Neighbourly, coastal and practical, with strong family routines.",
      hero_image: "app/assets/trades/garden.jpg",
    },
    Chifley: {
      slug: "chifley",
      postcode: "2036",
      population: 4600,
      family_score: 80,
      wellness_score: 68,
      nightlife_score: 36,
      safety_score: 78,
      local_vibe: "Family-first, practical and close to parks, schools and everyday services.",
      hero_image: "app/assets/trades/building.jpg",
    },
    "Phillip Bay": {
      slug: "phillip-bay",
      postcode: "2036",
      population: 760,
      family_score: 78,
      wellness_score: 64,
      nightlife_score: 30,
      safety_score: 82,
      local_vibe: "Quiet bayside living with close-knit local routines.",
      hero_image: "app/assets/trades/plumbing.jpg",
    },
  };

  return Array.from(new Set(listings.map((listing) => listing.suburb)))
    .sort()
    .map((name) => {
      const fixture = fixtureByName[name] || {
        slug: slugify(name),
        postcode: null,
        population: null,
        family_score: null,
        wellness_score: null,
        nightlife_score: null,
        safety_score: null,
        local_vibe: `A local pocket covered by Neighbourhood Voice: ${name}.`,
        hero_image: null,
      };

      const localListings = listings.filter((listing) => listing.suburb === name);
      const interests = Array.from(new Set(localListings.flatMap((listing) => listing.categories))).sort();

      return {
        name,
        slug: fixture.slug,
        state: "NSW",
        postcode: fixture.postcode,
        hero_image: fixture.hero_image,
        population: fixture.population,
        median_age: null,
        family_score: fixture.family_score,
        wellness_score: fixture.wellness_score,
        nightlife_score: fixture.nightlife_score,
        safety_score: fixture.safety_score,
        local_vibe: fixture.local_vibe,
        demographics_json: {
          source: "seed2.0",
          listings: localListings.length,
        },
        top_interests_json: interests,
        facebook_groups_json: [],
        schools_json: [],
        hotspots_json: localListings.slice(0, 8).map((listing) => listing.name),
      };
    });
}

function buildAds(site) {
  const homepage = site.homepageSponsors.map((sponsor) => ({
    title: sponsor.name,
    image_url: sponsor.imageUrl || sponsor.logoUrl || null,
    target_url: normalizedUrl(sponsor.url),
    placement: "homepage_sponsor_strip",
    is_active: true,
    metadata_json: sponsorMetadata(sponsor),
  }));

  const categoryAds = Object.entries(site.categorySponsors).map(([category, sponsor]) => ({
    title: sponsor.name,
    image_url: sponsor.imageUrl || sponsor.logoUrl || null,
    target_url: normalizedUrl(sponsor.url),
    placement: `category_${category}`,
    is_active: true,
    metadata_json: sponsorMetadata(sponsor),
  }));

  const bucketAds = Object.entries(site.bucketSponsors).map(([bucket, sponsor]) => ({
    title: sponsor.name,
    image_url: sponsor.imageUrl || sponsor.logoUrl || null,
    target_url: normalizedUrl(sponsor.url),
    placement: `tradies_bucket_${bucket}`,
    is_active: true,
    metadata_json: sponsorMetadata(sponsor),
  }));

  return [...homepage, ...categoryAds, ...bucketAds];
}

function sponsorMetadata(sponsor) {
  return compactJson({
    blurb: sponsor.blurb,
    logoUrl: sponsor.logoUrl,
    imageUrl: sponsor.imageUrl,
    ctaLabel: sponsor.ctaLabel,
  });
}

function listingMetadata(listing, extra = {}) {
  return compactJson({
    categories: listing.categories,
    tags: listing.tags,
    cuisine: listing.cuisine,
    priceRange: listing.priceRange,
    rating: listing.rating,
    googleReviewCount: listing.googleReviewCount,
    priceTransparency: listing.priceTransparency,
    latestReview: extra.latestReview ?? listing.latestReview,
    trade: listing.trade,
    classType: listing.classType,
    ageRange: listing.ageRange,
    propertyType: listing.propertyType,
    propertyStatus: listing.propertyStatus,
    price: listing.price,
    bedrooms: listing.bedrooms,
    bathrooms: listing.bathrooms,
    agent: listing.agent,
    agency: listing.agency,
    listedDate: listing.listedDate,
    date: listing.date,
    time: listing.time,
    venue: listing.venue,
    eventCategory: listing.eventCategory,
    offer: listing.offer,
    offerExpires: listing.offerExpires,
    voucherUrl: listing.voucherUrl,
    voucherLabel: listing.voucherLabel,
  });
}

function compactJson(value) {
  if (Array.isArray(value)) {
    const items = value
      .map((item) => compactJson(item))
      .filter((item) => item !== undefined && item !== null);
    return items.length ? items : undefined;
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value)
      .map(([key, item]) => [key, compactJson(item)])
      .filter(([, item]) => item !== undefined && item !== null && item !== "");
    return entries.length ? Object.fromEntries(entries) : {};
  }

  return value ?? undefined;
}

function collectSemanticTags(site) {
  const tags = new Map();
  const add = (name, type, category = "seed2.0", description = null) => {
    if (!name) return;
    const slug = slugify(name);
    if (!slug || tags.has(slug)) return;
    tags.set(slug, { name, slug, type, category, description });
  };

  [
    ["Family friendly", "audience", "families", "Useful for parents, children and multi-age groups."],
    ["Kid friendly", "audience", "families", "Especially useful for younger children."],
    ["Budget friendly", "price_position", "value", "Accessible pricing or strong local value."],
    ["Open late", "context", "time", "Useful for evening visits."],
    ["Locally owned", "value", "community", "Owned or operated by people in the local area."],
    ["Weekend", "context", "time", "Best discovered or attended on weekends."],
    ["Emergency help", "intent", "services", "Useful for urgent household or local service needs."],
  ].forEach(([name, type, category, description]) => add(name, type, category, description));

  for (const category of site.categories) {
    add(category.name, "category", category.group, category.blurb);
  }

  for (const listing of site.listings) {
    for (const tag of listing.tags || []) add(tag, "audience", "listing");
    add(listing.trade, "trade", "services");
    add(listing.cuisine, "cuisine", "food");
    add(listing.classType, "class_type", "classes");
    add(listing.eventCategory, "event_type", "events");
    add(listing.priceTransparency, "service_signal", "trust");
    add(listing.priceRange, "price_position", "pricing");
    add(listing.propertyType, "property_type", "property");
    add(listing.propertyStatus, "property_status", "property");
  }

  for (const post of site.blogs) {
    add(post.category, "article_category", "blog");
    add(post.tag, "editorial_tag", "blog");
  }

  for (const section of site.magazineSections) {
    add(section.category, "magazine_category", "magazine");
  }

  return Array.from(tags.values()).sort((a, b) => a.slug.localeCompare(b.slug));
}

async function seedCategories(categories) {
  await upsertRows("categories", categories, "slug");
}

async function seedSuburbs(suburbs) {
  const rows = [];
  for (const suburb of suburbs) {
    const heroImage = await uploadMaybe(suburb.hero_image, `suburbs/${suburb.slug}/hero`);
    const text = [
      suburb.name,
      suburb.postcode,
      suburb.local_vibe,
      suburb.top_interests_json.join(", "),
      suburb.hotspots_json.join(", "),
    ].join("\n");

    rows.push({
      ...suburb,
      hero_image: heroImage,
      embedding: await embeddingFor("suburbs", suburb.slug, text),
    });
  }

  await upsertRows("suburbs", rows, "slug", 20);
}

async function seedSemanticTags(tags) {
  await upsertRows("semantic_tags", tags, "slug");
}

async function seedOrganizers(organizers) {
  await upsertRows("organizers", organizers, "slug");
}

async function seedMerchants(listings, categoryIds, suburbIds) {
  const rows = [];
  for (const listing of listings) {
    const primaryCategory = primaryMerchantCategory(listing);
    const categoryId = categoryIds.get(primaryCategory);
    const suburbId = suburbIds.get(slugify(listing.suburb));
    if (!categoryId || !suburbId) continue;

    const logoUrl = await uploadMaybe(listing.logoUrl, `merchants/${listing.id}/logo`);
    const heroImageUrl = await uploadMaybe(listing.imageUrl, `merchants/${listing.id}/hero`);
    const review = plan.latestReviews[listing.id] || listing.latestReview;
    const summary = buildListingSummary(listing, review);

    rows.push({
      name: listing.name,
      slug: listing.id,
      description: listing.description || summary,
      short_description: listing.description || null,
      category_id: categoryId,
      suburb_id: suburbId,
      verified: Boolean(listing.rating && listing.rating >= 4.6),
      featured: Boolean(listing.offer || listing.logoUrl || listing.imageUrl),
      trust_score: trustScore(listing),
      logo_url: logoUrl,
      hero_image_url: heroImageUrl,
      gallery_json: heroImageUrl ? [heroImageUrl] : [],
      website_url: normalizedUrl(listing.website),
      instagram_url: listing.instagram || null,
      facebook_url: null,
      phone: listing.phone || null,
      email: listing.email || null,
      address: listing.address || listing.suburb,
      latitude: null,
      longitude: null,
      semantic_summary: summary,
      metadata_json: listingMetadata(listing, { latestReview: review || null }),
      approval_status: "approved",
      approved_at: new Date().toISOString(),
      embedding: await embeddingFor("merchants", listing.id, summary),
    });
  }

  await upsertRows("merchants", rows, "slug", 20);
}

async function seedMerchantTags(listings, merchantIds, tagIds) {
  const rows = [];
  for (const listing of listings) {
    const merchantId = merchantIds.get(listing.id);
    if (!merchantId) continue;

    for (const tagSlug of tagSlugsForListing(listing)) {
      const tagId = tagIds.get(tagSlug);
      if (!tagId) continue;
      rows.push({ merchant_id: merchantId, tag_id: tagId });
    }
  }

  await upsertRows("merchant_tags", uniqueRows(rows, (row) => `${row.merchant_id}:${row.tag_id}`));
}

async function seedEvents(listings, organizerIds, merchantIds, suburbIds) {
  const rows = [];
  for (const listing of listings) {
    const suburbId = suburbIds.get(slugify(listing.suburb));
    if (!suburbId) continue;

    const start = parseListingDate(listing.date, listing.time);
    const end = start ? addHours(start, listing.date?.includes("Sun") && listing.date?.includes("Fri") ? 48 : 2) : null;
    const featuredImage = await uploadMaybe(listing.imageUrl, `events/${listing.id}/hero`);
    const description = buildEventDescription(listing);
    const organizerSlug = listing.categories.includes("markets") ? "local-community-partners" : "neighbourhood-voice";

    rows.push({
      organizer_id: organizerIds.get(organizerSlug),
      parent_event_id: null,
      title: listing.name,
      slug: listing.id,
      description,
      event_type: listing.eventCategory || (listing.categories.includes("markets") ? "Market" : "Community"),
      suburb_id: suburbId,
      merchant_id: merchantIds.get(listing.id) || null,
      start_date: start,
      end_date: end,
      featured_image: featuredImage,
      gallery_json: featuredImage ? [featuredImage] : [],
      ticket_url: normalizedUrl(listing.website),
      is_featured: Boolean(listing.offer || listing.tags?.includes("Kids")),
      metadata_json: listingMetadata(listing),
      approval_status: "approved",
      embedding: await embeddingFor("events", listing.id, description),
    });
  }

  await upsertRows("events", rows, "slug", 20);
}

async function seedOffers(listings, merchantIds) {
  const rows = [];
  for (const listing of listings.filter((item) => item.offer)) {
    const merchantId = merchantIds.get(listing.id);
    if (!merchantId) continue;

    const slug = `${listing.id}-offer`;
    const featuredImage = await uploadMaybe(listing.imageUrl || listing.logoUrl, `offers/${slug}/image`);
    const description = [
      listing.offer,
      listing.voucherUrl ? `Voucher: ${listing.voucherUrl}` : null,
      listing.voucherLabel ? `CTA: ${listing.voucherLabel}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    rows.push({
      merchant_id: merchantId,
      title: listing.offer,
      slug,
      description,
      coupon_code: null,
      start_date: "2026-05-01T00:00:00+10:00",
      expiry_date: parseOfferExpiry(listing.offerExpires),
      featured_image: featuredImage,
      offer_type: listing.voucherUrl ? "voucher" : "deal",
      is_featured: true,
      click_count: 0,
      claim_count: 0,
      metadata_json: listingMetadata(listing),
      approval_status: "approved",
      embedding: await embeddingFor("offers", slug, `${listing.name}\n${description}`),
    });
  }

  await upsertRows("offers", rows, "slug", 20);
}

async function seedMagazineEdition(edition) {
  const coverImage = await uploadMaybe("app/assets/mag-may.jpg", `magazine/${edition.slug}/cover`);
  await upsertRows(
    "magazine_editions",
    [
      {
        title: `${edition.month} ${edition.year}`,
        slug: edition.slug,
        cover_image: coverImage,
        month: monthNumber(edition.month),
        year: edition.year,
        metadata_json: compactJson({
          feature: edition.feature,
          label: "Latest Magazine",
          description: edition.description,
        }),
        published_at: "2026-05-01T08:00:00+10:00",
      },
    ],
    "slug",
  );
}

async function seedArticles(seedPlan, suburbIds, magazineEditionIds) {
  const rows = [];
  const defaultSuburbId = suburbIds.get(process.env.NEXT_PUBLIC_DEFAULT_SUBURB_SLUG || "little-bay") || null;

  for (const post of seedPlan.blogPosts) {
    const content = `${post.excerpt}\n\nAuthor: ${post.author}\nRead time: ${post.readTime}`;
    rows.push({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content,
      featured_image: null,
      card_image: null,
      magazine_image: null,
      suburb_id: defaultSuburbId,
      article_type: slugify(post.category) || "blog",
      magazine_page_end: null,
      seo_title: post.title,
      seo_description: post.excerpt,
      published_at: parseEditorialDate(post.date),
      embedding: await embeddingFor("articles", post.slug, `${post.title}\n${post.excerpt}\n${content}`),
    });
  }

  for (const listing of seedPlan.propertyListings) {
    const slug = `property-${listing.id}`;
    const content = buildPropertyContent(listing);
    const featuredImage = await uploadMaybe(listing.imageUrl, `articles/${slug}/hero`);
    rows.push({
      title: listing.name,
      slug,
      excerpt: listing.description || listing.price || "Local property listing.",
      content,
      featured_image: featuredImage,
      card_image: null,
      magazine_image: null,
      suburb_id: suburbIds.get(slugify(listing.suburb)) || defaultSuburbId,
      article_type: "property_listing",
      magazine_page_end: null,
      seo_title: `${listing.name} - ${listing.suburb}`,
      seo_description: listing.description || listing.price || "Local property listing.",
      published_at: listing.listedDate ? `${listing.listedDate}T08:00:00${SYDNEY_OFFSET}` : "2026-05-01T08:00:00+10:00",
      metadata_json: listingMetadata(listing),
      embedding: await embeddingFor("articles", slug, `${listing.name}\n${content}`),
    });
  }

  for (const section of seedPlan.magazineSections) {
    const slug = `magazine-${seedPlan.magazineEdition.slug}-${section.id}`;
    const cardImage = await uploadMaybe(section.image || section.cover, `articles/${slug}/card`);
    const magazineImage = await uploadMaybe(section.cover || section.image, `articles/${slug}/magazine`);
    const pageEnd = section.pageEnd || section.page;
    const magazineEditionId = magazineEditionIds.get(seedPlan.magazineEdition.slug) || null;
    const content = [
      section.blurb,
      `Magazine: ${seedPlan.magazineEdition.month} ${seedPlan.magazineEdition.year}`,
      `Issue: ${seedPlan.magazineEdition.editionNumber}`,
      `Page: ${section.page}`,
      pageEnd !== section.page ? `Page end: ${pageEnd}` : null,
      `Category: ${section.category}`,
    ].filter(Boolean).join("\n");

    rows.push({
      title: section.title,
      slug,
      excerpt: section.blurb,
      content,
      featured_image: cardImage,
      card_image: cardImage,
      magazine_image: magazineImage,
      suburb_id: defaultSuburbId,
      article_type: "magazine_section",
      magazine_edition_id: magazineEditionId,
      magazine_page: section.page,
      magazine_page_end: pageEnd,
      magazine_section_number: section.number,
      seo_title: section.title,
      seo_description: section.blurb,
      published_at: "2026-05-01T08:00:00+10:00",
      metadata_json: compactJson({
        category: section.category,
        page: section.page,
        pageEnd,
        sectionNumber: section.number,
        magazineSlug: seedPlan.magazineEdition.slug,
      }),
      embedding: await embeddingFor("articles", slug, `${section.title}\n${content}`),
    });
  }

  await upsertRows("articles", rows, "slug", 20);
}

async function seedArticleTags(seedPlan, articleIds, tagIds) {
  const rows = [];

  for (const post of seedPlan.blogPosts) {
    addArticleTagRows(rows, articleIds.get(post.slug), tagIds, [post.category, post.tag]);
  }

  for (const listing of seedPlan.propertyListings) {
    addArticleTagRows(rows, articleIds.get(`property-${listing.id}`), tagIds, [
      "Property",
      listing.propertyType,
      listing.propertyStatus,
    ]);
  }

  for (const section of seedPlan.magazineSections) {
    addArticleTagRows(rows, articleIds.get(`magazine-${seedPlan.magazineEdition.slug}-${section.id}`), tagIds, [
      section.category,
    ]);
  }

  await upsertRows("article_tags", uniqueRows(rows, (row) => `${row.article_id}:${row.tag_id}`));
}

async function seedArticleLinks(seedPlan, articleIds, merchantIds, eventIds) {
  const articleMerchantRows = [];
  const articleEventRows = [];

  for (const post of seedPlan.blogPosts) {
    const articleId = articleIds.get(post.slug);
    if (!articleId) continue;

    for (const listing of seedPlan.merchantListings) {
      if (!post.excerpt.toLowerCase().includes(listing.name.toLowerCase())) continue;
      const merchantId = merchantIds.get(listing.id);
      if (merchantId) articleMerchantRows.push({ article_id: articleId, merchant_id: merchantId });
    }
  }

  for (const section of seedPlan.magazineSections) {
    const articleId = articleIds.get(`magazine-${seedPlan.magazineEdition.slug}-${section.id}`);
    if (!articleId) continue;

    for (const event of seedPlan.eventListings) {
      if (!section.title.toLowerCase().includes(firstKeyword(event.name))) continue;
      const eventId = eventIds.get(event.id);
      if (eventId) articleEventRows.push({ article_id: articleId, event_id: eventId });
    }
  }

  await upsertRows("article_merchants", uniqueRows(articleMerchantRows, (row) => `${row.article_id}:${row.merchant_id}`));
  await upsertRows("article_events", uniqueRows(articleEventRows, (row) => `${row.article_id}:${row.event_id}`));
}

async function seedAds(ads) {
  for (const ad of ads) {
    const imageUrl = await uploadMaybe(ad.image_url, `ads/${slugify(ad.placement)}/${slugify(ad.title)}`);
    const payload = {
      ...ad,
      image_url: imageUrl,
      metadata_json: compactJson(ad.metadata_json || {}),
      start_date: "2026-05-01T00:00:00+10:00",
      end_date: null,
      click_count: 0,
      impression_count: 0,
    };

    const { data: existing, error: selectError } = await supabase
      .from("ads")
      .select("id")
      .eq("title", payload.title)
      .eq("placement", payload.placement)
      .maybeSingle();

    if (selectError) throw selectError;

    if (existing?.id) {
      const { error } = await supabase.from("ads").update(payload).eq("id", existing.id);
      if (error) throw error;
    } else {
      const { error } = await supabase.from("ads").insert(payload);
      if (error) throw error;
    }
  }
}

async function upsertRows(table, rows, onConflict, chunkSize = 50) {
  if (!rows.length) return;

  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize);
    const query = supabase.from(table).upsert(chunk, onConflict ? { onConflict } : undefined);
    const { error } = await query;
    if (error) {
      throw new Error(`${table} upsert failed: ${error.message}`);
    }
  }

  console.log(`Seeded ${rows.length} ${table}`);
}

async function selectIdMap(table, keyColumn) {
  const map = new Map();
  let from = 0;
  const pageSize = 1000;

  while (true) {
    const { data, error } = await supabase
      .from(table)
      .select(`id, ${keyColumn}`)
      .range(from, from + pageSize - 1);

    if (error) throw error;
    for (const row of data || []) {
      map.set(row[keyColumn], row.id);
    }

    if (!data || data.length < pageSize) break;
    from += pageSize;
  }

  return map;
}

async function ensureImageProvider() {
  if (!IMAGE_PROVIDERS.has(imageProvider)) {
    throw new Error(`Unsupported image provider "${imageProvider}". Use "cloudinary" or "supabase".`);
  }

  if (imageProvider === "cloudinary") {
    requireEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME");
    if (!cloudinaryUploadPreset) {
      requireEnv("CLOUDINARY_API_KEY");
      requireEnv("CLOUDINARY_API_SECRET");
    }
    console.log(`Using Cloudinary for seed images: ${cloudinaryFolder}`);
    return;
  }

  await ensureAssetBucket();
}

async function ensureAssetBucket() {
  const { error } = await supabase.storage.createBucket(bucketName, {
    public: true,
    fileSizeLimit: 15 * 1024 * 1024,
  });

  if (!error) {
    console.log(`Created storage bucket ${bucketName}`);
    return;
  }

  if (error.message?.toLowerCase().includes("already exists") || error.statusCode === "409") {
    return;
  }

  throw new Error(`Could not create storage bucket ${bucketName}: ${error.message}`);
}

async function uploadMaybe(value, destinationBase) {
  if (!value || skipImages) return value || null;
  if (IMAGE_CACHE.has(value)) return IMAGE_CACHE.get(value);

  if (imageProvider === "cloudinary") {
    const uploaded = await uploadToCloudinary(value, destinationBase);
    IMAGE_CACHE.set(value, uploaded);
    return uploaded;
  }

  const asset = await readAsset(value);
  if (!asset) {
    IMAGE_CACHE.set(value, value);
    return value;
  }

  const uploadPath = `${destinationBase}${asset.ext}`;
  const { error } = await supabase.storage.from(bucketName).upload(uploadPath, asset.body, {
    contentType: asset.contentType,
    upsert: true,
  });

  if (error) {
    console.warn(`Warning: failed to upload ${value}: ${error.message}`);
    IMAGE_CACHE.set(value, value);
    return value;
  }

  const { data } = supabase.storage.from(bucketName).getPublicUrl(uploadPath);
  IMAGE_CACHE.set(value, data.publicUrl);
  return data.publicUrl;
}

async function uploadToCloudinary(value, destinationBase) {
  const isRemote = /^https?:\/\//i.test(value);
  if (isRemote && !uploadRemoteImages) return value;

  const cloudName = requireEnv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME");
  const publicId = `${cloudinaryFolder}/${destinationBase}`
    .split("/")
    .map((segment) => slugify(segment) || "asset")
    .join("/");
  const file = await cloudinaryFilePayload(value, publicId);
  if (!file) return value;

  if (cloudinaryPresetAvailable && cloudinaryUploadPreset) {
    const unsigned = await sendCloudinaryUpload(cloudName, {
      file,
      publicId,
      uploadPreset: cloudinaryUploadPreset,
    });

    if (unsigned.ok) return unsigned.url;

    if (unsigned.message.toLowerCase().includes("upload preset not found")) {
      cloudinaryPresetAvailable = false;
      console.warn("Warning: Cloudinary upload preset was not found. Falling back to signed Cloudinary uploads for this run.");
    } else {
      console.warn(`Warning: Cloudinary preset upload failed for ${value}: ${unsigned.message}`);
    }
  }

  const apiKey = requireEnv("CLOUDINARY_API_KEY");
  const apiSecret = requireEnv("CLOUDINARY_API_SECRET");
  const signed = await sendCloudinaryUpload(cloudName, {
    apiKey,
    apiSecret,
    file,
    publicId,
    signed: true,
  });

  if (signed.ok) return signed.url;

  const message = `Cloudinary upload failed for ${value}: ${signed.message}`;
  if (allowImageFallback) {
    console.warn(`Warning: ${message}`);
    return value;
  }

  throw new Error(message);
}

async function cloudinaryFilePayload(value, publicId) {
  if (/^https?:\/\//i.test(value)) return value;

  const asset = await readAsset(value);
  if (!asset) return null;

  return {
    blob: new Blob([asset.body], { type: asset.contentType }),
    fileName: `${path.basename(publicId)}${asset.ext}`,
  };
}

async function sendCloudinaryUpload(cloudName, options) {
  const body = new FormData();
  body.append("public_id", options.publicId);

  if (typeof options.file === "string") {
    body.append("file", options.file);
  } else {
    body.append("file", options.file.blob, options.file.fileName);
  }

  if (options.uploadPreset) {
    body.append("upload_preset", options.uploadPreset);
  }

  if (options.signed) {
    const timestamp = Math.floor(Date.now() / 1000).toString();
    const uploadParams = {
      overwrite: "true",
      public_id: options.publicId,
      timestamp,
    };
    const signature = signCloudinaryParams(uploadParams, options.apiSecret);

    body.append("api_key", options.apiKey);
    body.append("overwrite", uploadParams.overwrite);
    body.append("signature", signature);
    body.append("timestamp", timestamp);
  }

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
    method: "POST",
    body,
  });

  const data = await response.json();
  if (!response.ok) {
    return {
      ok: false,
      message: data.error?.message || response.statusText,
    };
  }

  return {
    ok: true,
    url: data.secure_url || data.url,
  };
}

function signCloudinaryParams(params, apiSecret) {
  const payload = Object.entries(params)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  return crypto.createHash("sha1").update(`${payload}${apiSecret}`).digest("hex");
}

async function readAsset(value) {
  if (/^https?:\/\//i.test(value)) {
    if (!uploadRemoteImages) return null;

    const response = await fetch(value);
    if (!response.ok) {
      console.warn(`Warning: failed to fetch remote image ${value}: ${response.status}`);
      return null;
    }

    const arrayBuffer = await response.arrayBuffer();
    const contentType = response.headers.get("content-type") || "application/octet-stream";
    return {
      body: Buffer.from(arrayBuffer),
      contentType,
      ext: extensionFromUrl(value) || extensionFromContentType(contentType),
    };
  }

  const localPath = resolveLocalAssetPath(value);
  if (!localPath || !fsSync.existsSync(localPath)) return null;

  const body = await fs.readFile(localPath);
  const ext = path.extname(localPath).toLowerCase() || ".bin";
  return {
    body,
    contentType: contentTypeFromExtension(ext),
    ext,
  };
}

function resolveLocalAssetPath(value) {
  if (value.startsWith("app/")) return path.join(ROOT, value);
  if (value.startsWith("/")) return path.join(ROOT, "public", value);
  return path.join(ROOT, value);
}

async function embeddingFor(table, slug, text) {
  if (!EMBEDDABLE_TABLES.has(table) || skipEmbeddings || !process.env.GEMINI_API_KEY) return null;
  const normalized = text.trim().replace(/\s+/g, " ");
  if (!normalized) return null;

  const cacheKey = `${table}:${slug}:${normalized}`;
  if (EMBEDDING_CACHE.has(cacheKey)) return EMBEDDING_CACHE.get(cacheKey);

  const model = process.env.GEMINI_EMBEDDING_MODEL || "gemini-embedding-2";
  const dimensions = Number(process.env.GEMINI_EMBEDDING_DIMENSIONS || 1536);
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:embedContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      content: {
        parts: [{ text: normalized }],
      },
      output_dimensionality: dimensions,
    }),
  });

  if (!response.ok) {
    const message = `Gemini embedding failed for ${table}/${slug}: ${response.status} ${response.statusText}`;
    if (requireEmbeddings) throw new Error(message);
    console.warn(`Warning: ${message}`);
    return null;
  }

  const data = await response.json();
  const embedding = data.embedding?.values || data.embeddings?.[0]?.values || null;

  if (!embedding?.length) {
    const message = `Gemini embedding response was empty for ${table}/${slug}`;
    if (requireEmbeddings) throw new Error(message);
    console.warn(`Warning: ${message}`);
    return null;
  }

  if (embedding.length !== dimensions) {
    throw new Error(`Gemini returned ${embedding.length} dimensions for ${table}/${slug}; expected ${dimensions}.`);
  }

  EMBEDDING_CACHE.set(cacheKey, embedding);
  return embedding;
}

function primaryMerchantCategory(listing) {
  return listing.categories.find((category) => !["deals", "events", "markets"].includes(category)) || listing.categories[0];
}

function tagSlugsForListing(listing) {
  return [
    ...listing.categories,
    ...(listing.tags || []),
    listing.trade,
    listing.cuisine,
    listing.classType,
    listing.eventCategory,
    listing.priceTransparency,
    listing.priceRange,
  ]
    .filter(Boolean)
    .map((value) => slugify(String(value)));
}

function addArticleTagRows(rows, articleId, tagIds, values) {
  if (!articleId) return;

  for (const value of values.filter(Boolean)) {
    const tagId = tagIds.get(slugify(String(value)));
    if (tagId) rows.push({ article_id: articleId, tag_id: tagId });
  }
}

function buildListingSummary(listing, review) {
  return [
    listing.name,
    listing.description,
    `Suburb: ${listing.suburb}`,
    `Categories: ${listing.categories.join(", ")}`,
    listing.trade ? `Trade: ${listing.trade}` : null,
    listing.cuisine ? `Cuisine: ${listing.cuisine}` : null,
    listing.classType ? `Class type: ${listing.classType}` : null,
    listing.ageRange ? `Age range: ${listing.ageRange}` : null,
    listing.priceTransparency ? `Price transparency: ${listing.priceTransparency}` : null,
    listing.rating ? `Rating: ${listing.rating}` : null,
    listing.googleReviewCount ? `Google reviews: ${listing.googleReviewCount}` : null,
    listing.offer ? `Offer: ${listing.offer}` : null,
    review ? `Latest review by ${review.author}: ${review.text}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function buildEventDescription(listing) {
  return [
    listing.description,
    listing.date ? `Date: ${listing.date}` : null,
    listing.time ? `Time: ${listing.time}` : null,
    listing.venue ? `Venue: ${listing.venue}` : null,
    listing.offer ? `Offer: ${listing.offer}` : null,
    listing.tags?.length ? `Tags: ${listing.tags.join(", ")}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function buildPropertyContent(listing) {
  return [
    listing.description,
    listing.propertyStatus ? `Status: ${listing.propertyStatus}` : null,
    listing.propertyType ? `Type: ${listing.propertyType}` : null,
    listing.price ? `Price: ${listing.price}` : null,
    listing.bedrooms ? `Bedrooms: ${listing.bedrooms}` : null,
    listing.bathrooms ? `Bathrooms: ${listing.bathrooms}` : null,
    listing.agent ? `Agent: ${listing.agent}` : null,
    listing.agency ? `Agency: ${listing.agency}` : null,
    listing.listedDate ? `Listed date: ${listing.listedDate}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function trustScore(listing) {
  if (!listing.rating) return 70;
  const reviewBonus = Math.min(10, Math.floor((listing.googleReviewCount || 0) / 50));
  return Math.min(100, Number((listing.rating * 18 + reviewBonus).toFixed(2)));
}

function parseOfferExpiry(value) {
  if (!value || value.toLowerCase() === "ongoing") return null;
  const parsed = parseListingDate(value, "11:59pm");
  return parsed || null;
}

function parseEditorialDate(value) {
  const match = value.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!match) return "2026-05-01T08:00:00+10:00";
  return dateString(Number(match[1]), match[2], Number(match[3]), "08:00");
}

function parseListingDate(value, timeValue) {
  if (!value) return null;

  const rangeMatch = value.match(/\b\w+\s+(\d{1,2})\s+[-–]\s+\w+\s+\d{1,2}\s+([A-Za-z]+)\s+(\d{4})/);
  if (rangeMatch) {
    return dateString(Number(rangeMatch[1]), rangeMatch[2], Number(rangeMatch[3]), parseTime(timeValue));
  }

  const match = value.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
  if (!match) return null;

  return dateString(Number(match[1]), match[2], Number(match[3]), parseTime(timeValue));
}

function parseTime(value) {
  if (!value) return "09:00";
  const match = value.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
  if (!match) return "09:00";

  let hour = Number(match[1]);
  const minute = match[2] || "00";
  const period = match[3].toLowerCase();
  if (period === "pm" && hour < 12) hour += 12;
  if (period === "am" && hour === 12) hour = 0;

  return `${String(hour).padStart(2, "0")}:${minute}`;
}

function dateString(day, month, year, time) {
  const monthIndex = monthNumber(month);
  if (!monthIndex) return null;
  return `${year}-${String(monthIndex).padStart(2, "0")}-${String(day).padStart(2, "0")}T${time}:00${SYDNEY_OFFSET}`;
}

function addHours(value, hours) {
  const date = new Date(value);
  date.setHours(date.getHours() + hours);
  return date.toISOString();
}

function monthNumber(name) {
  const months = {
    jan: 1,
    january: 1,
    feb: 2,
    february: 2,
    mar: 3,
    march: 3,
    apr: 4,
    april: 4,
    may: 5,
    jun: 6,
    june: 6,
    jul: 7,
    july: 7,
    aug: 8,
    august: 8,
    sep: 9,
    september: 9,
    oct: 10,
    october: 10,
    nov: 11,
    november: 11,
    dec: 12,
    december: 12,
  };

  return months[String(name).toLowerCase()] || 0;
}

function slugify(value) {
  return String(value || "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function normalizedUrl(value) {
  if (!value || value === "#") return null;
  return value;
}

function uniqueRows(rows, keyFn) {
  return Array.from(new Map(rows.map((row) => [keyFn(row), row])).values());
}

function firstKeyword(value) {
  return slugify(value).split("-").find((part) => part.length > 3) || "";
}

function extensionFromUrl(value) {
  const pathname = new URL(value).pathname;
  const ext = path.extname(pathname).toLowerCase();
  return ext || null;
}

function extensionFromContentType(contentType) {
  if (contentType.includes("png")) return ".png";
  if (contentType.includes("webp")) return ".webp";
  if (contentType.includes("gif")) return ".gif";
  if (contentType.includes("pdf")) return ".pdf";
  return ".jpg";
}

function contentTypeFromExtension(ext) {
  const types = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".pdf": "application/pdf",
  };

  return types[ext] || "application/octet-stream";
}
