import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminViewer, runAdminAction, type AdminAction } from "@/lib/admin/dashboard";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const viewer = await getAdminViewer();
    const action = (await request.json()) as AdminAction;

    await runAdminAction(viewer, action);
    revalidatePath("/admin");
    if (action.action.includes("Magazine")) {
      revalidatePath("/");
      if ("values" in action && "slug" in action.values) {
        revalidatePath(`/magazine/${action.values.slug}`);
      }
      if (action.action === "updateMagazineCover" && action.slug) {
        revalidatePath(`/magazine/${action.slug}`);
      }
    }
    if (action.action === "updateCategory" || action.action === "updateCategoryImage" || action.action === "updateCategoryNavImage") {
      revalidatePath("/");
      if (action.slug) {
        revalidatePath(`/c/${action.slug}`);
      }
    }
    if (action.action === "updateEventImage") {
      revalidatePath("/c/events");
      revalidatePath("/c/markets");
    }
    if (action.action === "updateOfferImage") {
      revalidatePath("/c/deals");
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Admin action failed.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }
}
