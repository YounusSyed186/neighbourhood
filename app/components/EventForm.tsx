import Link from "next/link";
import { Save, X } from "lucide-react";
import { saveEvent } from "@/admin/actions";
import { ImageUploadField } from "@/components/ImageUploadField";
import { toDatetimeLocal } from "@/lib/utils";
import type { EventCategory, EventRow, Suburb } from "@/lib/supabase/types";

export function EventForm({
  event,
  categories,
  suburbs,
  variant = "panel"
}: {
  event?: EventRow | null;
  categories: EventCategory[];
  suburbs: Suburb[];
  variant?: "panel" | "modal";
}) {
  const isModal = variant === "modal";
  const requiredMark = <span className="text-nv-red" aria-hidden="true">*</span>;

  return (
    <form action={saveEvent} className={isModal ? "bg-card" : "nv-panel p-5"}>
      <input type="hidden" name="id" value={event?.id ?? ""} />
      <input type="hidden" name="published_at" value={event?.published_at ?? ""} />
      <div className={`flex items-start justify-between gap-4 ${isModal ? "border-b border-border px-7 py-6" : "mb-5"}`}>
        <div>
          {!isModal && <p className="nv-label">{event ? "Edit event" : "Create event"}</p>}
          <h2 className={isModal ? "font-display text-2xl leading-none text-foreground" : "mt-1 font-display text-2xl"}>
            {event ? "Edit Event" : "Create New Event"}
          </h2>
          {event && <p className="mt-2 max-w-lg truncate text-sm text-muted-foreground">{event.name}</p>}
        </div>
        {isModal ? (
          <Link href="/admin/events" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Close event form">
            <X className="h-5 w-5" />
          </Link>
        ) : (
          <button className="nv-button" type="submit">
            <Save className="h-4 w-4" />
            Save
          </button>
        )}
      </div>

      <div className={`grid gap-4 md:grid-cols-2 ${isModal ? "max-h-[calc(100vh-11rem)] overflow-y-auto px-7 py-6" : ""}`}>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Event Title {requiredMark}</span>
          <input className="nv-input" name="name" required defaultValue={event?.name ?? ""} placeholder="Enter event title" />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Slug</span>
          <input className="nv-input" name="slug" defaultValue={event?.slug ?? ""} placeholder="Auto from name" />
        </label>
        <label className="grid gap-1.5 md:col-span-2">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Description</span>
          <textarea className="nv-input min-h-28" name="description" defaultValue={event?.description ?? ""} placeholder="Describe your event..." />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Event type</span>
          <select className="nv-input" name="event_category_id" defaultValue={event?.event_category_id ?? ""}>
            <option value="">Uncategorised</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Suburb / precinct</span>
          <select className="nv-input" name="suburb_id" defaultValue={event?.suburb_id ?? ""}>
            <option value="">No suburb</option>
            {suburbs.map((suburb) => (
              <option key={suburb.id} value={suburb.id}>{suburb.name}{suburb.postcode ? ` (${suburb.postcode})` : ""}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Starts On <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input className="nv-input" name="start_at" type="datetime-local" defaultValue={toDatetimeLocal(event?.start_at)} />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Ends On <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input className="nv-input" name="end_at" type="datetime-local" defaultValue={toDatetimeLocal(event?.end_at)} />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Venue name</span>
          <input className="nv-input" name="venue_name" defaultValue={event?.venue_name ?? ""} />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Status {requiredMark}</span>
          <select className="nv-input" name="status" required defaultValue={event?.status ?? "draft"}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <label className="grid gap-1.5 md:col-span-2">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Location detail <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input className="nv-input" name="venue_address" defaultValue={event?.venue_address ?? ""} placeholder="Venue address or extra detail" />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Created by</span>
          <input className="nv-input" name="entered_by" defaultValue={event?.entered_by ?? "NVAdmin"} />
        </label>
        <label className="grid gap-1.5">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Source</span>
          <input className="nv-input" name="source" defaultValue={event?.source ?? ""} placeholder="Manual, council listing, spreadsheet" />
        </label>
        <label className="grid gap-1.5 md:col-span-2">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Tags</span>
          <input className="nv-input" name="tags" defaultValue={event?.tags?.join(", ") ?? ""} placeholder="kids, free, outdoor" />
        </label>
        <label className="grid gap-1.5 md:col-span-2">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Booking / registration URL <span className="font-normal text-muted-foreground">(optional)</span></span>
          <input className="nv-input" name="website_url" type="url" defaultValue={event?.website_url ?? ""} placeholder="https://..." />
          {isModal && <span className="text-xs text-muted-foreground">Shown on the event page when set. Leave empty to hide the booking card.</span>}
        </label>
        <label className="grid gap-1.5 md:col-span-2">
          <span className={isModal ? "text-sm font-semibold" : "nv-label"}>Image URL</span>
          <ImageUploadField
            name="image_url"
            defaultValue={event?.image_url}
            entity={event?.slug || event?.id || "new-event"}
            label={event?.image_url ? "Replace image" : "Upload image"}
          />
        </label>
      </div>
      {isModal && (
        <div className="flex items-center justify-end gap-3 border-t border-border px-7 py-4">
          <Link href="/admin/events" className="nv-button-secondary min-h-10 px-4 py-2 text-xs">Cancel</Link>
          <button className="nv-button min-h-10 px-4 py-2 text-xs" type="submit">
            <Save className="h-4 w-4" />
            Save Event
          </button>
        </div>
      )}
    </form>
  );
}
