import Link from "next/link";
import { CalendarDays, FolderKanban, LayoutGrid, LogOut, Tags } from "lucide-react";
import type { AdminViewer } from "@/lib/admin";

const items = [
  { href: "/admin/events", label: "Events", icon: CalendarDays },
  { href: "/admin/event-categories", label: "event_catagories", icon: Tags },
  { href: "/admin/event-groups", label: "Event Group", icon: FolderKanban }
];

export function AdminNav({ viewer }: { viewer: AdminViewer }) {
  return (
    <aside className="nv-panel p-4 lg:sticky lg:top-24">
      <div className="mb-5 rounded-md bg-nv-red/10 p-3">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-nv-red">Admin</p>
        <p className="mt-1 truncate text-sm font-bold">{viewer.email}</p>
      </div>
      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-black uppercase tracking-wider text-foreground/75 transition-colors hover:bg-secondary hover:text-nv-red">
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
        <Link href="/events" className="flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-black uppercase tracking-wider text-foreground/75 transition-colors hover:bg-secondary hover:text-nv-red">
          <LayoutGrid className="h-4 w-4" />
          Public
        </Link>
        <Link href="/auth/logout" className="flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-black uppercase tracking-wider text-foreground/75 transition-colors hover:bg-secondary hover:text-nv-red">
          <LogOut className="h-4 w-4" />
          Logout
        </Link>
      </nav>
    </aside>
  );
}
