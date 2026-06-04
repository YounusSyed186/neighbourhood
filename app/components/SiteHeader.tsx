"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Menu } from "lucide-react";

type NavItem = { label: string; hash: string; href?: never } | { label: string; href: string; hash?: never };

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (event: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    event.preventDefault();
    if (window.location.pathname === "/") {
      const el = document.getElementById(hash);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
        history.replaceState(null, "", `#${hash}`);
      }
    } else {
      window.location.href = `/#${hash}`;
    }
  };

  const navItems: NavItem[] = [
    { label: "Explore", hash: "sections" },
    { label: "Services", href: "/services" },
    { label: "Magazine", hash: "magazine" },
    { label: "This Week", hash: "featured" },
    { label: "Contact", hash: "contact" }
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-foreground transition-all duration-500 ${
        scrolled ? "border-b border-border bg-nv-paper/95 shadow-soft backdrop-blur-xl" : "bg-nv-paper/85 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-2.5">
        <Link href="/" className="group flex items-center" aria-label="The Neighbourhood Voice - home">
          <Image src="/logo.webp" alt="The Neighbourhood Voice" width={160} height={48} priority className="h-11 w-auto transition-transform duration-300 group-hover:-rotate-1 sm:h-12" style={{ width: "auto" }} />
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] font-bold uppercase tracking-wider md:flex">
          {navItems.map((item) => {
            if (item.href) {
              return (
              <Link key={item.href} href={item.href} className="text-foreground/75 transition-colors hover:text-nv-red">
                {item.label}
              </Link>
              );
            }
            const hash = item.hash;
            if (!hash) return null;
            return (
              <a key={hash} href={`/#${hash}`} onClick={(event) => goToSection(event, hash)} className="text-foreground/75 transition-colors hover:text-nv-red">
                {item.label}
              </a>
            );
          })}
          <a href="/#contact" onClick={(event) => goToSection(event, "contact")} className="text-foreground/75 transition-colors hover:text-nv-red">
            List a business
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:flex">
            <MapPin className="h-4 w-4 text-nv-red" />
            <span>Sydney, AU</span>
          </div>
          <button className="rounded-lg p-2 text-foreground hover:bg-foreground/5 md:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
