import { notFound } from "next/navigation";
import type { ServiceNavCategory, ServicesCategoryGroup } from "@/components/ServicesDirectoryPage";
import { hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Business, BusinessCategory, BusinessSubcategory, Suburb } from "@/lib/supabase/types";

export async function getServicesDirectoryData(categorySlug: string) {
  if (!hasPublicSupabaseEnv()) notFound();

  const supabase = await createSupabaseServerClient();
  const [{ data: categories }, { data: subcategories }, { data: businesses }, { data: suburbs }] = await Promise.all([
    supabase.from("business_categories").select("*").eq("is_active", true).order("sort_order").order("name"),
    supabase.from("business_subcategories").select("*").eq("is_active", true).order("sort_order").order("name"),
    supabase.from("businesses").select("*").eq("status", "published").order("sponsor", { ascending: false }).order("business_name"),
    supabase.from("suburbs").select("*").order("name")
  ]);

  const allCategories = (categories ?? []) as BusinessCategory[];
  const allSubcategories = (subcategories ?? []) as BusinessSubcategory[];
  const allBusinesses = (businesses ?? []) as Business[];
  const allSuburbs = (suburbs ?? []) as Suburb[];
  const category = allCategories.find((item) => item.slug === categorySlug);
  if (!category) notFound();

  const businessesByCategory = allBusinesses.filter((business) => business.category_id === category.id);
  const categorySubcategories = allSubcategories.filter((subcategory) => subcategory.category_id === category.id);
  const subcategoryGroups = categorySubcategories
    .map((subcategory) => ({
      subcategory,
      businesses: businessesByCategory.filter((business) => business.subcategory_id === subcategory.id)
    }))
    .filter((group) => group.businesses.length > 0);
  const uncategorized = businessesByCategory.filter((business) => !business.subcategory_id);

  const group: ServicesCategoryGroup = {
    category,
    subcategories: uncategorized.length > 0 ? [...subcategoryGroups, { subcategory: null, businesses: uncategorized }] : subcategoryGroups,
    count: businessesByCategory.length
  };

  const navCategories: ServiceNavCategory[] = allCategories.map((item) => ({
    slug: item.slug,
    name: item.name,
    count: allBusinesses.filter((business) => business.category_id === item.id).length
  }));

  return {
    group,
    navCategories,
    suburbs: Object.fromEntries(allSuburbs.map((suburb) => [suburb.id, suburb])),
    subcategories: Object.fromEntries(allSubcategories.map((subcategory) => [subcategory.id, subcategory]))
  };
}
