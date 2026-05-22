import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryPage from "@/screens/CategoryPage";
import {
  getCategoryDirectoryData,
  getPublicCategoryBySlug,
  getPublicCategoryStaticParams,
} from "@/lib/directory";

type RouteProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

export const revalidate = 60;

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getPublicCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  return {
    title: `NV ${category.name}`,
    description: category.blurb,
  };
}

export async function generateStaticParams() {
  return getPublicCategoryStaticParams();
}

export default async function CategoryRoute({ params }: RouteProps) {
  const { slug } = await params;
  const data = await getCategoryDirectoryData(slug);

  if (!data) {
    notFound();
  }

  return (
    <CategoryPage
      category={data.category}
      listings={data.listings}
      categorySponsor={data.categorySponsor}
      bucketSponsors={data.bucketSponsors}
    />
  );
}
