import { SiteHeader } from "@/components/SiteHeader";
import { TemplateHome } from "@/components/TemplateHome";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <TemplateHome />
    </main>
  );
}
