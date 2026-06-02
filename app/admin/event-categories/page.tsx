import Link from "next/link";
import { Edit, Plus, Search, Tags, Trash2, X } from "lucide-react";
import { deleteEventCategory, saveEventCategory } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { EventCategory } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ create?: string; edit?: string; status?: string; q?: string }>;

export default async function AdminEventCategoriesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();
  const { data } = await supabase.from("event_categories").select("*").order("sort_order").order("name");
  const categories = (data ?? []) as EventCategory[];
  const editing = params.edit ? categories.find((category) => category.id === params.edit) : null;
  const query = params.q?.trim().toLowerCase() ?? "";
  const filtered = categories.filter((category) => {
    if (params.status === "active" && !category.is_active) return false;
    if (params.status === "hidden" && category.is_active) return false;
    if (!query) return true;
    return [category.name, category.slug, category.description, category.icon, category.color]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(query);
  });
  const showModal = params.create === "1" || Boolean(editing);
  const requiredMark = <span className="text-nv-red" aria-hidden="true">*</span>;

  return (
    <div className="space-y-7">
      <section className="-mx-4 border-b border-border bg-card px-4 py-6 sm:-mx-6 sm:px-10 lg:-mx-8 lg:px-10">
        <h1 className="font-display text-3xl leading-none text-foreground">event_catagories</h1>
        <p className="mt-2 text-base text-muted-foreground">Manage event types and category filters.</p>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="grid min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(280px,560px)_176px]">
          <label className="relative min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input name="q" className="nv-input h-12 pl-12" defaultValue={params.q ?? ""} placeholder="Search categories..." />
          </label>
          <select name="status" className="nv-input h-12" defaultValue={params.status ?? ""} aria-label="Status filter">
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="hidden">Hidden</option>
          </select>
          <button className="sr-only" type="submit">Apply filters</button>
        </form>
        <Link className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-nv-red px-6 text-sm font-black text-white shadow-soft transition-colors hover:bg-nv-red-deep" href="/admin/event-categories?create=1">
          <Plus className="h-4 w-4" />
          Create Category
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[minmax(260px,1.4fr)_1fr_120px_120px_160px] gap-4 border-b border-border bg-card px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Category</span>
          <span>Description</span>
          <span>Sort Order</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((category) => (
            <article key={category.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(260px,1.4fr)_1fr_120px_120px_160px] lg:items-center">
              <div className="min-w-0">
                <h3 className="truncate text-xl font-medium leading-tight text-foreground">{category.name}</h3>
                <p className="mt-1 truncate text-sm text-muted-foreground">{category.slug}</p>
              </div>
              <p className="line-clamp-2 text-sm text-muted-foreground">{category.description ?? "No description yet."}</p>
              <p className="text-sm font-medium text-foreground">{category.sort_order}</p>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${category.is_active ? "bg-emerald-100 text-emerald-700" : "bg-muted text-muted-foreground"}`}>
                {category.is_active ? "active" : "hidden"}
              </span>
              <div className="flex items-center gap-2 lg:justify-end">
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold text-foreground transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/event-categories?edit=${category.id}`}>
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Link>
                <form action={deleteEventCategory}>
                  <input type="hidden" name="id" value={category.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Delete ${category.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="p-8 text-center text-muted-foreground">No categories match these filters.</p>}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/45 px-3 py-6 backdrop-blur-sm sm:px-6">
          <form action={saveEventCategory} className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card shadow-lift">
            <input type="hidden" name="id" value={editing?.id ?? ""} />
            <div className="flex items-start justify-between gap-4 border-b border-border px-7 py-6">
              <div>
                <h2 className="font-display text-2xl leading-none text-foreground">{editing ? "Edit Category" : "Create New Category"}</h2>
                {editing && <p className="mt-2 max-w-lg truncate text-sm text-muted-foreground">{editing.name}</p>}
              </div>
              <Link href="/admin/event-categories" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Close category form">
                <X className="h-5 w-5" />
              </Link>
            </div>
            <div className="grid max-h-[calc(100vh-11rem)] gap-4 overflow-y-auto px-7 py-6 md:grid-cols-3">
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Name {requiredMark}</span>
                <input className="nv-input" name="name" required defaultValue={editing?.name ?? ""} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Slug</span>
                <input className="nv-input" name="slug" defaultValue={editing?.slug ?? ""} placeholder="Auto from name" />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Sort order</span>
                <input className="nv-input" name="sort_order" type="number" defaultValue={editing?.sort_order ?? 999} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Icon</span>
                <input className="nv-input" name="icon" defaultValue={editing?.icon ?? ""} placeholder="Calendar, Music, Food" />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Color</span>
                <input className="nv-input" name="color" defaultValue={editing?.color ?? ""} placeholder="red, green, blue" />
              </label>
              <label className="flex items-end gap-2 pb-3 text-sm font-bold">
                <input name="is_active" type="checkbox" defaultChecked={editing?.is_active ?? true} />
                Active
              </label>
              <label className="grid gap-1.5 md:col-span-3">
                <span className="text-sm font-semibold">Description</span>
                <textarea className="nv-input min-h-24" name="description" defaultValue={editing?.description ?? ""} />
              </label>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-border px-7 py-4">
              <Link href="/admin/event-categories" className="nv-button-secondary min-h-10 px-4 py-2 text-xs">Cancel</Link>
              <button className="nv-button min-h-10 px-4 py-2 text-xs" type="submit"><Tags className="h-4 w-4" />Save Category</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
