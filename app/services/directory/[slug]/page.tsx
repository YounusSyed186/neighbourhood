import { notFound } from "next/navigation";
import { StaticDiscoveryDetail } from "@/components/StaticDiscoveryDetail";
import { servicesConfig, mapBusinessToDiscoveryItem } from "@/lib/business-directory";
import { hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Business, BusinessCategory, BusinessSubcategory, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type Params = Promise<{ slug: string }>;

export default async function ServiceBusinessDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  if (!hasPublicSupabaseEnv()) notFound();

  const supabase = await createSupabaseServerClient();
  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  const currentBusiness = business as Business | null;
  if (!currentBusiness) notFound();

  const [{ data: category }, { data: subcategory }, { data: suburb }] = await Promise.all([
    supabase.from("business_categories").select("*").eq("id", currentBusiness.category_id).maybeSingle(),
    currentBusiness.subcategory_id
      ? supabase.from("business_subcategories").select("*").eq("id", currentBusiness.subcategory_id).maybeSingle()
      : Promise.resolve({ data: null }),
    currentBusiness.suburb_id
      ? supabase.from("suburbs").select("*").eq("id", currentBusiness.suburb_id).maybeSingle()
      : Promise.resolve({ data: null })
  ]);

  const item = mapBusinessToDiscoveryItem({
    business: currentBusiness,
    categoryById: category ? { [currentBusiness.category_id]: category as BusinessCategory } : {},
    subcategoryById:
      currentBusiness.subcategory_id && subcategory
        ? { [currentBusiness.subcategory_id]: subcategory as BusinessSubcategory }
        : {},
    suburbById: currentBusiness.suburb_id && suburb ? { [currentBusiness.suburb_id]: suburb as Suburb } : {}
  });

  return <StaticDiscoveryDetail config={servicesConfig} items={[item]} slug={slug} backHref={`/services/${(category as BusinessCategory | null)?.slug ?? "tradies"}`} />;
}
