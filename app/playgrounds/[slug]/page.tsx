import { StaticDiscoveryDetail } from "@/components/StaticDiscoveryDetail";
import { playgroundItems, playgroundsConfig } from "@/lib/static-discovery";

type Params = Promise<{ slug: string }>;

export default async function PlaygroundDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  return <StaticDiscoveryDetail config={playgroundsConfig} items={playgroundItems} slug={slug} backHref="/playgrounds" />;
}
