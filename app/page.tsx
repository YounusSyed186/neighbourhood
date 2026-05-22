import type { Metadata } from "next";
import Index from "@/screens/Index";
import { getHomeCategories, getHomeMagazineEditions } from "@/lib/homepage";

export const metadata: Metadata = {
  title: "Neighbourhood Voice - Sydney's Local Community Hub",
  description:
    "Tradies, eats, parties, property, markets, deals, events and more - everything local in Sydney, in one place.",
};

export const revalidate = 60;

export default async function HomeRoute() {
  const [magazineEditions, categories] = await Promise.all([
    getHomeMagazineEditions(),
    getHomeCategories(),
  ]);

  return <Index magazineEditions={magazineEditions} categories={categories} />;
}
