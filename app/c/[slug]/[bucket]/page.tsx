import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryPage from "@/screens/CategoryPage";
import { TRADE_BUCKETS } from "@/data/listingTypes";
import {
  getCategoryDirectoryData,
  getPublicCategoryBySlug,
} from "@/lib/directory";

type RouteProps = {
  params: Promise<{ slug: string; bucket: string }> | { slug: string; bucket: string };
};

const getBucket = (bucket: string) => TRADE_BUCKETS.find((item) => item.key === bucket);

export const revalidate = 60;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug, bucket } = await params;
  const category = await getPublicCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  const tradeBucket = category.slug === "tradies" ? getBucket(bucket) : null;

  return {
    title: tradeBucket ? `NV ${category.name} - ${tradeBucket.label}` : `NV ${category.name}`,
    description: tradeBucket?.blurb ?? category.blurb,
  };
}

export function generateStaticParams() {
  return TRADE_BUCKETS.map((bucket) => ({
    slug: "tradies",
    bucket: bucket.key,
  }));
}

export default async function CategoryBucketRoute({ params }: RouteProps) {
  const { slug, bucket } = await params;
  const data = await getCategoryDirectoryData(slug);

  if (!data || data.category.slug !== "tradies" || !getBucket(bucket)) {
    notFound();
  }

  return (
    <CategoryPage
      category={data.category}
      listings={data.listings}
      bucket={bucket}
      categorySponsor={data.categorySponsor}
      bucketSponsors={data.bucketSponsors}
    />
  );
}
