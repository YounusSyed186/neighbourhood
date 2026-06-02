import { AdminLayoutShell } from "@/components/admin";
import { requireAdmin } from "@/lib/admin";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireAdmin();

  return <AdminLayoutShell viewer={viewer}>{children}</AdminLayoutShell>;
}
