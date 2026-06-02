"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { slugify, tagsFromInput } from "@/lib/utils";
import type { Status } from "@/lib/supabase/types";

const statusSchema = z.enum(["draft", "published", "archived"]);

function text(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
}

function datetime(formData: FormData, key: string) {
  const value = text(formData, key);
  return value ? new Date(value).toISOString() : null;
}

function statusWithPublishedAt(status: Status, current?: string | null) {
  return {
    status,
    published_at: status === "published" ? current ?? new Date().toISOString() : null
  };
}

async function adminClient() {
  await requireAdmin();
  return createSupabaseAdminClient();
}

export async function saveEventCategory(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Category name is required.");

  const payload = {
    name,
    slug: slugify(text(formData, "slug") ?? name),
    description: text(formData, "description"),
    icon: text(formData, "icon"),
    color: text(formData, "color"),
    sort_order: Number(text(formData, "sort_order") ?? 999),
    is_active: formData.get("is_active") === "on"
  };

  const request = id
    ? supabase.from("event_categories").update(payload).eq("id", id)
    : supabase.from("event_categories").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/event-categories");
  revalidatePath("/events");
  redirect("/admin/event-categories");
}

export async function deleteEventCategory(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("event_categories").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/event-categories");
  revalidatePath("/events");
}

export async function saveEvent(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Event name is required.");

  const status = statusSchema.parse(text(formData, "status") ?? "draft");
  const startAt = datetime(formData, "start_at");
  const endAt = datetime(formData, "end_at");
  if (startAt && endAt && new Date(endAt) < new Date(startAt)) {
    throw new Error("End date must be after start date.");
  }

  const currentPublishedAt = text(formData, "published_at");
  const payload = {
    event_category_id: text(formData, "event_category_id"),
    slug: slugify(text(formData, "slug") ?? name),
    name,
    description: text(formData, "description"),
    suburb: text(formData, "suburb"),
    venue_name: text(formData, "venue_name"),
    venue_address: text(formData, "venue_address"),
    start_at: startAt,
    end_at: endAt,
    entered_by: text(formData, "entered_by"),
    source: text(formData, "source"),
    tags: tagsFromInput(formData.get("tags")),
    website_url: text(formData, "website_url"),
    image_url: text(formData, "image_url"),
    ...statusWithPublishedAt(status, currentPublishedAt)
  };

  const request = id
    ? supabase.from("events").update(payload).eq("id", id)
    : supabase.from("events").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/events");
  revalidatePath("/events");
  redirect("/admin/events");
}

export async function deleteEvent(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/events");
  revalidatePath("/events");
}

export async function saveEventGroup(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Group name is required.");

  const status = statusSchema.parse(text(formData, "status") ?? "draft");
  const startsAt = datetime(formData, "starts_at");
  const endsAt = datetime(formData, "ends_at");
  if (startsAt && endsAt && new Date(endsAt) < new Date(startsAt)) {
    throw new Error("End date must be after start date.");
  }

  const payload = {
    slug: slugify(text(formData, "slug") ?? name),
    name,
    description: text(formData, "description"),
    cover_image_url: text(formData, "cover_image_url"),
    starts_at: startsAt,
    ends_at: endsAt,
    ...statusWithPublishedAt(status, text(formData, "published_at"))
  };

  const request = id
    ? supabase.from("event_groups").update(payload).eq("id", id)
    : supabase.from("event_groups").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/event-groups");
  revalidatePath("/event-groups");
  redirect("/admin/event-groups");
}

export async function deleteEventGroup(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("event_groups").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/event-groups");
  revalidatePath("/event-groups");
}

export async function addEventMapping(formData: FormData) {
  const supabase = await adminClient();
  const event_group_id = text(formData, "event_group_id");
  const event_id = text(formData, "event_id");
  if (!event_group_id || !event_id) return;

  const { error } = await supabase.from("event_mappings").insert({
    event_group_id,
    event_id,
    sort_order: Number(text(formData, "sort_order") ?? 999)
  });
  if (error) throw error;
  revalidatePath(`/admin/event-groups/${event_group_id}`);
  revalidatePath("/event-groups");
}

export async function updateEventMapping(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const groupId = text(formData, "event_group_id");
  if (!id || !groupId) return;
  const { error } = await supabase
    .from("event_mappings")
    .update({ sort_order: Number(text(formData, "sort_order") ?? 999) })
    .eq("id", id);
  if (error) throw error;
  revalidatePath(`/admin/event-groups/${groupId}`);
  revalidatePath("/event-groups");
}

export async function deleteEventMapping(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const groupId = text(formData, "event_group_id");
  if (!id || !groupId) return;
  const { error } = await supabase.from("event_mappings").delete().eq("id", id);
  if (error) throw error;
  revalidatePath(`/admin/event-groups/${groupId}`);
  revalidatePath("/event-groups");
}
