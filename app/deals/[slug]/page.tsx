import { StaticDiscoveryDetail } from "@/components/StaticDiscoveryDetail";
import { dealItems, dealsConfig } from "@/lib/static-discovery";

type Params = Promise<{ slug: string }>;

export default async function DealDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  return <StaticDiscoveryDetail config={dealsConfig} items={dealItems} slug={slug} backHref="/deals" />;
}
