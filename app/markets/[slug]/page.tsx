import { StaticDiscoveryDetail } from "@/components/StaticDiscoveryDetail";
import { marketItems, marketsConfig } from "@/lib/static-discovery";

type Params = Promise<{ slug: string }>;

export default async function MarketDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  return <StaticDiscoveryDetail config={marketsConfig} items={marketItems} slug={slug} backHref="/markets" />;
}
