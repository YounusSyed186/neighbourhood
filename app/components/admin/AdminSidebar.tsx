"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Building2,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  Home,
  LayoutDashboard,
  ListTree,
  LogOut,
  MapPin,
  Menu,
  ShieldCheck,
  Tags,
  X
} from "lucide-react";
import type { AdminViewer } from "@/lib/admin";

type NavItem = {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
};

type NavGroup = {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  match: (pathname: string) => boolean;
  items: NavItem[];
};

const NAV_ITEMS: NavItem[] = [
  {
    href: "/admin",
    label: "Overview",
    icon: LayoutDashboard,
    match: (pathname) => pathname === "/admin"
  },
];

const EVENT_MANAGEMENT: NavGroup = {
  label: "Events Management",
  icon: CalendarDays,
  match: (pathname) =>
    pathname.startsWith("/admin/events") ||
    pathname.startsWith("/admin/event-categories") ||
    pathname.startsWith("/admin/event-groups"),
  items: [
    {
      href: "/admin/event-categories",
      label: "Event Catagories",
      icon: Tags,
      match: (pathname) => pathname.startsWith("/admin/event-categories")
    },
    {
      href: "/admin/event-groups",
      label: "Event Group",
      icon: FolderKanban,
      match: (pathname) => pathname.startsWith("/admin/event-groups")
    },
    {
      href: "/admin/events",
      label: "Events",
      icon: CalendarDays,
      match: (pathname) => pathname.startsWith("/admin/events")
    }
  ]
};

const BUSINESS_MANAGEMENT: NavGroup = {
  label: "Business Management",
  icon: Building2,
  match: (pathname) =>
    pathname.startsWith("/admin/businesses") ||
    pathname.startsWith("/admin/business-categories") ||
    pathname.startsWith("/admin/business-subcategories") ||
    pathname.startsWith("/admin/suburbs"),
  items: [
    {
      href: "/admin/businesses",
      label: "Businesses",
      icon: Building2,
      match: (pathname) => pathname.startsWith("/admin/businesses")
    },
    {
      href: "/admin/business-categories",
      label: "Business Categories",
      icon: Tags,
      match: (pathname) => pathname.startsWith("/admin/business-categories")
    },
    {
      href: "/admin/business-subcategories",
      label: "Subcategories",
      icon: ListTree,
      match: (pathname) => pathname.startsWith("/admin/business-subcategories")
    },
    {
      href: "/admin/suburbs",
      label: "Suburbs",
      icon: MapPin,
      match: (pathname) => pathname.startsWith("/admin/suburbs")
    }
  ]
};

export function AdminSidebar({ viewer }: { viewer: AdminViewer }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(EVENT_MANAGEMENT.match(pathname));
  const [businessesOpen, setBusinessesOpen] = useState(BUSINESS_MANAGEMENT.match(pathname));

  useEffect(() => {
    setMobileOpen(false);
    if (EVENT_MANAGEMENT.match(pathname)) setEventsOpen(true);
    if (BUSINESS_MANAGEMENT.match(pathname)) setBusinessesOpen(true);
  }, [pathname]);

  const sidebarContent = (
    <div className="flex h-full min-h-0 flex-col">
      <div className={`flex h-16 shrink-0 items-center border-b border-white/10 px-4 ${collapsed ? "justify-center" : "gap-3"}`}>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nv-red">
          <ShieldCheck className="h-4 w-4 text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="truncate text-[11px] font-black uppercase tracking-[0.22em] text-white/50">NV Admin</p>
            <p className="truncate text-xs font-semibold text-white/70">Events workspace</p>
          </div>
        )}
      </div>

      <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-2 py-4">
        <div>
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
              Dashboard
            </p>
          )}
          <div className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`group flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-bold transition-all duration-200 ${
                    active
                      ? "bg-nv-red text-white shadow-lift"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  } ${collapsed ? "justify-center" : ""}`}
                >
                  <Icon className={`h-4 w-4 shrink-0 transition-transform ${active ? "scale-110" : "group-hover:scale-105"}`} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
            <div>
              <button
                type="button"
                onClick={() => setEventsOpen((value) => !value)}
                title={collapsed ? EVENT_MANAGEMENT.label : undefined}
                className={`group flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-bold transition-all duration-200 ${
                  EVENT_MANAGEMENT.match(pathname)
                    ? "bg-nv-red text-white shadow-lift"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                } ${collapsed ? "justify-center" : ""}`}
              >
                <EVENT_MANAGEMENT.icon className={`h-4 w-4 shrink-0 transition-transform ${EVENT_MANAGEMENT.match(pathname) ? "scale-110" : "group-hover:scale-105"}`} />
                {!collapsed && (
                  <>
                    <span className="min-w-0 flex-1 truncate text-left">{EVENT_MANAGEMENT.label}</span>
                    <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform ${eventsOpen ? "rotate-180" : ""}`} />
                  </>
                )}
              </button>
              {!collapsed && eventsOpen && (
                <div className="mt-1 space-y-1 pl-9">
                  {EVENT_MANAGEMENT.items.map((item) => {
                    const Icon = item.icon;
                    const active = item.match(pathname);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex min-h-9 items-center gap-2 rounded-md px-3 text-xs font-bold transition-colors ${
                          active
                            ? "bg-white/10 text-white"
                            : "text-white/45 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => setBusinessesOpen((value) => !value)}
                title={collapsed ? BUSINESS_MANAGEMENT.label : undefined}
                className={`group flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-bold transition-all duration-200 ${
                  BUSINESS_MANAGEMENT.match(pathname)
                    ? "bg-nv-red text-white shadow-lift"
                    : "text-white/60 hover:bg-white/10 hover:text-white"
                } ${collapsed ? "justify-center" : ""}`}
              >
                <BUSINESS_MANAGEMENT.icon className={`h-4 w-4 shrink-0 transition-transform ${BUSINESS_MANAGEMENT.match(pathname) ? "scale-110" : "group-hover:scale-105"}`} />
                {!collapsed && (
                  <>
                    <span className="min-w-0 flex-1 truncate text-left">{BUSINESS_MANAGEMENT.label}</span>
                    <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform ${businessesOpen ? "rotate-180" : ""}`} />
                  </>
                )}
              </button>
              {!collapsed && businessesOpen && (
                <div className="mt-1 space-y-1 pl-9">
                  {BUSINESS_MANAGEMENT.items.map((item) => {
                    const Icon = item.icon;
                    const active = item.match(pathname);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex min-h-9 items-center gap-2 rounded-md px-3 text-xs font-bold transition-colors ${
                          active
                            ? "bg-white/10 text-white"
                            : "text-white/45 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          {!collapsed && (
            <p className="mb-1 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
              Shortcuts
            </p>
          )}
          <div className="space-y-1">
            <Link
              href="/events"
              title={collapsed ? "Public site" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-bold text-white/60 transition-colors hover:bg-white/10 hover:text-white ${collapsed ? "justify-center" : ""}`}
            >
              <Home className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">Public site</span>}
            </Link>
            <Link
              href="/auth/logout"
              title={collapsed ? "Logout" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm font-bold text-white/60 transition-colors hover:bg-white/10 hover:text-white ${collapsed ? "justify-center" : ""}`}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="truncate">Logout</span>}
            </Link>
          </div>
        </div>
      </nav>

      <div className="shrink-0 space-y-2 border-t border-white/10 p-3">
        {!collapsed && (
          <div className="rounded-lg bg-white/5 px-3 py-2.5">
            <p className="text-[10px] font-black uppercase tracking-wider text-white/40">Admin</p>
            <p className="mt-0.5 truncate text-xs font-semibold text-white/75">{viewer.email}</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="hidden min-h-9 w-full items-center justify-center gap-2 rounded-lg px-3 text-xs font-bold text-white/40 transition-colors hover:bg-white/10 hover:text-white lg:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen max-h-screen shrink-0 overflow-hidden border-r border-white/10 bg-nv-ink transition-[width] duration-300 lg:block ${
          collapsed ? "w-16" : "w-[220px]"
        }`}
      >
        {sidebarContent}
      </aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-nv-ink text-white shadow-lg lg:hidden"
        aria-label="Open admin menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close admin menu"
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-64 overflow-hidden border-r border-white/10 bg-nv-ink lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-md text-white/50 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close menu"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </aside>
        </>
      )}
    </>
  );
}
