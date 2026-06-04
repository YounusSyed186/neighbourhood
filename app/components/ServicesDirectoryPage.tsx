"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, LayoutGrid, MapPin, Megaphone, Phone, Star, Table as TableIcon } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { TemplateFooter } from "@/components/TemplateHome";
import { servicesConfig } from "@/lib/business-directory";
import type { Business, BusinessCategory, BusinessSubcategory, Suburb } from "@/lib/supabase/types";

export type ServicesSubcategoryGroup = {
  subcategory: BusinessSubcategory | null;
  businesses: Business[];
};

export type ServicesCategoryGroup = {
  category: BusinessCategory;
  subcategories: ServicesSubcategoryGroup[];
  count: number;
};

export type ServiceNavCategory = {
  slug: string;
  name: string;
  count: number;
};

type ViewMode = "grid" | "table";

const subcategoryImages: Record<string, string> = {
  plumber: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=900&h=520&fit=crop",
  "plumber-gas-fitter": "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=900&h=520&fit=crop",
  electrician: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=900&h=520&fit=crop",
  painter: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&h=520&fit=crop",
  builder: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&h=520&fit=crop",
  carpenter: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900&h=520&fit=crop",
  landscaper: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&h=520&fit=crop",
  cleaner: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&h=520&fit=crop",
  bakery: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&h=520&fit=crop",
  cafe: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&h=520&fit=crop",
  seafood: "https://images.unsplash.com/photo-1534766555764-ce878a5e3a2b?w=900&h=520&fit=crop",
  yoga: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&h=520&fit=crop",
  pilates: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&h=520&fit=crop",
  music: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&h=520&fit=crop",
  art: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=900&h=520&fit=crop",
  house: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&h=520&fit=crop",
  apartment: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&h=520&fit=crop",
  "community-group": "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=900&h=520&fit=crop"
};

const fallbackSubcategoryImage = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&h=520&fit=crop";

function subcategoryBlurb(subcategory: BusinessSubcategory | null) {
  if (!subcategory) return "Local specialists and useful neighbourhood services.";
  return subcategory.description ?? `Browse local ${subcategory.name.toLowerCase()} businesses in your neighbourhood.`;
}

function ViewToggle({ view, onChange }: { view: ViewMode; onChange: (view: ViewMode) => void }) {
  const buttonClass = (mode: ViewMode) =>
    `inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
      view === mode ? "bg-nv-ink text-nv-paper" : "bg-card text-muted-foreground hover:text-foreground"
    }`;

  return (
    <div className="inline-flex overflow-hidden rounded-full border border-border">
      <button type="button" onClick={() => onChange("grid")} className={buttonClass("grid")} aria-pressed={view === "grid"}>
        <LayoutGrid className="h-3.5 w-3.5" />
        Grid
      </button>
      <button type="button" onClick={() => onChange("table")} className={buttonClass("table")} aria-pressed={view === "table"}>
        <TableIcon className="h-3.5 w-3.5" />
        Table
      </button>
    </div>
  );
}

function CategoryMasthead({ category, count }: { category?: BusinessCategory; count: number }) {
  return (
    <section className="border-b border-border bg-nv-paper pt-16">
      <div className="container mx-auto py-12 sm:py-16">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-nv-red">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <div className="mt-6 grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">NV {servicesConfig.group}</p>
            <h1 className="mt-3 font-display text-5xl leading-[0.95] tracking-tight text-balance sm:text-6xl md:text-7xl">
              {category?.name ?? servicesConfig.name}
            </h1>
            <p className="mt-2 font-script text-3xl text-nv-red">{category ? "Local specialists" : servicesConfig.tagline}</p>
            <p className="mt-5 max-w-2xl text-muted-foreground text-pretty">
              {category?.description ?? servicesConfig.blurb}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">{count} {count === 1 ? "listing" : "listings"}</p>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-nv-red">For local business</p>
              <h2 className="mt-2 font-display text-2xl">List your service</h2>
              <p className="mt-2 text-sm text-muted-foreground">Appear in the right category, suburb and event context.</p>
              <Link href="/#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-nv-red">
                Advertise <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SubcategoryBuckets({
  category,
  groups
}: {
  category: BusinessCategory;
  groups: ServicesSubcategoryGroup[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => {
        const slug = group.subcategory?.slug ?? "other";
        return (
          <Link
            key={slug}
            href={`/services/${category.slug}/${slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-muted">
              <Image
                src={group.subcategory ? subcategoryImages[group.subcategory.slug] ?? fallbackSubcategoryImage : fallbackSubcategoryImage}
                alt={`${group.subcategory?.name ?? "Other services"} thumbnail`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-2xl leading-tight tracking-tight">
                {group.subcategory?.name ?? "Other services"}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-muted-foreground text-pretty">
                {subcategoryBlurb(group.subcategory)}
              </p>
              <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-muted-foreground">
                <span>{group.businesses.length} {group.businesses.length === 1 ? "listing" : "listings"}</span>
                <span className="inline-flex items-center gap-1 font-bold text-nv-red transition-all group-hover:gap-2">
                Browse <ArrowRight className="h-3.5 w-3.5" />
              </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function BusinessCard({ business, suburb, subcategory }: { business: Business; suburb?: Suburb; subcategory?: BusinessSubcategory | null }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile">
      {business.cover_image_url || business.logo_url ? (
        <div className="relative h-40 w-full overflow-hidden bg-muted">
          <Image src={business.cover_image_url ?? business.logo_url ?? ""} alt={`${business.business_name} cover`} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </div>
      ) : (
        <div className="relative flex h-20 w-full items-end bg-gradient-to-br from-nv-red/10 via-nv-red/5 to-transparent px-6 pb-3" />
      )}
      <div className="flex flex-1 flex-col p-6 pt-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {subcategory?.name && <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-nv-red">{subcategory.name}</span>}
            {business.tags.slice(0, 1).map((tag) => (
              <span key={tag} className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{tag}</span>
            ))}
          </div>
          {business.sponsor && (
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-nv-ink/5 px-2.5 py-1 text-xs font-semibold">
              <Star className="h-3 w-3 fill-nv-red text-nv-red" />
              5.0
            </div>
          )}
        </div>
        <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{business.business_name}</h3>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {suburb?.name ?? "Local"}
        </p>
        <p className="mt-3 min-h-[2.5rem] text-sm text-muted-foreground line-clamp-2 text-pretty">{business.description ?? ""}</p>
        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">
            <Link href={`/services/directory/${business.slug}`} className="inline-flex items-center gap-1.5 text-sm text-nv-red hover:underline">
              View details <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {business.website_url && (
              <a href={business.website_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red">
                Website <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            {business.mobile && (
              <a href={`tel:${business.mobile.replace(/\s/g, "")}`} className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red">
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function BusinessTable({
  businesses,
  suburbs,
  subcategories
}: {
  businesses: Business[];
  suburbs: Record<string, Suburb | undefined>;
  subcategories: Record<string, BusinessSubcategory | undefined>;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="grid min-w-[760px] grid-cols-[1.5fr_1fr_1fr_1fr_120px] border-b border-border bg-secondary/50 px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
        <span>Name</span>
        <span>Suburb</span>
        <span>Details</span>
        <span>Contact</span>
        <span className="text-right">Link</span>
      </div>
      <div className="overflow-x-auto">
        {businesses.map((business) => (
          <div key={business.id} className="grid min-w-[760px] grid-cols-[1.5fr_1fr_1fr_1fr_120px] items-center border-b border-border px-4 py-4 text-sm last:border-0">
            <div className="min-w-0">
              <p className="font-semibold">{business.business_name}</p>
              {business.description && <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{business.description}</p>}
            </div>
            <span className="text-muted-foreground">{business.suburb_id ? suburbs[business.suburb_id]?.name ?? "Local" : "Local"}</span>
            <span>{business.subcategory_id ? subcategories[business.subcategory_id]?.name ?? "-" : "-"}</span>
            <span className="text-muted-foreground">{business.mobile ?? business.email ?? "-"}</span>
            <span className="text-right">
              <Link href={`/services/directory/${business.slug}`} className="inline-flex items-center gap-1 text-nv-red hover:underline">
                View <ArrowUpRight className="h-3 w-3" />
              </Link>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesDirectoryPage({
  group,
  navCategories,
  suburbs,
  subcategories,
  selectedSubcategory
}: {
  group: ServicesCategoryGroup;
  navCategories: ServiceNavCategory[];
  suburbs: Record<string, Suburb | undefined>;
  subcategories: Record<string, BusinessSubcategory | undefined>;
  selectedSubcategory?: string;
}) {
  const [activeSuburb, setActiveSuburb] = useState<string | null>(null);
  const [view, setView] = useState<ViewMode>("grid");
  const selectedGroup = selectedSubcategory
    ? group.subcategories.find((item) => (item.subcategory?.slug ?? "other") === selectedSubcategory)
    : null;
  const flatBusinesses = selectedGroup ? selectedGroup.businesses : [];
  const filteredBusinesses = activeSuburb ? flatBusinesses.filter((business) => business.suburb_id && suburbs[business.suburb_id]?.name === activeSuburb) : flatBusinesses;
  const suburbNames = useMemo(() => Array.from(new Set(flatBusinesses.map((business) => business.suburb_id ? suburbs[business.suburb_id]?.name : null).filter(Boolean) as string[])).sort(), [flatBusinesses, suburbs]);

  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <SiteHeader />
      <CategoryMasthead category={group.category} count={selectedGroup ? selectedGroup.businesses.length : group.count} />
      <section className="container mx-auto py-8 sm:py-10">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Services</span>
          {navCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/services/${category.slug}`}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${category.slug === group.category.slug ? "border-nv-red bg-nv-red text-nv-paper" : "border-border bg-card text-foreground"}`}
            >
              {category.name}
            </Link>
          ))}
        </div>

        {!selectedGroup ? (
          <>
            <div className="mb-8">
              <h2 className="font-display text-3xl tracking-tight sm:text-4xl">Browse by {group.category.slug === "tradies" ? "trade" : group.category.name.toLowerCase()}</h2>
              <p className="mt-2 max-w-2xl text-muted-foreground">Pick a service to see local businesses in your neighbourhood.</p>
            </div>
            <SubcategoryBuckets category={group.category} groups={group.subcategories} />
            <div className="mt-10 relative overflow-hidden rounded-2xl bg-nv-red-bright px-6 py-10 text-nv-paper sm:px-12">
              <Megaphone className="h-7 w-7" />
              <h3 className="mt-4 font-display text-3xl leading-none">Get your business in front of locals</h3>
              <p className="mt-3 max-w-xl text-nv-paper/85">List with Neighbourhood Voice for service categories, event pages and local discovery.</p>
              <Link href="/#contact" className="mt-6 inline-flex items-center gap-2 bg-nv-ink px-6 py-3 text-sm font-bold uppercase tracking-wider text-nv-paper transition-colors hover:bg-nv-paper hover:text-nv-ink">
                Advertise with us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="mb-6">
              <Link href={`/services/${group.category.slug}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-nv-red">
                <ArrowLeft className="h-4 w-4" />
                All {group.category.slug === "tradies" ? "trades" : group.category.name.toLowerCase()}
              </Link>
              <h2 className="mt-3 font-display text-3xl tracking-tight sm:text-4xl">{selectedGroup.subcategory?.name ?? "Other services"}</h2>
              <p className="mt-1 max-w-2xl text-muted-foreground">{subcategoryBlurb(selectedGroup.subcategory)}</p>
            </div>

            {selectedGroup.businesses[0] && (
              <div className="mb-8 overflow-hidden rounded-2xl border border-nv-red/40 bg-card">
                <div className="grid items-stretch md:grid-cols-[1fr_1.6fr]">
                  <div className="relative min-h-[160px] bg-muted">
                    <Image
                      src={selectedGroup.subcategory ? subcategoryImages[selectedGroup.subcategory.slug] ?? fallbackSubcategoryImage : fallbackSubcategoryImage}
                      alt={`${selectedGroup.subcategory?.name ?? "Service"} sponsor`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-nv-red">Sponsored</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight">{selectedGroup.businesses[0].business_name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{selectedGroup.businesses[0].description}</p>
                    <Link href={`/services/directory/${selectedGroup.businesses[0].slug}`} className="mt-4 inline-flex items-center gap-2 bg-nv-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-nv-paper">
                      Book now <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

        <div className="mt-10 flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 py-6">
            <span className="mr-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Filter</span>
            <button
              type="button"
              onClick={() => setActiveSuburb(null)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${activeSuburb ? "border-border bg-card text-foreground" : "border-nv-red bg-nv-red text-nv-paper"}`}
            >
              All suburbs
            </button>
            {suburbNames.map((suburb) => (
              <button
                type="button"
                key={suburb}
                onClick={() => setActiveSuburb(suburb)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium ${activeSuburb === suburb ? "border-nv-red bg-nv-red text-nv-paper" : "border-border bg-card text-foreground"}`}
              >
                {suburb}
              </button>
            ))}
          </div>
          <div className="py-6">
            <ViewToggle view={view} onChange={setView} />
          </div>
        </div>

        {filteredBusinesses.length === 0 ? (
          <p className="py-16 text-center text-muted-foreground">No listings yet - check back soon.</p>
        ) : view === "table" ? (
          <>
            <p className="mb-4 text-sm text-muted-foreground">{filteredBusinesses.length} listing{filteredBusinesses.length === 1 ? "" : "s"} found</p>
            <BusinessTable businesses={filteredBusinesses} suburbs={suburbs} subcategories={subcategories} />
          </>
        ) : (
          <>
            <p className="mb-4 text-sm text-muted-foreground">{filteredBusinesses.length} listing{filteredBusinesses.length === 1 ? "" : "s"} found</p>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredBusinesses.map((business, index) => (
                <Fragment key={business.id}>
                  {index === 5 && (
                    <article key="ad" className="relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-nv-red/30 bg-nv-red p-6 text-nv-paper">
                      <Megaphone className="h-5 w-5" />
                      <h3 className="mt-3 font-display text-2xl leading-tight tracking-tight">List your business here</h3>
                      <p className="mt-2 text-sm text-nv-paper/85">Reach engaged locals with a featured spot in Neighbourhood Voice.</p>
                      <Link href="/#contact" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold uppercase tracking-wider">
                        Advertise <ArrowRight className="h-4 w-4" />
                      </Link>
                    </article>
                  )}
                  <BusinessCard business={business} suburb={business.suburb_id ? suburbs[business.suburb_id] : undefined} subcategory={business.subcategory_id ? subcategories[business.subcategory_id] : null} />
                </Fragment>
              ))}
            </div>
          </>
        )}
          </>
        )}
      </section>
      <TemplateFooter />
    </main>
  );
}
