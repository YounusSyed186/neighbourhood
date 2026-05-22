import type { CategorySlug } from "./categories";

export interface ListingItem {
  id: string;
  name: string;
  suburb: string;
  categories: CategorySlug[];
  description?: string;
  tags?: string[];
  website?: string;
  phone?: string;
  email?: string;
  address?: string;
  instagram?: string;
  cuisine?: string;
  priceRange?: string;
  rating?: number;
  googleReviewCount?: number;
  priceTransparency?: string;
  latestReview?: {
    author: string;
    rating: number;
    date: string;
    text: string;
  };
  trade?: string;
  classType?: string;
  ageRange?: string;
  propertyType?: string;
  propertyStatus?: "For sale" | "For rent" | "Sold" | "Off-market";
  price?: string;
  bedrooms?: number;
  bathrooms?: number;
  agent?: string;
  agency?: string;
  listedDate?: string;
  date?: string;
  time?: string;
  venue?: string;
  eventCategory?: string;
  offer?: string;
  offerExpires?: string;
  voucherUrl?: string;
  voucherLabel?: string;
  logoUrl?: string;
  imageUrl?: string;
}

export const TRADE_BUCKETS: {
  key: string;
  label: string;
  matches: string[];
  blurb: string;
  icon: string;
}[] = [
  { key: "plumbing", label: "Plumbing", matches: ["Plumber", "Gas Fitter"], blurb: "Leaks, hot water, gas - local plumbers on call.", icon: "🔧" },
  { key: "electric", label: "Electric", matches: ["Electrician"], blurb: "Licensed sparkies for homes and small businesses.", icon: "⚡" },
  { key: "painting", label: "Painting", matches: ["Painter"], blurb: "Interior, exterior and feature walls done right.", icon: "🎨" },
  { key: "building", label: "Building & Carpentry", matches: ["Builder", "Carpenter", "Handyman"], blurb: "Renos, decks, fit-outs and the odd-job heroes.", icon: "🔨" },
  { key: "garden", label: "Garden & Outdoor", matches: ["Landscaper", "Arborist", "Gardener", "Pool"], blurb: "Landscaping, tree care, lawns and pools.", icon: "🌿" },
  { key: "cleaning", label: "Cleaning", matches: ["Cleaner", "Carpet Cleaner"], blurb: "Homes, end-of-lease, carpets and upholstery.", icon: "🧼" },
  { key: "other", label: "Other Services", matches: [], blurb: "Locksmiths, removalists, pest control and more.", icon: "🛠️" },
];

export function bucketForTrade(trade?: string): string {
  if (!trade) return "other";
  for (const bucket of TRADE_BUCKETS) {
    if (bucket.matches.some((match) => trade.toLowerCase().includes(match.toLowerCase()))) {
      return bucket.key;
    }
  }
  return "other";
}
