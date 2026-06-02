import { DiscoveryCategoryPage } from "@/components/DiscoveryCategoryPage";
import { playgroundItems, playgroundsConfig } from "@/lib/static-discovery";

export default function PlaygroundsPage() {
  return <DiscoveryCategoryPage config={playgroundsConfig} items={playgroundItems} basePath="/playgrounds" />;
}
