import Link from "next/link";
import { Building2, Edit, Link2, Plus, Search, Trash2, X } from "lucide-react";
import { deleteBusiness, saveBusiness } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { Business, BusinessCategory, BusinessSubcategory, Suburb } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ create?: string; edit?: string; q?: string; status?: string; category?: string; suburb?: string }>;

export default async function AdminBusinessesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();
  const [{ data: businesses }, { data: categories }, { data: subcategories }, { data: suburbs }] = await Promise.all([
    supabase.from("businesses").select("*").order("business_name"),
    supabase.from("business_categories").select("*").order("sort_order").order("name"),
    supabase.from("business_subcategories").select("*").order("sort_order").order("name"),
    supabase.from("suburbs").select("*").order("name")
  ]);

  const allBusinesses = (businesses ?? []) as Business[];
  const allCategories = (categories ?? []) as BusinessCategory[];
  const allSubcategories = (subcategories ?? []) as BusinessSubcategory[];
  const allSuburbs = (suburbs ?? []) as Suburb[];
  const categoryById = Object.fromEntries(allCategories.map((category) => [category.id, category.name]));
  const subcategoryById = Object.fromEntries(allSubcategories.map((subcategory) => [subcategory.id, subcategory.name]));
  const suburbById = Object.fromEntries(allSuburbs.map((suburb) => [suburb.id, suburb.name]));
  const editing = params.edit ? allBusinesses.find((business) => business.id === params.edit) : null;
  const query = params.q?.trim().toLowerCase() ?? "";
  const filtered = allBusinesses.filter((business) => {
    if (params.status && business.status !== params.status) return false;
    if (params.category && business.category_id !== params.category) return false;
    if (params.suburb && business.suburb_id !== params.suburb) return false;
    if (!query) return true;
    return [
      business.business_name,
      business.description,
      business.email,
      business.mobile,
      business.tags.join(" "),
      categoryById[business.category_id],
      business.subcategory_id ? subcategoryById[business.subcategory_id] : null,
      business.suburb_id ? suburbById[business.suburb_id] : null
    ].filter(Boolean).join(" ").toLowerCase().includes(query);
  });
  const showModal = params.create === "1" || Boolean(editing);

  return (
    <div className="space-y-7">
      <section className="-mx-4 border-b border-border bg-card px-4 py-6 sm:-mx-6 sm:px-10 lg:-mx-8 lg:px-10">
        <h1 className="font-display text-3xl leading-none text-foreground">Business Management</h1>
        <p className="mt-2 text-base text-muted-foreground">Manage reusable directory businesses and connect them to events.</p>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="grid min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(240px,420px)_176px_200px_180px]">
          <label className="relative min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input name="q" className="nv-input h-12 pl-12" defaultValue={params.q ?? ""} placeholder="Search businesses..." />
          </label>
          <select name="status" className="nv-input h-12" defaultValue={params.status ?? ""} aria-label="Status filter">
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          <select name="category" className="nv-input h-12" defaultValue={params.category ?? ""} aria-label="Category filter">
            <option value="">All categories</option>
            {allCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <select name="suburb" className="nv-input h-12" defaultValue={params.suburb ?? ""} aria-label="Suburb filter">
            <option value="">All suburbs</option>
            {allSuburbs.map((suburb) => <option key={suburb.id} value={suburb.id}>{suburb.name}</option>)}
          </select>
          <button className="sr-only" type="submit">Apply filters</button>
        </form>
        <Link className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-nv-red px-6 text-sm font-black text-white shadow-soft transition-colors hover:bg-nv-red-deep" href="/admin/businesses?create=1">
          <Plus className="h-4 w-4" />
          Create Business
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[minmax(240px,1fr)_160px_150px_130px_110px_190px] gap-4 border-b border-border px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Business</span>
          <span>Category</span>
          <span>Suburb</span>
          <span>Contact</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((business) => (
            <article key={business.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(240px,1fr)_160px_150px_130px_110px_190px] lg:items-center">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-medium leading-tight">{business.business_name}</h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">{business.slug}</p>
                {business.sponsor && <span className="mt-2 inline-flex rounded-full bg-nv-red/10 px-2 py-0.5 text-[11px] font-semibold text-nv-red">Sponsor</span>}
              </div>
              <p className="text-sm font-medium">{categoryById[business.category_id] ?? "Unknown"}{business.subcategory_id ? ` · ${subcategoryById[business.subcategory_id] ?? "Unknown"}` : ""}</p>
              <p className="text-sm text-muted-foreground">{business.suburb_id ? suburbById[business.suburb_id] ?? "Unknown" : "-"}</p>
              <p className="text-sm text-muted-foreground">{business.email ?? business.mobile ?? "-"}</p>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                business.status === "published" ? "bg-emerald-100 text-emerald-700" : business.status === "archived" ? "bg-muted text-muted-foreground" : "bg-amber-100 text-amber-700"
              }`}>
                {business.status}
              </span>
              <div className="flex items-center gap-2 lg:justify-end">
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/businesses?edit=${business.id}`}>
                  <Edit className="h-3.5 w-3.5" /> Edit
                </Link>
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/businesses/${business.id}`}>
                  <Link2 className="h-3.5 w-3.5" /> Events
                </Link>
                <form action={deleteBusiness}>
                  <input type="hidden" name="id" value={business.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Delete ${business.business_name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="p-8 text-center text-muted-foreground">No businesses match these filters.</p>}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/45 px-3 py-6 backdrop-blur-sm sm:px-6">
          <form action={saveBusiness} className="w-full max-w-5xl overflow-hidden rounded-lg border border-border bg-card shadow-lift">
            <input type="hidden" name="id" value={editing?.id ?? ""} />
            <div className="flex items-start justify-between gap-4 border-b border-border px-7 py-6">
              <h2 className="font-display text-2xl leading-none">{editing ? "Edit Business" : "Create Business"}</h2>
              <Link href="/admin/businesses" className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted" aria-label="Close business form">
                <X className="h-5 w-5" />
              </Link>
            </div>
            <div className="grid max-h-[calc(100vh-11rem)] gap-4 overflow-y-auto px-7 py-6 md:grid-cols-3">
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Business name <span className="text-nv-red">*</span></span><input className="nv-input" name="business_name" required defaultValue={editing?.business_name ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Slug</span><input className="nv-input" name="slug" defaultValue={editing?.slug ?? ""} placeholder="Auto from name" /></label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Status</span>
                <select className="nv-input" name="status" defaultValue={editing?.status ?? "draft"}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Category <span className="text-nv-red">*</span></span>
                <select className="nv-input" name="category_id" required defaultValue={editing?.category_id ?? params.category ?? ""}>
                  <option value="">Choose a category</option>
                  {allCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Subcategory</span>
                <select className="nv-input" name="subcategory_id" defaultValue={editing?.subcategory_id ?? ""}>
                  <option value="">No subcategory</option>
                  {allSubcategories.map((subcategory) => <option key={subcategory.id} value={subcategory.id}>{subcategory.name}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Suburb</span>
                <select className="nv-input" name="suburb_id" defaultValue={editing?.suburb_id ?? params.suburb ?? ""}>
                  <option value="">No suburb</option>
                  {allSuburbs.map((suburb) => <option key={suburb.id} value={suburb.id}>{suburb.name}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Contact name</span><input className="nv-input" name="contact_name" defaultValue={editing?.contact_name ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Mobile</span><input className="nv-input" name="mobile" defaultValue={editing?.mobile ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Email</span><input className="nv-input" name="email" type="email" defaultValue={editing?.email ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Website</span><input className="nv-input" name="website_url" defaultValue={editing?.website_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Facebook</span><input className="nv-input" name="facebook_url" defaultValue={editing?.facebook_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Instagram</span><input className="nv-input" name="instagram_url" defaultValue={editing?.instagram_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">LinkedIn</span><input className="nv-input" name="linkedin_url" defaultValue={editing?.linkedin_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Address line 1</span><input className="nv-input" name="address_line_1" defaultValue={editing?.address_line_1 ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Address line 2</span><input className="nv-input" name="address_line_2" defaultValue={editing?.address_line_2 ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Logo URL</span><input className="nv-input" name="logo_url" defaultValue={editing?.logo_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Cover image URL</span><input className="nv-input" name="cover_image_url" defaultValue={editing?.cover_image_url ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Tags</span><input className="nv-input" name="tags" defaultValue={editing?.tags.join(", ") ?? ""} placeholder="family, cafe, sponsor" /></label>
              <label className="flex items-end gap-2 pb-3 text-sm font-bold"><input name="sponsor" type="checkbox" defaultChecked={editing?.sponsor ?? false} /> Sponsor</label>
              <label className="grid gap-1.5 md:col-span-3"><span className="text-sm font-semibold">Description</span><textarea className="nv-input min-h-28" name="description" defaultValue={editing?.description ?? ""} /></label>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-border px-7 py-4">
              <Link href="/admin/businesses" className="nv-button-secondary min-h-10 px-4 py-2 text-xs">Cancel</Link>
              <button className="nv-button min-h-10 px-4 py-2 text-xs" type="submit"><Building2 className="h-4 w-4" />Save Business</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
