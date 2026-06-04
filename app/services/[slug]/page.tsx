import { ServicesDirectoryPage } from "@/components/ServicesDirectoryPage";
import { getServicesDirectoryData } from "@/lib/services-directory-data";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function ServiceCategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const data = await getServicesDirectoryData(slug);

  return <ServicesDirectoryPage {...data} />;
}
