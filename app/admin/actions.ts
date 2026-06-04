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

async function adminContext() {
  const viewer = await requireAdmin();
  return { supabase: createSupabaseAdminClient(), viewer };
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
  const suburbId = text(formData, "suburb_id");
  const suburbName = suburbId
    ? ((await supabase.from("suburbs").select("name").eq("id", suburbId).maybeSingle()).data as { name?: string } | null)?.name ?? null
    : null;
  const payload = {
    event_category_id: text(formData, "event_category_id"),
    suburb_id: suburbId,
    slug: slugify(text(formData, "slug") ?? name),
    name,
    description: text(formData, "description"),
    suburb: suburbName,
    venue_name: text(formData, "venue_name"),
    venue_address: text(formData, "venue_address"),
    start_at: startAt,
    end_at: endAt,
    entered_by: text(formData, "entered_by") ?? "NVAdmin",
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

export async function saveSuburb(formData: FormData) {
  const { supabase, viewer } = await adminContext();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Suburb name is required.");

  const payload = {
    slug: slugify(text(formData, "slug") ?? name),
    name,
    state: text(formData, "state") ?? "NSW",
    postcode: text(formData, "postcode"),
    latitude: text(formData, "latitude") ? Number(text(formData, "latitude")) : null,
    longitude: text(formData, "longitude") ? Number(text(formData, "longitude")) : null,
    is_active: formData.get("is_active") === "on",
    created_by: viewer.id
  };

  const request = id
    ? supabase.from("suburbs").update({ ...payload, created_by: undefined }).eq("id", id)
    : supabase.from("suburbs").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/suburbs");
  redirect("/admin/suburbs");
}

export async function deleteSuburb(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("suburbs").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/suburbs");
}

export async function saveBusinessCategory(formData: FormData) {
  const { supabase, viewer } = await adminContext();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("Business category name is required.");

  const payload = {
    slug: slugify(text(formData, "slug") ?? name),
    name,
    description: text(formData, "description"),
    icon: text(formData, "icon"),
    color: text(formData, "color"),
    sort_order: Number(text(formData, "sort_order") ?? 999),
    is_active: formData.get("is_active") === "on",
    created_by: viewer.id
  };

  const request = id
    ? supabase.from("business_categories").update({ ...payload, created_by: undefined }).eq("id", id)
    : supabase.from("business_categories").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/business-categories");
  revalidatePath("/admin/businesses");
  redirect("/admin/business-categories");
}

export async function deleteBusinessCategory(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("business_categories").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/business-categories");
  revalidatePath("/admin/businesses");
}

export async function saveBusinessSubcategory(formData: FormData) {
  const { supabase, viewer } = await adminContext();
  const id = text(formData, "id");
  const name = text(formData, "name");
  const categoryId = text(formData, "category_id");
  if (!name || !categoryId) throw new Error("Subcategory name and category are required.");

  const payload = {
    category_id: categoryId,
    slug: slugify(text(formData, "slug") ?? name),
    name,
    description: text(formData, "description"),
    sort_order: Number(text(formData, "sort_order") ?? 999),
    is_active: formData.get("is_active") === "on",
    created_by: viewer.id
  };

  const request = id
    ? supabase.from("business_subcategories").update({ ...payload, created_by: undefined }).eq("id", id)
    : supabase.from("business_subcategories").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/business-subcategories");
  revalidatePath("/admin/businesses");
  redirect("/admin/business-subcategories");
}

export async function deleteBusinessSubcategory(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("business_subcategories").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/business-subcategories");
  revalidatePath("/admin/businesses");
}

export async function saveBusiness(formData: FormData) {
  const { supabase, viewer } = await adminContext();
  const id = text(formData, "id");
  const businessName = text(formData, "business_name");
  const categoryId = text(formData, "category_id");
  if (!businessName || !categoryId) throw new Error("Business name and category are required.");

  const status = statusSchema.parse(text(formData, "status") ?? "draft");
  const payload = {
    slug: slugify(text(formData, "slug") ?? businessName),
    business_name: businessName,
    category_id: categoryId,
    subcategory_id: text(formData, "subcategory_id"),
    suburb_id: text(formData, "suburb_id"),
    contact_name: text(formData, "contact_name"),
    mobile: text(formData, "mobile"),
    email: text(formData, "email"),
    website_url: text(formData, "website_url"),
    facebook_url: text(formData, "facebook_url"),
    instagram_url: text(formData, "instagram_url"),
    linkedin_url: text(formData, "linkedin_url"),
    address_line_1: text(formData, "address_line_1"),
    address_line_2: text(formData, "address_line_2"),
    description: text(formData, "description"),
    logo_url: text(formData, "logo_url"),
    cover_image_url: text(formData, "cover_image_url"),
    tags: tagsFromInput(formData.get("tags")),
    sponsor: formData.get("sponsor") === "on",
    status,
    created_by: viewer.id
  };

  const request = id
    ? supabase.from("businesses").update({ ...payload, created_by: undefined }).eq("id", id)
    : supabase.from("businesses").insert(payload);
  const { error } = await request;
  if (error) throw error;
  revalidatePath("/admin/businesses");
  redirect("/admin/businesses");
}

export async function deleteBusiness(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("businesses").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/businesses");
}

export async function addBusinessEventMapping(formData: FormData) {
  const { supabase, viewer } = await adminContext();
  const businessId = text(formData, "business_id");
  const eventId = text(formData, "event_id");
  if (!businessId || !eventId) return;

  const { error } = await supabase.from("business_event_mappings").insert({
    business_id: businessId,
    event_id: eventId,
    sort_order: Number(text(formData, "sort_order") ?? 999),
    created_by: viewer.id
  });
  if (error) throw error;
  revalidatePath(`/admin/businesses/${businessId}`);
  revalidatePath("/events");
}

export async function updateBusinessEventMapping(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const businessId = text(formData, "business_id");
  if (!id || !businessId) return;
  const { error } = await supabase
    .from("business_event_mappings")
    .update({ sort_order: Number(text(formData, "sort_order") ?? 999) })
    .eq("id", id);
  if (error) throw error;
  revalidatePath(`/admin/businesses/${businessId}`);
  revalidatePath("/events");
}

export async function deleteBusinessEventMapping(formData: FormData) {
  const supabase = await adminClient();
  const id = text(formData, "id");
  const businessId = text(formData, "business_id");
  if (!id || !businessId) return;
  const { error } = await supabase.from("business_event_mappings").delete().eq("id", id);
  if (error) throw error;
  revalidatePath(`/admin/businesses/${businessId}`);
  revalidatePath("/events");
}
