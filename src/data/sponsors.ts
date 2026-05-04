import type { CategorySlug } from "./categories";

export interface Sponsor {
  id: string;
  name: string;
  blurb?: string;
  logoUrl?: string;
  imageUrl?: string;
  url?: string;
  ctaLabel?: string;
}

// Tier 1 — Homepage marquee strip
export const HOMEPAGE_SPONSORS: Sponsor[] = [
  { id: "ray-white-coast", name: "Ray White Coastline", url: "#" },
  { id: "bay-pizzeria", name: "The Bay Pizzeria", url: "#" },
  { id: "malabar-coffee", name: "Malabar Coffee Co.", url: "#" },
  { id: "sparky-joes", name: "Sparky Joe's Electrical", url: "#" },
  { id: "headland-dental", name: "Headland Dental", url: "#" },
  { id: "little-bay-pilates", name: "Little Bay Pilates", url: "#" },
  { id: "coastline-builders", name: "Coastline Builders", url: "#" },
  { id: "fresh-cut-gardens", name: "Fresh Cut Gardens", url: "#" },
];

// Tier 2 — One sponsor per service/category page hero
export const CATEGORY_SPONSORS: Partial<Record<CategorySlug, Sponsor>> = {
  eats: {
    id: "bay-pizzeria-hero",
    name: "The Bay Pizzeria",
    blurb: "Wood-fired pizzas on the headland — 2-for-1 every Tuesday.",
    logoUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Visit",
  },
  tradies: {
    id: "sparky-joes-hero",
    name: "Sparky Joe's Electrical",
    blurb: "Same-day local sparkies. Licensed & insured.",
    logoUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Book now",
  },
  wellness: {
    id: "little-bay-pilates-hero",
    name: "Little Bay Pilates",
    blurb: "Reformer & mat classes — first class free.",
    logoUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Try a class",
  },
  classes: {
    id: "headland-music-hero",
    name: "Headland Music School",
    blurb: "Piano, guitar & voice. Ages 5+.",
    logoUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Enrol",
  },
  property: {
    id: "ray-white-hero",
    name: "Ray White Coastline",
    blurb: "Selling the eastern beaches since 1998.",
    logoUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "List with us",
  },
  charities: {
    id: "headland-foodbank-hero",
    name: "Headland Food Bank",
    blurb: "Volunteer or donate — feeding 200 families weekly.",
    logoUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Get involved",
  },
  events: {
    id: "bay-events-hero",
    name: "Little Bay Events Co.",
    blurb: "Markets, parties & weekend pop-ups.",
    logoUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "What's on",
  },
  markets: {
    id: "maroubra-markets-hero",
    name: "Maroubra Farmers Market",
    blurb: "Saturdays 8–1 on the seawall.",
    logoUrl: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Visit",
  },
  playgrounds: {
    id: "kids-club-hero",
    name: "Coast Kids Club",
    blurb: "School-holiday programs by the beach.",
    logoUrl: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Book",
  },
  deals: {
    id: "deals-hero",
    name: "NV Locals Card",
    blurb: "Members save 10% at 80+ local businesses.",
    logoUrl: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?w=200&h=200&fit=crop",
    url: "#",
    ctaLabel: "Join free",
  },
};

// Tier 3 — One ad per tradie sub-bucket
export const BUCKET_SPONSORS: Record<string, Sponsor> = {
  plumbing: {
    id: "ad-plumbing",
    name: "Headland Plumbing",
    blurb: "Burst pipes, hot water, gas — 24/7 callouts across the eastern beaches. $0 quotes.",
    imageUrl: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Call now",
  },
  electric: {
    id: "ad-electric",
    name: "Sparky Joe's Electrical",
    blurb: "Same-day electricians for switchboards, lights, EV chargers and emergencies.",
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Book a sparky",
  },
  painting: {
    id: "ad-painting",
    name: "Coast Coat Painters",
    blurb: "Interior, exterior and feature walls — fully insured, 5-year workmanship guarantee.",
    imageUrl: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Free quote",
  },
  building: {
    id: "ad-building",
    name: "Coastline Builders",
    blurb: "Renos, extensions and decks. Local team, 20+ years on the eastern beaches.",
    imageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Get a quote",
  },
  garden: {
    id: "ad-garden",
    name: "Fresh Cut Gardens",
    blurb: "Lawn, hedge and full landscape design. Weekly maintenance plans available.",
    imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Book in",
  },
  cleaning: {
    id: "ad-cleaning",
    name: "Bright Bay Cleaning",
    blurb: "End-of-lease, regular and carpet cleaning. Bond-back guaranteed.",
    imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Book a clean",
  },
  other: {
    id: "ad-other",
    name: "Eastside Locksmiths",
    blurb: "Lockouts, rekeys and security upgrades. Mobile service across the area.",
    imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=600&fit=crop",
    url: "#",
    ctaLabel: "Call out",
  },
};

export const getCategorySponsor = (slug: CategorySlug): Sponsor | undefined =>
  CATEGORY_SPONSORS[slug];

export const getBucketSponsor = (key: string): Sponsor | undefined =>
  BUCKET_SPONSORS[key];
