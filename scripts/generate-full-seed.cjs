const fs = require("fs");
const vm = require("vm");

const src = fs.readFileSync("../neighbourhood-mainzip/app/data/listings.ts", "utf8");
const start = src.indexOf("export const LISTINGS");
const end = src.indexOf("export const ALL_SUBURBS");
const code = src
  .slice(start, end)
  .replace(/export const LISTINGS:\s*ListingItem\[\]\s*=/, "const LISTINGS =");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${code}\nthis.LISTINGS = LISTINGS;`, ctx);

const directoryCategories = ["eats", "tradies", "wellness", "classes", "property", "charities"];
const excludedBusinessCategories = ["events", "markets", "playgrounds"];

const listings = ctx.LISTINGS;
const businessListings = listings.filter(
  (listing) => !listing.categories.some((category) => excludedBusinessCategories.includes(category))
);
const eventListings = listings.filter((listing) =>
  listing.categories.some((category) => ["events", "markets"].includes(category))
);

const categoryMap = {
  eats: ["eats", "Food & Hospitality"],
  tradies: ["tradies", "Trades & Services"],
  wellness: ["wellness", "Health & Wellness"],
  classes: ["classes", "Education & Kids"],
  property: ["property", "Property & Real Estate"],
  charities: ["charities", "Community & Non-Profit"]
};

const eventCategoryMeta = {
  family: ["users", "#f97316"],
  "kids-and-family": ["baby", "#22c55e"],
  "food-and-drink": ["utensils", "#ef4444"],
  trivia: ["brain", "#8b5cf6"],
  music: ["music", "#0ea5e9"],
  market: ["store", "#14b8a6"]
};

const eventSchedule = {
  "vivid-kids-night": ["2026-05-23 17:30:00+10", "2026-05-23 20:00:00+10"],
  "mothers-day-long-lunch": ["2026-05-11 12:00:00+10", null],
  "winter-jazz-festival": ["2026-06-12 18:00:00+10", "2026-06-14 23:00:00+10"],
  "kids-easter-egg-hunt": ["2026-04-04 09:30:00+10", null],
  "malabar-vintage-fair": ["2026-05-18 10:00:00+10", "2026-05-18 15:00:00+10"]
};

const primaryCategory = (listing) =>
  directoryCategories.find((category) => listing.categories.includes(category)) || "eats";

const subcategoryName = (listing) => {
  const category = primaryCategory(listing);
  if (category === "eats") return listing.cuisine || "Food & Drink";
  if (category === "tradies") return listing.trade || "Trade Service";
  if (category === "wellness") return listing.classType || "Wellness";
  if (category === "classes") return listing.classType || "Class";
  if (category === "property") return listing.propertyType || "Property";
  if (category === "charities") return "Community Group";
  return "General";
};

const eventCategoryName = (listing) => listing.eventCategory || (listing.categories.includes("markets") ? "Market" : "Event");

const cleanText = (value) =>
  String(value || "")
    .replace(/\u00e9/g, "e")
    .replace(/\u00e8/g, "e")
    .replace(/\u00e1/g, "a")
    .replace(/\u00e0/g, "a")
    .replace(/\u00f6/g, "o")
    .replace(/\u00fc/g, "u")
    .replace(/\u2018/g, "'")
    .replace(/\u2019/g, "'")
    .replace(/\u201c/g, '"')
    .replace(/\u201d/g, '"')
    .replace(/\u2013/g, "-")
    .replace(/\u2014/g, "-")
    .replace(/\u00c3\u00a9/g, "e")
    .replace(/\u00c3\u00a8/g, "e")
    .replace(/\u00c3\u00a1/g, "a")
    .replace(/\u00c3\u00a0/g, "a")
    .replace(/\u00c3\u00b6/g, "o")
    .replace(/\u00c3\u00bc/g, "u")
    .replace(/\u00e2\u20ac\u2122/g, "'")
    .replace(/\u00e2\u20ac\u02dc/g, "'")
    .replace(/\u00e2\u20ac\u0153/g, '"')
    .replace(/\u00e2\u20ac\ufffd/g, '"')
    .replace(/\u00e2\u20ac\u201c/g, "-")
    .replace(/\u00e2\u20ac\u201d/g, "-")
    .replace(/\u00c2/g, "");

const slugify = (value) =>
  cleanText(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "item";

const sqlValue = (value) => {
  if (value == null || value === "") return "null";
  return `'${cleanText(value).replace(/'/g, "''")}'`;
};

const sqlTextArray = (values) => {
  const clean = [...new Set((values || []).filter(Boolean))];
  if (clean.length === 0) return "'{}'::text[]";
  return `array[${clean.map(sqlValue).join(", ")}]::text[]`;
};

const sqlTimestamp = (value) => (value ? `${sqlValue(value)}::timestamptz` : "null::timestamptz");

const adminCte =
  "with seed_admin as (select id from public.users where role = 'admin' order by created_at limit 1), " +
  "fallback_admin as (select coalesce((select id from seed_admin), (select id from auth.users order by created_at limit 1)) as id)";

const allSeedListings = [...businessListings, ...eventListings];
const suburbs = [...new Set(allSeedListings.map((listing) => listing.suburb).filter(Boolean))].sort();
const categories = Object.values(categoryMap);
const subcategories = [
  ...new Map(
    businessListings.map((listing) => {
      const category = primaryCategory(listing);
      const name = subcategoryName(listing);
      return [`${category}|${name}`, { category, name, slug: slugify(name) }];
    })
  ).values()
].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
const eventCategories = [
  ...new Map(
    eventListings.map((listing) => {
      const name = eventCategoryName(listing);
      const slug = slugify(name);
      const [icon, color] = eventCategoryMeta[slug] || ["calendar-days", "#f97316"];
      return [slug, { slug, name, icon, color }];
    })
  ).values()
].sort((a, b) => a.name.localeCompare(b.name));

const eventGroups = [
  {
    slug: "family-fun-guide",
    name: "Family Fun Guide",
    description: "Kid-friendly events, storytime, music mornings and family days around the neighbourhood.",
    startsAt: "2026-04-04 09:30:00+10",
    endsAt: "2026-05-23 20:00:00+10",
    events: ["kids-easter-egg-hunt", "toddler-music-morning", "kids-storytime", "vivid-kids-night"]
  },
  {
    slug: "local-markets-guide",
    name: "Local Markets Guide",
    description: "Farmers markets, makers markets, night markets and vintage finds across the local suburbs.",
    startsAt: "2026-05-18 10:00:00+10",
    endsAt: null,
    events: ["little-bay-makers-market", "maroubra-farmers-market", "chifley-night-market", "malabar-vintage-fair"]
  },
  {
    slug: "little-bay-whats-on",
    name: "Little Bay What's On",
    description: "Recurring community events and local highlights for Little Bay.",
    startsAt: null,
    endsAt: null,
    events: ["toddler-music-morning", "headland-trivia-night", "little-bay-makers-market"]
  },
  {
    slug: "winter-weekend-highlights",
    name: "Winter Weekend Highlights",
    description: "Food, music and local weekend picks for the cooler months.",
    startsAt: "2026-05-11 12:00:00+10",
    endsAt: "2026-06-14 23:00:00+10",
    events: ["mothers-day-long-lunch", "winter-jazz-festival", "malabar-vintage-fair"]
  }
];

const seedHeader = [
  "-- Seed generated from neighbourhood-mainzip/app/data/listings.ts",
  "-- Run after these migrations:",
  "--   202606020001_clean_events_admin.sql",
  "--   202606030001_business_management.sql",
  "-- Requires at least one auth.users row; created_by uses the first public.users admin or first auth user.",
  ""
];

const suburbLines = [
  ...seedHeader,
  "-- 01: Suburbs. Run this before business and event seeds.",
  "",
  adminCte,
  "insert into public.suburbs (slug, name, state, is_active, created_by) values",
  `${suburbs
    .map((suburb) => `  (${sqlValue(slugify(suburb))}, ${sqlValue(suburb)}, 'NSW', true, (select id from fallback_admin))`)
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, state = excluded.state, is_active = excluded.is_active;`
];

const businessLines = [
  ...seedHeader,
  "-- 02: Business directory. Run after suburb seed.",
  "",
  adminCte,
  "insert into public.business_categories (slug, name, description, sort_order, is_active, created_by) values",
  `${categories
    .map(
      ([slug, name], index) =>
        `  (${sqlValue(slug)}, ${sqlValue(name)}, ${sqlValue(`Imported from legacy listing category ${slug}.`)}, ${
          index + 1
        }, true, (select id from fallback_admin))`
    )
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, is_active = excluded.is_active;`
  ,
  "",
  adminCte,
  "insert into public.business_subcategories (category_id, slug, name, sort_order, is_active, created_by) values",
  `${subcategories
    .map(
      (subcategory, index) =>
        `  ((select id from public.business_categories where slug = ${sqlValue(subcategory.category)}), ${sqlValue(
          subcategory.slug
        )}, ${sqlValue(subcategory.name)}, ${index + 1}, true, (select id from fallback_admin))`
    )
    .join(",\n")}\non conflict (slug) do update set category_id = excluded.category_id, name = excluded.name, sort_order = excluded.sort_order, is_active = excluded.is_active;`
  ,
  "",
  adminCte,
  "insert into public.businesses (slug, business_name, category_id, subcategory_id, suburb_id, mobile, email, website_url, instagram_url, address_line_1, description, logo_url, cover_image_url, tags, sponsor, status, created_by) values",
  `${businessListings
    .map((listing) => {
      const category = primaryCategory(listing);
      const subcategory = subcategoryName(listing);
      const tags = [
        ...(listing.tags || []),
        ...listing.categories.filter((item) => item !== "deals"),
        ...(listing.offer ? ["deal"] : []),
        ...(listing.trade ? [listing.trade] : []),
        ...(listing.cuisine ? [listing.cuisine] : []),
        ...(listing.classType ? [listing.classType] : []),
        ...(listing.propertyStatus ? [listing.propertyStatus] : [])
      ];

      return `  (${sqlValue(slugify(listing.id || listing.name))}, ${sqlValue(
        listing.name
      )}, (select id from public.business_categories where slug = ${sqlValue(
        category
      )}), (select id from public.business_subcategories where slug = ${sqlValue(
        slugify(subcategory)
      )}), (select id from public.suburbs where slug = ${sqlValue(slugify(listing.suburb))}), ${sqlValue(
        listing.phone
      )}, ${sqlValue(listing.email)}, ${sqlValue(listing.website)}, ${sqlValue(listing.instagram)}, ${sqlValue(
        listing.address
      )}, ${sqlValue(listing.description)}, ${sqlValue(listing.logoUrl)}, ${sqlValue(
        listing.imageUrl
      )}, ${sqlTextArray(tags)}, ${listing.offer ? "true" : "false"}, 'published', (select id from fallback_admin))`;
    })
    .join(",\n")}\non conflict (slug) do update set business_name = excluded.business_name, category_id = excluded.category_id, subcategory_id = excluded.subcategory_id, suburb_id = excluded.suburb_id, mobile = excluded.mobile, email = excluded.email, website_url = excluded.website_url, instagram_url = excluded.instagram_url, address_line_1 = excluded.address_line_1, description = excluded.description, logo_url = excluded.logo_url, cover_image_url = excluded.cover_image_url, tags = excluded.tags, sponsor = excluded.sponsor, status = excluded.status;`
];

const eventLines = [
  ...seedHeader,
  "-- 03: Events. Run after suburb seed.",
  "-- Events use public.events.suburb_id and leave the legacy text suburb column null.",
  "",
  "insert into public.event_categories (slug, name, description, icon, color, sort_order, is_active) values",
  `${eventCategories
    .map(
      (category, index) =>
        `  (${sqlValue(category.slug)}, ${sqlValue(category.name)}, ${sqlValue(
          `Imported from legacy event category ${category.name}.`
        )}, ${sqlValue(category.icon)}, ${sqlValue(category.color)}, ${index + 1}, true)`
    )
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, description = excluded.description, icon = excluded.icon, color = excluded.color, sort_order = excluded.sort_order, is_active = excluded.is_active;`
  ,
  "",
  "insert into public.events (event_category_id, suburb_id, slug, name, description, suburb, venue_name, venue_address, start_at, end_at, entered_by, source, tags, website_url, image_url, status, published_at) values",
  `${eventListings
    .map((listing) => {
      const [startAt, endAt] = eventSchedule[listing.id] || [null, null];
      const category = eventCategoryName(listing);
      const scheduleLines = [listing.description, listing.date && `Date: ${listing.date}`, listing.time && `Time: ${listing.time}`];
      const tags = [
        ...(listing.tags || []),
        ...listing.categories,
        category,
        ...(listing.offer ? ["deal"] : []),
        ...(listing.ageRange ? [listing.ageRange] : [])
      ];

      return `  ((select id from public.event_categories where slug = ${sqlValue(
        slugify(category)
      )}), (select id from public.suburbs where slug = ${sqlValue(slugify(listing.suburb))}), ${sqlValue(
        slugify(listing.id || listing.name)
      )}, ${sqlValue(listing.name)}, ${sqlValue(scheduleLines.filter(Boolean).join("\n"))}, null, ${sqlValue(
        listing.venue
      )}, ${sqlValue(listing.address)}, ${sqlTimestamp(startAt)}, ${sqlTimestamp(endAt)}, 'NVAdmin', 'legacy-listings', ${sqlTextArray(
        tags
      )}, ${sqlValue(listing.website)}, ${sqlValue(listing.imageUrl)}, 'published', now())`;
    })
    .join(",\n")}\non conflict (slug) do update set event_category_id = excluded.event_category_id, suburb_id = excluded.suburb_id, name = excluded.name, description = excluded.description, suburb = excluded.suburb, venue_name = excluded.venue_name, venue_address = excluded.venue_address, start_at = excluded.start_at, end_at = excluded.end_at, entered_by = excluded.entered_by, source = excluded.source, tags = excluded.tags, website_url = excluded.website_url, image_url = excluded.image_url, status = excluded.status, published_at = excluded.published_at;`
  ,
  "",
  "insert into public.event_groups (slug, name, description, cover_image_url, starts_at, ends_at, status, published_at) values",
  `${eventGroups
    .map(
      (group) =>
        `  (${sqlValue(group.slug)}, ${sqlValue(group.name)}, ${sqlValue(group.description)}, null, ${sqlTimestamp(
          group.startsAt
        )}, ${sqlTimestamp(group.endsAt)}, 'published', now())`
    )
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, description = excluded.description, cover_image_url = excluded.cover_image_url, starts_at = excluded.starts_at, ends_at = excluded.ends_at, status = excluded.status, published_at = excluded.published_at;`
  ,
  "",
  "insert into public.event_mappings (event_group_id, event_id, sort_order) values",
  `${eventGroups
    .flatMap((group) =>
      group.events.map(
        (eventSlug, index) =>
          `  ((select id from public.event_groups where slug = ${sqlValue(group.slug)}), (select id from public.events where slug = ${sqlValue(
            eventSlug
          )}), ${index + 1})`
      )
    )
    .join(",\n")}\non conflict (event_group_id, event_id) do update set sort_order = excluded.sort_order;`
];

const combinedLines = [
  "-- Full seed from neighbourhood-mainzip/app/data/listings.ts",
  "-- Run split files in supabase/seeds for easier editing, or run this combined file once.",
  "",
  ...suburbLines,
  "",
  ...businessLines,
  "",
  ...eventLines
];

const readmeLines = [
  "# Seeds",
  "",
  "Run these files after the migrations:",
  "",
  "1. `suburbs/001_suburbs.sql`",
  "2. `business/001_business_directory.sql`",
  "3. `events/001_events.sql`",
  "",
  "`combined/001_full_seed.sql` contains the same data in one file.",
  "",
  "Events use `events.suburb_id`; the legacy text `events.suburb` field is inserted as `null`.",
  "",
  "The event seed also creates `event_groups` and `event_mappings` after the events are inserted."
];

const writeSeed = (path, lines) => {
  fs.mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
  fs.writeFileSync(path, `${lines.join("\n")}\n`);
};

writeSeed("supabase/seeds/suburbs/001_suburbs.sql", suburbLines);
writeSeed("supabase/seeds/business/001_business_directory.sql", businessLines);
writeSeed("supabase/seeds/events/001_events.sql", eventLines);
writeSeed("supabase/seeds/combined/001_full_seed.sql", combinedLines);
writeSeed("supabase/full_seed_suburbs_businesses_events.sql", combinedLines);
writeSeed("supabase/seeds/README.md", readmeLines);

console.log(
  `Wrote split seeds: ${suburbs.length} suburbs, ${businessListings.length} businesses, ${subcategories.length} business subcategories, ${eventCategories.length} event categories, ${eventListings.length} events, ${eventGroups.length} event groups.`
);
