import type { DiscoveryItem } from "@/components/DiscoveryCategoryPage";
import type { Business, BusinessCategory, BusinessSubcategory, Suburb } from "@/lib/supabase/types";

export const servicesConfig = {
  name: "Services",
  group: "Services" as const,
  tagline: "Local directory",
  blurb: "Restaurants, tradies, wellness studios, classes, property listings and community groups from the neighbourhood.",
  countLabel: "businesses",
  emptyTitle: "No services yet",
  emptyBody: "Published businesses will appear here once they are added in admin.",
  primaryHref: "/admin/businesses"
};

export function mapBusinessToDiscoveryItem({
  business,
  categoryById,
  subcategoryById,
  suburbById
}: {
  business: Business;
  categoryById: Record<string, BusinessCategory | undefined>;
  subcategoryById: Record<string, BusinessSubcategory | undefined>;
  suburbById: Record<string, Suburb | undefined>;
}): DiscoveryItem {
  const category = categoryById[business.category_id];
  const subcategory = business.subcategory_id ? subcategoryById[business.subcategory_id] : undefined;
  const suburb = business.suburb_id ? suburbById[business.suburb_id] : undefined;
  const tags = [
    ...(subcategory ? [subcategory.name] : []),
    ...business.tags,
    ...(business.sponsor ? ["Sponsored"] : [])
  ];

  return {
    id: business.id,
    slug: business.slug,
    name: business.business_name,
    description: business.description,
    suburb: suburb?.name ?? null,
    venueName: business.address_line_1,
    address: [business.address_line_1, business.address_line_2].filter(Boolean).join(", ") || null,
    category: category?.name ?? "Service",
    tags,
    websiteUrl: business.website_url,
    imageUrl: business.cover_image_url ?? business.logo_url,
    rating: business.sponsor ? 5 : null
  };
}
