import { DiscoveryCategoryPage } from "@/components/DiscoveryCategoryPage";
import { marketItems, marketsConfig } from "@/lib/static-discovery";

export default function MarketsPage() {
  return <DiscoveryCategoryPage config={marketsConfig} items={marketItems} basePath="/markets" />;
}
