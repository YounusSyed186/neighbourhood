import toddlersImg from "@/assets/mag/toddlers.jpg";
import vividImg from "@/assets/mag/vivid.jpg";
import eventsImg from "@/assets/mag/events.jpg";
import foodImg from "@/assets/mag/food.jpg";
import communityImg from "@/assets/mag/community.jpg";
import propertyImg from "@/assets/mag/property.jpg";
import businessImg from "@/assets/mag/business.jpg";
import bakerImg from "@/assets/mag/baker.jpg";

import coverToddler from "@/assets/mag/covers/toddler-activities.jpg";
import coverVivid from "@/assets/mag/covers/vivid-sydney-kids.jpg";
import coverMothersEvents from "@/assets/mag/covers/mothers-events.jpg";
import coverMothersDining from "@/assets/mag/covers/mothers-day-dining.jpg";
import coverLocalFood from "@/assets/mag/covers/local-food-guide.jpg";
import coverBaker from "@/assets/mag/covers/man-behind-the-oven.jpg";
import coverMarkets from "@/assets/mag/covers/local-markets-guide.jpg";
import coverLittleBayMarket from "@/assets/mag/covers/little-bay-market.jpg";
import coverYoungEntrepreneur from "@/assets/mag/covers/young-entrepreneur.jpg";
import coverRecentSales from "@/assets/mag/covers/recent-property-sales.jpg";
import coverTopAgent from "@/assets/mag/covers/top-sales-by-agent.jpg";
import coverFreeBusiness from "@/assets/mag/covers/free-business-advertise.jpg";
import { assetUrl } from "@/lib/assets";

export type SectionCategory = "Events" | "Food" | "Community" | "Property" | "Business";

export type MagazineSection = {
  id: string;
  number: number;
  category: SectionCategory;
  title: string;
  blurb: string;
  page: number;
  image?: string;
  cover?: string;
};

export const mayEdition = {
  slug: "may-2026",
  editionNumber: 8,
  month: "May",
  year: 2026,
  feature: "Little Bay",
  suburbs: ["Malabar", "Maroubra", "Little Bay & Surrounds"],
  description:
    "The autumn issue. New openings, the best long lunches, profiles of the tradies keeping our streets running, and a deep dive into the after-dark food markets.",
};

export const sections: MagazineSection[] = [
  {
    id: "toddler-activities",
    number: 1,
    category: "Events",
    title: "Toddler Activities Guide — May",
    blurb: "Storytime, rhymes and play sessions across local libraries and reserves.",
    page: 3,
    image: assetUrl(toddlersImg),
    cover: assetUrl(coverToddler),
  },
  {
    id: "vivid-sydney-kids",
    number: 2,
    category: "Events",
    title: "Vivid Sydney 2026 — Kids Picks",
    blurb: "The family-friendly highlights of this year's Vivid program.",
    page: 6,
    image: assetUrl(vividImg),
    cover: assetUrl(coverVivid),
  },
  {
    id: "mothers-events",
    number: 3,
    category: "Events",
    title: "May Mother's Events Guide",
    blurb: "High teas, workshops and gatherings to celebrate the mums in our lives.",
    page: 7,
    image: assetUrl(eventsImg),
    cover: assetUrl(coverMothersEvents),
  },
  {
    id: "mothers-day-dining",
    number: 4,
    category: "Food",
    title: "Mother's Day Dining Offers",
    blurb: "Local restaurant menus, set lunches and bookings worth grabbing early.",
    page: 8,
    image: assetUrl(foodImg),
    cover: assetUrl(coverMothersDining),
  },
  {
    id: "weekly-lunch-special",
    number: 5,
    category: "Food",
    title: "Your Weekly Lunch Special",
    blurb: "A rolling pick of the best midweek lunch deals around the bay.",
    page: 8,
  },
  {
    id: "local-food-guide",
    number: 6,
    category: "Food",
    title: "Local Food Guide — Little Bay",
    blurb: "From Little Henry to neighbourhood favourites — where to eat this month.",
    page: 10,
    image: assetUrl(foodImg),
    cover: assetUrl(coverLocalFood),
  },
  {
    id: "man-behind-the-oven",
    number: 7,
    category: "Community",
    title: "The Man Behind the Oven",
    blurb: "A community spotlight on a much-loved local baker.",
    page: 11,
    image: assetUrl(bakerImg),
    cover: assetUrl(coverBaker),
  },
  {
    id: "local-markets-guide",
    number: 8,
    category: "Community",
    title: "Local Markets Guide",
    blurb: "Weekend markets, weeknight food trucks and growers' stalls within reach.",
    page: 14,
    image: assetUrl(communityImg),
    cover: assetUrl(coverMarkets),
  },
  {
    id: "little-bay-market",
    number: 9,
    category: "Community",
    title: "Little Bay Market Spotlight",
    blurb: "Inside the new Little Bay market — stallholders, hours and what to try.",
    page: 15,
    image: assetUrl(communityImg),
    cover: assetUrl(coverLittleBayMarket),
  },
  {
    id: "young-entrepreneur",
    number: 10,
    category: "Community",
    title: "Young Entrepreneur Turns Bin Cleaning Into a Business",
    blurb: "Meet Dylan, the 12-year-old cleaning up the neighbourhood — one bin at a time.",
    page: 16,
    image: assetUrl(businessImg),
    cover: assetUrl(coverYoungEntrepreneur),
  },
  {
    id: "tradies-cleaners",
    number: 11,
    category: "Community",
    title: "Local Recommendations: Tradies (Cleaners)",
    blurb: "Reader-recommended cleaners across Malabar, Maroubra and Little Bay.",
    page: 19,
  },
  {
    id: "recent-property-sales",
    number: 12,
    category: "Property",
    title: "Recent Property Sales",
    blurb: "What sold this month, by suburb, agent and agency.",
    page: 20,
    image: assetUrl(propertyImg),
    cover: assetUrl(coverRecentSales),
  },
  {
    id: "top-sales-by-agent",
    number: 13,
    category: "Property",
    title: "Top Sales by Agent",
    blurb: "The agents moving the most stock across our patch.",
    page: 22,
    image: assetUrl(propertyImg),
    cover: assetUrl(coverTopAgent),
  },
  {
    id: "property-market-activity",
    number: 14,
    category: "Property",
    title: "Property Market Activity",
    blurb: "A snapshot of listings, days on market and buyer demand.",
    page: 23,
    image: assetUrl(propertyImg),
  },
  {
    id: "top-sales-by-agency",
    number: 15,
    category: "Property",
    title: "Top Sales by Agency",
    blurb: "Which agencies led the leaderboard this edition.",
    page: 24,
  },
  {
    id: "free-business-advertise",
    number: 16,
    category: "Business",
    title: "Free Business Advertise",
    blurb: "How local businesses can feature in next month's edition — for free.",
    page: 25,
    image: assetUrl(businessImg),
    cover: assetUrl(coverFreeBusiness),
  },
];
