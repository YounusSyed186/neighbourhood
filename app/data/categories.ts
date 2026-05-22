export type CategorySlug =
  | "eats"
  | "tradies"
  | "wellness"
  | "classes"
  | "property"
  | "charities"
  | "events"
  | "markets"
  | "playgrounds"
  | "deals";

export type CategoryGroup = "Services" | "Discovery";

export interface CategoryDef {
  slug: CategorySlug;
  name: string;
  group: CategoryGroup;
  blurb: string;
  tagline: string;
  imageUrl?: string;
  navImageUrl?: string;
}

export const CATEGORIES: Record<CategorySlug, CategoryDef> = {
  eats: {
    slug: "eats",
    name: "Eats",
    group: "Services",
    blurb: "Restaurants, cafés, pubs, bakeries and takeaway across the neighbourhood.",
    tagline: "Where the locals eat",
  },
  tradies: {
    slug: "tradies",
    name: "Tradies",
    group: "Services",
    blurb: "Sparkies, plumbers, painters, cleaners — vetted local pros.",
    tagline: "Vetted local pros",
  },
  wellness: {
    slug: "wellness",
    name: "Wellness",
    group: "Services",
    blurb: "Gyms, yoga, pilates, PTs and health practitioners nearby.",
    tagline: "Body & mind",
  },
  classes: {
    slug: "classes",
    name: "Classes",
    group: "Services",
    blurb: "Music, art, dance, sport and learning classes for all ages.",
    tagline: "Learn something new",
  },
  property: {
    slug: "property",
    name: "Property",
    group: "Services",
    blurb: "Sold, for sale, for rent — and the quiet off-market listings.",
    tagline: "Bricks & mortar",
  },
  charities: {
    slug: "charities",
    name: "Charities",
    group: "Services",
    blurb: "Local causes, community groups and ways to give back.",
    tagline: "Give back local",
  },
  events: {
    slug: "events",
    name: "Events",
    group: "Discovery",
    blurb: "Family, kids and citywide highlights — all on one calendar.",
    tagline: "What's on",
  },
  markets: {
    slug: "markets",
    name: "Markets",
    group: "Discovery",
    blurb: "Farmers, artisan and night markets across the area.",
    tagline: "Weekend markets",
  },
  playgrounds: {
    slug: "playgrounds",
    name: "Playgrounds",
    group: "Discovery",
    blurb: "Parks, playgrounds and family spots worth the trip.",
    tagline: "Run wild",
  },
  deals: {
    slug: "deals",
    name: "Deals",
    group: "Discovery",
    blurb: "Coupons, vouchers and limited-quantity local offers.",
    tagline: "Save local",
  },
};

export const CATEGORY_LIST = Object.values(CATEGORIES);
