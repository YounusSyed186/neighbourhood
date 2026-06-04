import { notFound } from "next/navigation";
import { ServicesDirectoryPage } from "@/components/ServicesDirectoryPage";
import { getServicesDirectoryData } from "@/lib/services-directory-data";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string; subcategory: string }>;

export default async function ServiceSubcategoryPage({ params }: { params: Params }) {
  const { slug, subcategory } = await params;
  const data = await getServicesDirectoryData(slug);
  const exists = data.group.subcategories.some((group) => (group.subcategory?.slug ?? "other") === subcategory);
  if (!exists) notFound();

  return <ServicesDirectoryPage {...data} selectedSubcategory={subcategory} />;
}
