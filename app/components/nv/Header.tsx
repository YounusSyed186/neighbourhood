"use client";

import { type MouseEvent, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, BookOpen, ChevronDown, LogIn, LogOut, MapPin, Menu, Newspaper, UserCircle } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import posthog from "posthog-js";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo.webp";
import { CATEGORIES, CATEGORY_LIST, type CategoryDef, type CategorySlug } from "@/data/categories";
import { assetUrl } from "@/lib/assets";
import { isPostHogEnabled } from "@/lib/posthog";
import { createSupabaseBrowserClient, hasSupabaseBrowserEnv } from "@/lib/supabase/browser";

const sectionNavItems = [
  { label: "Latest", hash: "blogs" },
  { label: "Guides", hash: "sections" },
  { label: "This Week", hash: "featured" },
];

const routeNavItems = [
  { label: "Magazine", href: "/magazine/may-2026", icon: Newspaper },
  { label: "Journal", href: "/blogs", icon: BookOpen },
];

function toCategorySlug(value: unknown): CategorySlug | undefined {
  return typeof value === "string" && value in CATEGORIES ? (value as CategorySlug) : undefined;
}

function categoryFromRow(row: {
  slug: string;
  name?: string | null;
  group_name?: string | null;
  blurb?: string | null;
  tagline?: string | null;
  hero_image?: string | null;
  nav_image?: string | null;
}): CategoryDef | undefined {
  const slug = toCategorySlug(row.slug);
  if (!slug) return undefined;

  const fallback = CATEGORIES[slug];
  return {
    slug,
    name: row.name || fallback.name,
    group: row.group_name === "Discovery" ? "Discovery" : "Services",
    blurb: row.blurb || fallback.blurb,
    tagline: row.tagline || fallback.tagline,
    imageUrl: row.hero_image ?? fallback.imageUrl,
    navImageUrl: row.nav_image ?? row.hero_image ?? fallback.navImageUrl ?? fallback.imageUrl,
  };
}

export const Header = ({ categories }: { categories?: CategoryDef[] }) => {
  const supabaseConfigured = hasSupabaseBrowserEnv();
  const [navCategories, setNavCategories] = useState<CategoryDef[]>(categories ?? CATEGORY_LIST);
  const [scrolled, setScrolled] = useState(false);
  const [authChecked, setAuthChecked] = useState(!supabaseConfigured);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (categories?.length) {
      setNavCategories(categories);
    }
  }, [categories]);

  useEffect(() => {
    if (!supabaseConfigured) return;

    let mounted = true;
    const supabase = createSupabaseBrowserClient();

    void (async () => {
      try {
        const { data } = await supabase
          .from("categories")
          .select("*")
          .order("sort_order");
        if (!mounted || !data?.length) return;
        const next = data
          .map(categoryFromRow)
          .filter((category): category is CategoryDef => Boolean(category));
        if (next.length) setNavCategories(next);
      } catch {
        // Static fallback categories stay in place.
      }
    })();

    return () => {
      mounted = false;
    };
  }, [supabaseConfigured]);

  useEffect(() => {
    if (!supabaseConfigured) return;

    let mounted = true;
    const supabase = createSupabaseBrowserClient();

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (!mounted) return;
        setUserEmail(data.user?.email ?? null);
      })
      .catch(() => {
        if (!mounted) return;
        setUserEmail(null);
      })
      .finally(() => {
        if (!mounted) return;
        setAuthChecked(true);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setUserEmail(session?.user?.email ?? null);
      setAuthChecked(true);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabaseConfigured]);

  useEffect(() => {
    if (!authChecked || !userEmail || !isPostHogEnabled()) return;

    posthog.identify(userEmail, { email: userEmail });
  }, [authChecked, userEmail]);

  const goToSection = (e: MouseEvent, hash: string) => {
    e.preventDefault();
    if (pathname === "/") {
      const el = document.getElementById(hash);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
        window.history.replaceState(null, "", `#${hash}`);
      }
    } else {
      router.push(`/#${hash}`);
    }
  };

  const isRouteActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isCategoryActive = pathname.startsWith("/c/");
  const categoryGroups = ["Services", "Discovery"] as const;
  const categoryNavItems = useMemo(
    () =>
      navCategories.map((category) => ({
        label: category.name,
        href: `/c/${category.slug}`,
        group: category.group,
        blurb: category.tagline,
        imageUrl: category.navImageUrl ?? category.imageUrl,
      })),
    [navCategories],
  );
  const navLinkClass = (active = false) =>
    `inline-flex h-9 items-center rounded-full px-3 text-[12px] font-bold uppercase tracking-[0.11em] transition-all ${
      active
        ? "bg-nv-red text-nv-paper shadow-[0_10px_24px_-18px_hsl(var(--nv-red))]"
        : "text-foreground/70 hover:bg-nv-red/10 hover:text-nv-red"
    }`;
  const accountLabel = userEmail?.split("@")[0] ?? "Account";

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/70 bg-nv-paper/95 shadow-soft backdrop-blur-xl"
          : "border-b border-border/60 bg-nv-paper/95 shadow-soft backdrop-blur-xl"
      } text-foreground`}
    >
      <div className="container mx-auto flex h-[72px] items-center justify-between gap-4 py-2">
        <Link href="/" className="flex items-center group" aria-label="The Neighbourhood Voice — home">
          <img
            src={assetUrl(logo)}
            alt="The Neighbourhood Voice"
            width={160}
            height={48}
            fetchPriority="high"
            className="h-11 sm:h-12 w-auto transition-transform duration-300 group-hover:-rotate-1"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-border/80 bg-card/72 p-1 shadow-soft backdrop-blur-xl">
          {sectionNavItems.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              onClick={(e) => goToSection(e, item.hash)}
              className={navLinkClass()}
            >
              {item.label}
            </a>
          ))}

          <DropdownMenu>
            <DropdownMenuTrigger className={`${navLinkClass(isCategoryActive)} group gap-1 outline-none data-[state=open]:bg-nv-red/10 data-[state=open]:text-nv-red`}>
              Categories
              <ChevronDown className="h-3.5 w-3.5 transition-transform group-data-[state=open]:rotate-180" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="mt-2 w-[640px] rounded-lg border-border/80 p-2 shadow-lift">
              <div className="grid grid-cols-2 gap-2">
                {categoryGroups.map((group) => (
                  <div key={group}>
                    <DropdownMenuLabel className="px-3 pb-2 pt-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {group}
                    </DropdownMenuLabel>
                    <div className="grid gap-1">
                      {categoryNavItems
                        .filter((item) => item.group === group)
                        .map((item) => (
                          <DropdownMenuItem key={item.href} asChild>
                            <Link
                              href={item.href}
                              className={`group grid min-h-16 grid-cols-[56px_minmax(0,1fr)] items-center gap-3 rounded-md px-2 py-2 ${
                                isRouteActive(item.href) ? "bg-nv-red/10 text-nv-red" : ""
                              }`}
                            >
                              <span className="flex h-12 w-14 items-center justify-center overflow-hidden rounded-md border border-border bg-muted/40">
                                {item.imageUrl ? (
                                  <img src={item.imageUrl} alt={`${item.label} category`} className="h-full w-full object-cover" />
                                ) : (
                                  <span className="text-xs font-black uppercase tracking-[0.08em] text-muted-foreground">
                                    {item.label.slice(0, 2)}
                                  </span>
                                )}
                              </span>
                              <span className="min-w-0">
                                <span className="flex w-full items-center justify-between gap-3 text-sm font-semibold">
                                  <span className="truncate">{item.label}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                                </span>
                                <span className="mt-0.5 block truncate text-xs text-muted-foreground">{item.blurb}</span>
                              </span>
                            </Link>
                          </DropdownMenuItem>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {routeNavItems.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass(isRouteActive(item.href))}>
              {item.label}
            </Link>
          ))}
          <a
            href="/#contact"
            onClick={(e) => goToSection(e, "contact")}
            className={navLinkClass()}
          >
            List a business
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden xl:flex h-10 items-center gap-1.5 rounded-full border border-border/80 bg-card/70 px-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground shadow-soft">
            <MapPin className="h-4 w-4 text-nv-red" />
            <span>Sydney, AU</span>
          </div>
          {!authChecked ? (
            <span
              aria-hidden="true"
              className="hidden h-10 w-28 rounded-full border border-border bg-card shadow-soft sm:inline-flex"
            />
          ) : userEmail ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden h-10 max-w-[172px] items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-bold uppercase tracking-[0.12em] text-foreground/70 shadow-soft outline-none transition-colors hover:border-nv-red/30 hover:bg-nv-red/10 hover:text-nv-red data-[state=open]:border-nv-red/30 data-[state=open]:bg-nv-red/10 data-[state=open]:text-nv-red sm:inline-flex">
                <UserCircle className="h-4 w-4 shrink-0 text-nv-red" />
                <span className="min-w-0 truncate">{accountLabel}</span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="mt-2 w-64 rounded-lg border-border/80 p-2 shadow-lift">
                <DropdownMenuLabel className="px-3 py-2">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Signed in</span>
                  <span className="mt-1 block truncate text-sm font-semibold normal-case tracking-normal text-foreground">
                    {userEmail}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/logout" className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold">
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              href="/login"
              className="hidden h-10 items-center gap-2 rounded-full border border-border bg-card px-3 text-xs font-bold uppercase tracking-[0.12em] text-foreground/70 shadow-soft transition-colors hover:border-nv-red/30 hover:bg-nv-red/10 hover:text-nv-red sm:inline-flex"
            >
              <LogIn className="h-4 w-4" />
              Sign in
            </Link>
          )}
          <Sheet>
            <SheetTrigger className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft transition-colors hover:bg-nv-red/10 hover:text-nv-red" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent className="w-[88vw] max-w-sm overflow-y-auto border-border bg-nv-paper p-0">
              <div className="border-b border-border bg-gradient-paper px-6 pb-6 pt-7">
                <SheetTitle className="font-display text-2xl tracking-tight">Neighbourhood Voice</SheetTitle>
                <SheetDescription className="mt-2 text-sm">
                  Local stories, magazine issues, guides and small business discovery.
                </SheetDescription>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-card px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground shadow-soft">
                  <MapPin className="h-4 w-4 text-nv-red" />
                  Sydney, AU
                </div>
              </div>

              <div className="space-y-7 px-6 py-7">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Sections
                  </p>
                  <div className="mt-3 grid gap-2">
                    {sectionNavItems.map((item) => (
                      <SheetClose asChild key={item.hash}>
                        <a
                          href={`/#${item.hash}`}
                          onClick={(e) => goToSection(e, item.hash)}
                          className="rounded-md px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] text-foreground/75 transition-colors hover:bg-nv-red/10 hover:text-nv-red"
                        >
                          {item.label}
                        </a>
                      </SheetClose>
                    ))}
                    <SheetClose asChild>
                      <a
                        href="/#contact"
                        onClick={(e) => goToSection(e, "contact")}
                        className="rounded-md px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] text-foreground/75 transition-colors hover:bg-nv-red/10 hover:text-nv-red"
                      >
                        List a business
                      </a>
                    </SheetClose>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Reading
                  </p>
                  <div className="mt-3 grid gap-2">
                    {routeNavItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] transition-colors ${
                            isRouteActive(item.href)
                              ? "bg-nv-red text-nv-paper"
                              : "text-foreground/75 hover:bg-nv-red/10 hover:text-nv-red"
                          }`}
                        >
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>

                {!authChecked ? (
                  <div className="h-11 rounded-md border border-border bg-card" aria-hidden="true" />
                ) : userEmail ? (
                  <div className="overflow-hidden rounded-md border border-border bg-card">
                    <div className="flex items-center gap-3 px-3 py-3">
                      <UserCircle className="h-5 w-5 shrink-0 text-nv-red" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Signed in</p>
                        <p className="truncate text-sm font-semibold text-foreground">{userEmail}</p>
                      </div>
                    </div>
                    <SheetClose asChild>
                      <Link
                        href="/logout"
                        className="flex items-center gap-3 border-t border-border px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] text-foreground/75 transition-colors hover:bg-nv-red/10 hover:text-nv-red"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign out
                      </Link>
                    </SheetClose>
                  </div>
                ) : (
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className="flex items-center gap-3 rounded-md border border-border bg-card px-3 py-2 text-sm font-bold uppercase tracking-[0.12em] text-foreground/75 transition-colors hover:bg-nv-red/10 hover:text-nv-red"
                    >
                      <LogIn className="h-4 w-4" />
                      Sign in
                    </Link>
                  </SheetClose>
                )}

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    Categories
                  </p>
                  <div className="mt-3 grid gap-2">
                    {categoryNavItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className={`grid grid-cols-[56px_minmax(0,1fr)] items-center gap-3 rounded-md border px-2 py-2 text-sm font-semibold transition-colors ${
                            isRouteActive(item.href)
                              ? "border-nv-red/40 bg-nv-red/10 text-nv-red"
                              : "border-border bg-background text-foreground/75 hover:border-nv-red/30 hover:text-nv-red"
                          }`}
                        >
                          <span className="flex h-12 w-14 items-center justify-center overflow-hidden rounded-md border border-border bg-muted/40">
                            {item.imageUrl ? (
                              <img src={item.imageUrl} alt={`${item.label} category`} className="h-full w-full object-cover" />
                            ) : (
                              <span className="text-xs font-black uppercase tracking-[0.08em] text-muted-foreground">
                                {item.label.slice(0, 2)}
                              </span>
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate">{item.label}</span>
                            <span className="mt-0.5 block truncate text-xs font-medium text-muted-foreground">{item.blurb}</span>
                          </span>
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};
