import Link from "next/link";
import { Edit, FolderKanban, ListPlus, Plus, Search, Trash2, X } from "lucide-react";
import { deleteEventGroup, saveEventGroup } from "@/admin/actions";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDateTime, toDatetimeLocal } from "@/lib/utils";
import type { EventGroup } from "@/lib/supabase/types";

export const dynamic = "force-dynamic";

type SearchParams = Promise<{ create?: string; edit?: string; status?: string; q?: string }>;

export default async function AdminEventGroupsPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();
  const { data } = await supabase.from("event_groups").select("*").order("starts_at", { ascending: true, nullsFirst: false }).order("created_at", { ascending: false });
  const groups = (data ?? []) as EventGroup[];
  const editing = params.edit ? groups.find((group) => group.id === params.edit) : null;
  const query = params.q?.trim().toLowerCase() ?? "";
  const filtered = groups.filter((group) => {
    if (params.status && group.status !== params.status) return false;
    if (!query) return true;
    return [group.name, group.slug, group.description]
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
        <h1 className="font-display text-3xl leading-none text-foreground">Event Group</h1>
        <p className="mt-2 text-base text-muted-foreground">Create reusable parent-style guides and map events into each group.</p>
      </section>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <form className="grid min-w-0 flex-1 gap-4 lg:grid-cols-[minmax(280px,560px)_176px]">
          <label className="relative min-w-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input name="q" className="nv-input h-12 pl-12" defaultValue={params.q ?? ""} placeholder="Search event groups..." />
          </label>
          <select name="status" className="nv-input h-12" defaultValue={params.status ?? ""} aria-label="Status filter">
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          <button className="sr-only" type="submit">Apply filters</button>
        </form>
        <Link className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-nv-red px-6 text-sm font-black text-white shadow-soft transition-colors hover:bg-nv-red-deep" href="/admin/event-groups?create=1">
          <Plus className="h-4 w-4" />
          Create Group
        </Link>
      </div>

      <section className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[minmax(220px,1fr)_110px_110px_110px_90px_170px] gap-3 border-b border-border bg-card px-5 py-4 text-sm font-semibold text-muted-foreground lg:grid">
          <span>Group</span>
          <span>Starts</span>
          <span>Ends</span>
          <span>Created On</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.map((group) => (
            <article key={group.id} className="grid gap-4 px-5 py-5 lg:grid-cols-[minmax(220px,1fr)_110px_110px_110px_90px_170px] lg:items-center lg:gap-3">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-nv-red/10">
                  {group.cover_image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={group.cover_image_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <FolderKanban className="h-5 w-5 text-nv-red" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-xl font-medium leading-tight text-foreground">{group.name}</h3>
                  <p className="mt-1 truncate text-sm text-muted-foreground">{group.slug}</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{formatDateTime(group.starts_at)}</p>
              <p className="text-sm text-muted-foreground">{formatDateTime(group.ends_at)}</p>
              <p className="text-sm text-muted-foreground">{formatDateTime(group.created_at)}</p>
              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                group.status === "published"
                  ? "bg-emerald-100 text-emerald-700"
                  : group.status === "archived"
                    ? "bg-muted text-muted-foreground"
                    : "bg-amber-100 text-amber-700"
              }`}>
                {group.status}
              </span>
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold text-foreground transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/event-groups/${group.id}`}>
                  <ListPlus className="h-3.5 w-3.5" />
                  Map
                </Link>
                <Link className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-xs font-bold text-foreground transition-colors hover:border-nv-red/50 hover:text-nv-red" href={`/admin/event-groups?edit=${group.id}`}>
                  <Edit className="h-3.5 w-3.5" />
                  Edit
                </Link>
                <form action={deleteEventGroup}>
                  <input type="hidden" name="id" value={group.id} />
                  <button className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-red-50 hover:text-nv-red" type="submit" aria-label={`Delete ${group.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="p-8 text-center text-muted-foreground">No event groups match these filters.</p>}
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/45 px-3 py-6 backdrop-blur-sm sm:px-6">
          <form action={saveEventGroup} className="w-full max-w-3xl overflow-hidden rounded-lg border border-border bg-card shadow-lift">
            <input type="hidden" name="id" value={editing?.id ?? ""} />
            <input type="hidden" name="published_at" value={editing?.published_at ?? ""} />
            <div className="flex items-start justify-between gap-4 border-b border-border px-7 py-6">
              <div>
                <h2 className="font-display text-2xl leading-none text-foreground">{editing ? "Edit Event Group" : "Create New Event Group"}</h2>
                {editing && <p className="mt-2 max-w-lg truncate text-sm text-muted-foreground">{editing.name}</p>}
              </div>
              <Link href="/admin/event-groups" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Close event group form">
                <X className="h-5 w-5" />
              </Link>
            </div>
            <div className="grid max-h-[calc(100vh-11rem)] gap-4 overflow-y-auto px-7 py-6 md:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Name {requiredMark}</span>
                <input className="nv-input" name="name" required defaultValue={editing?.name ?? ""} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Slug</span>
                <input className="nv-input" name="slug" defaultValue={editing?.slug ?? ""} placeholder="Auto from name" />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Starts</span>
                <input className="nv-input" name="starts_at" type="datetime-local" defaultValue={toDatetimeLocal(editing?.starts_at)} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Ends</span>
                <input className="nv-input" name="ends_at" type="datetime-local" defaultValue={toDatetimeLocal(editing?.ends_at)} />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Status {requiredMark}</span>
                <select className="nv-input" name="status" required defaultValue={editing?.status ?? "draft"}>
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm font-semibold">Cover image URL</span>
                <input className="nv-input" name="cover_image_url" type="url" defaultValue={editing?.cover_image_url ?? ""} />
              </label>
              <label className="grid gap-1.5 md:col-span-2">
                <span className="text-sm font-semibold">Description</span>
                <textarea className="nv-input min-h-24" name="description" defaultValue={editing?.description ?? ""} />
              </label>
            </div>
            <div className="flex items-center justify-end gap-3 border-t border-border px-7 py-4">
              <Link href="/admin/event-groups" className="nv-button-secondary min-h-10 px-4 py-2 text-xs">Cancel</Link>
              <button className="nv-button min-h-10 px-4 py-2 text-xs" type="submit"><FolderKanban className="h-4 w-4" />Save Group</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
