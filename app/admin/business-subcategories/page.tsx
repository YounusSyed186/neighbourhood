import Link from "next/link";
import { Edit, ListTree, Plus, Search, Trash2, X } from "lucide-react";
import { deleteBusinessSubcategory, saveBusinessSubcategory } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { BusinessCategory, BusinessSubcategory } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ create?: string; edit?: string; q?: string; category?: string; status?: string }>;

export default async function AdminBusinessSubcategoriesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();
  const [{ data: categories }, { data: subcategories }] = await Promise.all([
    supabase.from("business_categories").select("*").order("sort_order").order("name"),
    supabase.from("business_subcategories").select("*").order("sort_order").order("name")
  ]);
  const allCategories = (categories ?? []) as BusinessCategory[];
  const allSubcategories = (subcategories ?? []) as BusinessSubcategory[];
  const categoryById = Object.fromEntries(allCategories.map((category) => [category.id, category.name]));
  const editing = params.edit ? allSubcategories.find((subcategory) => subcategory.id === params.edit) : null;
  const query = params.q?.trim().toLowerCase() ?? "";
  const filtered = allSubcategories.filter((subcategory) => {
    if (params.category && subcategory.category_id !== params.category) return false;
    if (params.status === "active" && !subcategory.is_active) return false;
    if (params.status === "hidden" && subcategory.is_active) return false;
    if (!query) return true;
    return [subcategory.name, subcategory.slug, subcategory.description, categoryById[subcategory.category_id]].filter(Boolean).join(" ").toLowerCase().includes(query);
  });
  const showModal = params.create === "1" || Boolean(editing);

  return (
    <div className="space-y-7">
      <section className="-mx-4 border-b border-border bg-card px-4 py-6 sm:-mx-6 sm:px-10 lg:-mx-8 lg:px-10">
        <h1 className="font-display text-3xl leading-none text-foreground">Business Subcategories</h1>
        <p className="mt-2 text-base text-muted-foreground">Specific business types inside each top-level category.</p>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="grid min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(240px,420px)_200px_176px]">
          <label className="relative min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input name="q" className="nv-input h-12 pl-12" defaultValue={params.q ?? ""} placeholder="Search subcategories..." />
          </label>
          <select name="category" className="nv-input h-12" defaultValue={params.category ?? ""} aria-label="Category filter">
            <option value="">All categories</option>
            {allCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
          <select name="status" className="nv-input h-12" defaultValue={params.status ?? ""} aria-label="Status filter">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="hidden">Hidden</option>
          </select>
          <button className="sr-only" type="submit">Apply filters</button>
        </form>
        <Link className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-nv-red px-6 text-sm font-black text-white shadow-soft transition-colors hover:bg-nv-red-deep" href="/admin/business-subcategories?create=1">
          <Plus className="h-4 w-4" />
          Create Subcategory
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[minmax(240px,1fr)_180px_120px_120px_160px] gap-4 border-b border-border px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Subcategory</span>
          <span>Category</span>
          <span>Sort Order</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((subcategory) => (
            <article key={subcategory.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(240px,1fr)_180px_120px_120px_160px] lg:items-center">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-medium leading-tight">{subcategory.name}</h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">{subcategory.slug}</p>
              </div>
              <p className="text-sm font-medium">{categoryById[subcategory.category_id] ?? "Unknown"}</p>
              <p className="text-sm font-medium">{subcategory.sort_order}</p>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${subcategory.is_active ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}>
                {subcategory.is_active ? "active" : "hidden"}
              </span>
              <div className="flex items-center gap-2 lg:justify-end">
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/business-subcategories?edit=${subcategory.id}`}>
                  <Edit className="h-3.5 w-3.5" /> Edit
                </Link>
                <form action={deleteBusinessSubcategory}>
                  <input type="hidden" name="id" value={subcategory.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Delete ${subcategory.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="p-8 text-center text-muted-foreground">No subcategories match these filters.</p>}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/45 px-3 py-6 backdrop-blur-sm sm:px-6">
          <form action={saveBusinessSubcategory} className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card shadow-lift">
            <input type="hidden" name="id" value={editing?.id ?? ""} />
            <div className="flex items-start justify-between gap-4 border-b border-border px-7 py-6">
              <h2 className="font-display text-2xl leading-none">{editing ? "Edit Subcategory" : "Create Subcategory"}</h2>
              <Link href="/admin/business-subcategories" className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted" aria-label="Close subcategory form">
                <X className="h-5 w-5" />
              </Link>
            </div>
            <div className="grid gap-4 px-7 py-6 md:grid-cols-2">
              <label className="grid gap-1.5 md:col-span-2">
                <span className="text-sm font-semibold">Category <span className="text-nv-red">*</span></span>
                <select className="nv-input" name="category_id" required defaultValue={editing?.category_id ?? params.category ?? ""}>
                  <option value="">Choose a category</option>
                  {allCategories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
                </select>
              </label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Name <span className="text-nv-red">*</span></span><input className="nv-input" name="name" required defaultValue={editing?.name ?? ""} /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Slug</span><input className="nv-input" name="slug" defaultValue={editing?.slug ?? ""} placeholder="Auto from name" /></label>
              <label className="grid gap-1.5"><span className="text-sm font-semibold">Sort order</span><input className="nv-input" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 999} /></label>
              <label className="flex items-end gap-2 pb-3 text-sm font-bold"><input name="is_active" type="checkbox" defaultChecked={editing?.is_active ?? true} /> Active</label>
              <label className="grid gap-1.5 md:col-span-2"><span className="text-sm font-semibold">Description</span><textarea className="nv-input min-h-24" name="description" defaultValue={editing?.description ?? ""} /></label>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-border px-7 py-4">
              <Link href="/admin/business-subcategories" className="nv-button-secondary min-h-10 px-4 py-2 text-xs">Cancel</Link>
              <button className="nv-button min-h-10 px-4 py-2 text-xs" type="submit"><ListTree className="h-4 w-4" />Save Subcategory</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
