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

const listings = ctx.LISTINGS.filter(
  (listing) => !listing.categories.some((category) => ["events", "markets", "playgrounds"].includes(category))
);

const categoryMap = {
  eats: ["eats", "Food & Hospitality"],
  tradies: ["tradies", "Trades & Services"],
  wellness: ["wellness", "Health & Wellness"],
  classes: ["classes", "Education & Kids"],
  property: ["property", "Property & Real Estate"],
  charities: ["charities", "Community & Non-Profit"]
};

const primaryCategory = (listing) =>
  ["eats", "tradies", "wellness", "classes", "property", "charities"].find((category) =>
    listing.categories.includes(category)
  ) || "eats";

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

const slugify = (value) =>
  String(value || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "item";

const sqlValue = (value) => {
  if (value == null || value === "") return "null";
  return `'${String(value).replace(/'/g, "''")}'`;
};

const sqlTextArray = (values) => {
  const clean = [...new Set((values || []).filter(Boolean))];
  if (clean.length === 0) return "'{}'::text[]";
  return `array[${clean.map(sqlValue).join(", ")}]::text[]`;
};

const lines = [];
lines.push("-- Seed business directory data from neighbourhood-mainzip/app/data/listings.ts");
lines.push("-- Run after 202606030001_business_management.sql.");
lines.push("-- Requires at least one auth.users row; created_by uses the first public.users admin or first auth user.");
lines.push("");

const adminCte =
  "with seed_admin as (select id from public.users where role = 'admin' order by created_at limit 1), " +
  "fallback_admin as (select coalesce((select id from seed_admin), (select id from auth.users order by created_at limit 1)) as id)";

const suburbs = [...new Set(listings.map((listing) => listing.suburb).filter(Boolean))].sort();
lines.push(adminCte);
lines.push("insert into public.suburbs (slug, name, state, is_active, created_by) values");
lines.push(
  `${suburbs
    .map((suburb) => `  (${sqlValue(slugify(suburb))}, ${sqlValue(suburb)}, 'NSW', true, (select id from fallback_admin))`)
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, state = excluded.state, is_active = excluded.is_active;`
);
lines.push("");

const categories = Object.values(categoryMap);
lines.push(adminCte);
lines.push("insert into public.business_categories (slug, name, description, sort_order, is_active, created_by) values");
lines.push(
  `${categories
    .map(
      ([slug, name], index) =>
        `  (${sqlValue(slug)}, ${sqlValue(name)}, ${sqlValue(`Imported from legacy listing category ${slug}.`)}, ${
          index + 1
        }, true, (select id from fallback_admin))`
    )
    .join(",\n")}\non conflict (slug) do update set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, is_active = excluded.is_active;`
);
lines.push("");

const subcategories = [
  ...new Map(
    listings.map((listing) => {
      const category = primaryCategory(listing);
      const name = subcategoryName(listing);
      return [`${category}|${name}`, { category, name, slug: slugify(name) }];
    })
  ).values()
].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));

lines.push(adminCte);
lines.push("insert into public.business_subcategories (category_id, slug, name, sort_order, is_active, created_by) values");
lines.push(
  `${subcategories
    .map(
      (subcategory, index) =>
        `  ((select id from public.business_categories where slug = ${sqlValue(subcategory.category)}), ${sqlValue(
          subcategory.slug
        )}, ${sqlValue(subcategory.name)}, ${index + 1}, true, (select id from fallback_admin))`
    )
    .join(",\n")}\non conflict (slug) do update set category_id = excluded.category_id, name = excluded.name, sort_order = excluded.sort_order, is_active = excluded.is_active;`
);
lines.push("");

lines.push(adminCte);
lines.push(
  "insert into public.businesses (slug, business_name, category_id, subcategory_id, suburb_id, mobile, email, website_url, instagram_url, address_line_1, description, logo_url, cover_image_url, tags, sponsor, status, created_by) values"
);
lines.push(
  `${listings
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
);

fs.writeFileSync("supabase/business_seed_from_legacy_listings.sql", lines.join("\n"));
console.log(`Wrote ${listings.length} businesses, ${suburbs.length} suburbs, ${subcategories.length} subcategories.`);
