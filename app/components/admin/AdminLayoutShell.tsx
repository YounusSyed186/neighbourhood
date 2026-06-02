import { AdminSidebar } from "@/components/admin/AdminSidebar";
import type { AdminViewer } from "@/lib/admin";

export function AdminLayoutShell({
  viewer,
  children
}: {
  viewer: AdminViewer;
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen bg-background font-body text-foreground antialiased">
      <AdminSidebar viewer={viewer} />
      <section className="min-w-0 flex-1">
        <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8 lg:pt-8">
          {children}
        </div>
      </section>
    </main>
  );
}
