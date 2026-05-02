import type { CategorySlug } from "./categories";

export interface ListingItem {
  id: string;
  name: string;
  suburb: string;
  categories: CategorySlug[];
  description?: string;
  tags?: string[]; // e.g. "Kids", "Family"
  // Contact
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  instagram?: string;
  // Category-specific
  cuisine?: string;
  priceRange?: string; // $, $$, $$$
  rating?: number;
  trade?: string; // e.g. "Plumber", "Electrician"
  classType?: string; // e.g. "Music", "Art"
  ageRange?: string; // e.g. "3-5 yrs"
  propertyType?: string; // e.g. "House", "Apartment"
  propertyStatus?: "For sale" | "For rent" | "Sold" | "Off-market";
  price?: string; // formatted price string
  bedrooms?: number;
  bathrooms?: number;
  // Events / markets
  date?: string;
  time?: string;
  venue?: string;
  // Deals
  offer?: string; // triggers Deal listing
  offerExpires?: string;
}

const SUBURBS = ["Little Bay", "Malabar", "Maroubra", "Chifley", "Phillip Bay"];

export const LISTINGS: ListingItem[] = [
  // EATS
  {
    id: "the-bay-pizzeria",
    name: "The Bay Pizzeria",
    suburb: "Little Bay",
    categories: ["eats", "deals"],
    description: "Wood-fired Neapolitan pizzas and house-made pasta on the headland.",
    cuisine: "Italian",
    priceRange: "$$",
    rating: 4.6,
    website: "https://example.com/baypizzeria",
    phone: "(02) 9311 1234",
    address: "12 Pine Ave, Little Bay",
    offer: "Tuesdays: 2-for-1 wood-fired pizzas",
    offerExpires: "Ongoing",
  },
  {
    id: "malabar-coffee-co",
    name: "Malabar Coffee Co.",
    suburb: "Malabar",
    categories: ["eats"],
    description: "Tiny specialty café with single-origin beans and great banana bread.",
    cuisine: "Café",
    priceRange: "$",
    rating: 4.8,
    website: "https://example.com/malabarcoffee",
    instagram: "@malabarcoffee",
  },
  {
    id: "maroubra-fish-co",
    name: "Maroubra Fish Co.",
    suburb: "Maroubra",
    categories: ["eats", "deals"],
    description: "Fresh local seafood, takeaway and dine-in.",
    cuisine: "Seafood",
    priceRange: "$$",
    rating: 4.4,
    phone: "(02) 9344 5566",
    offer: "10% off whole-fish Wednesdays",
  },
  // TRADIES
  {
    id: "headland-electric",
    name: "Headland Electric",
    suburb: "Little Bay",
    categories: ["tradies"],
    description: "Licensed electrician — domestic and small commercial.",
    trade: "Electrician",
    rating: 4.9,
    phone: "0412 345 678",
    website: "https://example.com/headland-electric",
  },
  {
    id: "south-coast-plumbing",
    name: "South Coast Plumbing",
    suburb: "Maroubra",
    categories: ["tradies"],
    description: "Emergency plumbing, hot water and gas fitting.",
    trade: "Plumber",
    rating: 4.7,
    phone: "0411 222 333",
  },
  {
    id: "bay-paint-co",
    name: "Bay Paint Co.",
    suburb: "Malabar",
    categories: ["tradies", "deals"],
    description: "Interior and exterior painting — coastal-grade finishes.",
    trade: "Painter",
    rating: 4.6,
    phone: "0400 111 222",
    offer: "Free colour consultation in May",
  },
  // WELLNESS
  {
    id: "saltair-yoga",
    name: "Saltair Yoga",
    suburb: "Little Bay",
    categories: ["wellness", "classes", "deals"],
    description: "Vinyasa, yin and prenatal yoga overlooking the cliffs.",
    classType: "Yoga",
    rating: 4.9,
    website: "https://example.com/saltair",
    offer: "First class free for new locals",
  },
  {
    id: "headland-physio",
    name: "Headland Physio",
    suburb: "Maroubra",
    categories: ["wellness"],
    description: "Sports and rehab physiotherapy with on-site gym.",
    rating: 4.8,
    phone: "(02) 9311 9988",
    website: "https://example.com/headlandphysio",
  },
  // CLASSES
  {
    id: "little-bay-music-school",
    name: "Little Bay Music School",
    suburb: "Little Bay",
    categories: ["classes"],
    description: "Piano, guitar and voice lessons for kids and adults.",
    classType: "Music",
    ageRange: "5+ yrs",
    tags: ["Kids"],
    website: "https://example.com/lbms",
  },
  {
    id: "tiny-artists-studio",
    name: "Tiny Artists Studio",
    suburb: "Malabar",
    categories: ["classes"],
    description: "Process-led art classes for toddlers and preschoolers.",
    classType: "Art",
    ageRange: "2-5 yrs",
    tags: ["Kids"],
    instagram: "@tinyartiststudio",
  },
  {
    id: "maroubra-surf-school",
    name: "Maroubra Surf School",
    suburb: "Maroubra",
    categories: ["classes", "wellness"],
    description: "Group and private surf lessons, all levels.",
    classType: "Surf",
    ageRange: "6+ yrs",
    rating: 4.8,
    website: "https://example.com/maroubrasurf",
  },
  // PROPERTY
  {
    id: "12-pine-ave",
    name: "12 Pine Avenue",
    suburb: "Little Bay",
    categories: ["property"],
    description: "Renovated 3-bed terrace, walk to beach.",
    propertyType: "Terrace",
    propertyStatus: "For sale",
    price: "$2.45m guide",
    bedrooms: 3,
    bathrooms: 2,
    website: "https://example.com/12-pine",
  },
  {
    id: "8-cliff-rd",
    name: "8 Cliff Road",
    suburb: "Malabar",
    categories: ["property"],
    description: "Ocean-view 2-bed apartment, recently sold.",
    propertyType: "Apartment",
    propertyStatus: "Sold",
    price: "$1.62m",
    bedrooms: 2,
    bathrooms: 1,
  },
  {
    id: "44-beach-st",
    name: "44 Beach Street",
    suburb: "Maroubra",
    categories: ["property"],
    description: "Family home for rent, north-facing garden.",
    propertyType: "House",
    propertyStatus: "For rent",
    price: "$1,450 / wk",
    bedrooms: 4,
    bathrooms: 2,
  },
  // CHARITIES
  {
    id: "little-bay-community-garden",
    name: "Little Bay Community Garden",
    suburb: "Little Bay",
    categories: ["charities"],
    description: "Volunteer-run garden — open working bees every Saturday.",
    website: "https://example.com/lbcg",
  },
  {
    id: "coastal-surf-rescue",
    name: "Coastal Surf Rescue",
    suburb: "Maroubra",
    categories: ["charities"],
    description: "Local volunteer surf rescue — donations and new members welcome.",
    website: "https://example.com/csr",
  },
  // EVENTS (incl. kids)
  {
    id: "vivid-kids-night",
    name: "Vivid Kids — Family Light Walk",
    suburb: "Maroubra",
    categories: ["events"],
    description: "Family-friendly Vivid installations along the foreshore.",
    date: "Sat 23 May 2026",
    time: "5:30pm – 8:00pm",
    venue: "Maroubra Beach foreshore",
    tags: ["Kids"],
    website: "https://example.com/vivid-kids",
  },
  {
    id: "toddler-music-morning",
    name: "Toddler Music Morning",
    suburb: "Little Bay",
    categories: ["events", "classes"],
    description: "Sing-along and instrument play for under-5s.",
    date: "Every Wed",
    time: "10:00am",
    venue: "Little Bay Community Hall",
    tags: ["Kids"],
    ageRange: "0-5 yrs",
  },
  {
    id: "mothers-day-long-lunch",
    name: "Mother's Day Long Lunch",
    suburb: "Malabar",
    categories: ["events", "eats", "deals"],
    description: "Three-course Mother's Day lunch at The Bay Pizzeria.",
    date: "Sun 11 May 2026",
    time: "12:00pm",
    venue: "The Bay Pizzeria",
    offer: "$65pp incl. glass of bubbles",
    website: "https://example.com/mday",
  },
  // MARKETS
  {
    id: "little-bay-makers-market",
    name: "Little Bay Makers Market",
    suburb: "Little Bay",
    categories: ["markets", "events"],
    description: "Monthly artisan market — food trucks, ceramics, candles.",
    date: "First Sun of month",
    time: "9am – 2pm",
    venue: "The Coast Centre lawn",
    website: "https://example.com/lbmm",
  },
  {
    id: "maroubra-farmers-market",
    name: "Maroubra Farmers Market",
    suburb: "Maroubra",
    categories: ["markets"],
    description: "Weekly farmers market with fresh produce and bakery.",
    date: "Every Sat",
    time: "8am – 1pm",
    venue: "Maroubra Public School",
  },
  // PLAYGROUNDS
  {
    id: "pine-park-playground",
    name: "Pine Park Playground",
    suburb: "Little Bay",
    categories: ["playgrounds"],
    description: "Shaded nature playground with toddler section and BBQs.",
    tags: ["Kids"],
    address: "Pine Ave, Little Bay",
  },
  {
    id: "arthur-byrne-reserve",
    name: "Arthur Byrne Reserve",
    suburb: "Maroubra",
    categories: ["playgrounds"],
    description: "Beachside reserve — large playground, skate park, café.",
    tags: ["Kids"],
    address: "Marine Pde, Maroubra",
  },
];

export const ALL_SUBURBS = Array.from(new Set(LISTINGS.map((l) => l.suburb))).sort();

export function listingsForCategory(slug: CategorySlug): ListingItem[] {
  if (slug === "deals") {
    return LISTINGS.filter((l) => l.offer);
  }
  return LISTINGS.filter((l) => l.categories.includes(slug));
}
