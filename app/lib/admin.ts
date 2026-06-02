import { redirect } from "next/navigation";
import { getAdminEmails, hasPublicSupabaseEnv } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export type AdminViewer = {
  id: string;
  email: string;
};

export async function requireAdmin(): Promise<AdminViewer> {
  if (!hasPublicSupabaseEnv()) {
    redirect("/auth/login?error=supabase-not-configured&redirectTo=/admin");
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user?.email) {
    redirect("/auth/login?redirectTo=/admin");
  }

  const email = user.email.toLowerCase();
  const bootstrapAdmin = getAdminEmails().includes(email);
  const admin = createSupabaseAdminClient();

  if (bootstrapAdmin) {
    await admin.from("users").upsert({
      id: user.id,
      email,
      full_name: typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : null,
      role: "admin",
      is_active: true,
      last_login_at: new Date().toISOString()
    }, { onConflict: "id" });

    return { id: user.id, email };
  }

  const { data: adminUser } = await admin
    .from("users")
    .select("id,email,is_active,role")
    .eq("id", user.id)
    .eq("is_active", true)
    .eq("role", "admin")
    .maybeSingle();

  if (!adminUser) {
    redirect("/unauthorized");
  }

  await admin.from("users").update({ last_login_at: new Date().toISOString() }).eq("id", user.id);

  return { id: user.id, email };
}
