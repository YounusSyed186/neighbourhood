import { useEffect, useState } from "react";
import { MapPin, Menu, MessageCircle } from "lucide-react";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-nv-paper/95 backdrop-blur-xl border-b border-nv-ink/10 text-nv-ink shadow-soft"
          : "bg-nv-paper/80 backdrop-blur-sm text-nv-ink"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-3.5">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-nv-red text-nv-paper transition-colors group-hover:bg-nv-red-deep">
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight leading-none">
            <span className="text-nv-red">Neighbourhood</span>
            <span className="text-nv-ink"> Voice</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-wider">
          <a href="#sections" className="hover:text-nv-red transition-colors">Explore</a>
          <a href="#magazine" className="hover:text-nv-red transition-colors">Magazine</a>
          <a href="#featured" className="hover:text-nv-red transition-colors">This Week</a>
          <a href="#" className="hover:text-nv-red transition-colors">List a business</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nv-ink/60">
            <MapPin className="h-4 w-4 text-nv-red" />
            <span>Sydney, AU</span>
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-nv-ink/5">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
