import type { DiscoveryConfig, DiscoveryItem } from "@/components/DiscoveryCategoryPage";

export const marketsConfig: DiscoveryConfig = {
  name: "Markets",
  group: "Discovery",
  tagline: "Weekend markets",
  blurb: "Farmers, artisan and night markets across the area.",
  countLabel: "markets",
  emptyTitle: "No markets yet",
  emptyBody: "Markets will become database-managed once the markets CRUD is added."
};

export const dealsConfig: DiscoveryConfig = {
  name: "Deals",
  group: "Discovery",
  tagline: "Save local",
  blurb: "Coupons, vouchers and limited-quantity local offers.",
  countLabel: "deals",
  emptyTitle: "No deals yet",
  emptyBody: "Deals will become database-managed once the offers CRUD is added."
};

export const playgroundsConfig: DiscoveryConfig = {
  name: "Playgrounds",
  group: "Discovery",
  tagline: "Run wild",
  blurb: "Parks, playgrounds and family spots worth the trip.",
  countLabel: "playgrounds",
  emptyTitle: "No playgrounds yet",
  emptyBody: "Playgrounds are static demo listings for now."
};

export const marketItems: DiscoveryItem[] = [
  {
    id: "little-bay-makers-market",
    slug: "little-bay-makers-market",
    name: "Little Bay Makers Market",
    description: "Monthly artisan market - food trucks, ceramics, candles.",
    suburb: "Little Bay",
    venueName: "The Coast Centre lawn",
    startsAt: "2026-06-07T09:00:00+10:00",
    category: "Artisan",
    tags: ["monthly", "food", "makers"],
    websiteUrl: "https://example.com/lbmm",
    imageUrl: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=900&h=500&fit=crop"
  },
  {
    id: "maroubra-farmers-market",
    slug: "maroubra-farmers-market",
    name: "Maroubra Farmers Market",
    description: "Weekly farmers market with fresh produce and bakery.",
    suburb: "Maroubra",
    venueName: "Maroubra Public School",
    startsAt: "2026-06-06T08:00:00+10:00",
    category: "Farmers",
    tags: ["weekly", "produce", "bakery"],
    imageUrl: "https://images.unsplash.com/photo-1472653431158-6364773b2a56?w=900&h=500&fit=crop"
  },
  {
    id: "chifley-night-market",
    slug: "chifley-night-market",
    name: "Chifley Night Market",
    description: "Street food, live music and local makers.",
    suburb: "Chifley",
    venueName: "Chifley Reserve",
    startsAt: "2026-06-26T17:00:00+10:00",
    category: "Night market",
    tags: ["music", "street-food", "makers"],
    imageUrl: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=900&h=500&fit=crop"
  }
];

export const dealItems: DiscoveryItem[] = [
  {
    id: "bay-pizzeria-two-for-one",
    slug: "bay-pizzeria-two-for-one",
    name: "The Bay Pizzeria",
    description: "Wood-fired Neapolitan pizzas and house-made pasta on the headland.",
    suburb: "Little Bay",
    category: "Eats",
    tags: ["pizza", "tuesday", "local"],
    offer: "Tuesdays: 2-for-1 wood-fired pizzas",
    offerExpires: "Ongoing",
    websiteUrl: "https://example.com/baypizzeria",
    imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&h=500&fit=crop",
    rating: 4.6
  },
  {
    id: "coast-strength-two-weeks",
    slug: "coast-strength-two-weeks",
    name: "Coast Strength Co.",
    description: "Strength-focused PT studio and small-group training.",
    suburb: "Maroubra",
    category: "Wellness",
    tags: ["gym", "trial", "fitness"],
    offer: "2 weeks unlimited for $49",
    websiteUrl: "https://example.com/coaststrength",
    imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&h=500&fit=crop",
    rating: 4.8
  }
];

export const playgroundItems: DiscoveryItem[] = [
  {
    id: "pine-park-playground",
    slug: "pine-park-playground",
    name: "Pine Park Playground",
    description: "Shaded nature playground with toddler section and BBQs.",
    suburb: "Little Bay",
    address: "Pine Ave, Little Bay",
    category: "Playground",
    tags: ["kids", "bbq", "shade"],
    imageUrl: "https://images.unsplash.com/photo-1596997000103-e597b3ca50df?w=900&h=500&fit=crop"
  },
  {
    id: "arthur-byrne-reserve",
    slug: "arthur-byrne-reserve",
    name: "Arthur Byrne Reserve",
    description: "Beachside reserve - large playground, skate park, cafe.",
    suburb: "Maroubra",
    address: "Marine Pde, Maroubra",
    category: "Reserve",
    tags: ["kids", "beach", "skate"],
    imageUrl: "https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?w=900&h=500&fit=crop"
  }
];
