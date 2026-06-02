import { DiscoveryCategoryPage } from "@/components/DiscoveryCategoryPage";
import { dealItems, dealsConfig } from "@/lib/static-discovery";

export default function DealsPage() {
  return <DiscoveryCategoryPage config={dealsConfig} items={dealItems} basePath="/deals" />;
}
