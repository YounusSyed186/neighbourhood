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
          ? "bg-nv-ink/95 backdrop-blur-xl border-b border-nv-paper/10 shadow-lift"
          : "bg-nv-ink/85 backdrop-blur-sm"
      } text-nv-paper`}
    >
      <div className="container mx-auto flex items-center justify-between py-3.5">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-nv-red-bright text-nv-paper transition-colors group-hover:bg-nv-red">
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight leading-none">
            <span className="text-nv-red-bright">Neighbourhood</span>
            <span className="text-nv-paper"> Voice</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-wider">
          <a href="#sections" className="text-nv-paper/80 hover:text-nv-red-bright transition-colors">Explore</a>
          <a href="#magazine" className="text-nv-paper/80 hover:text-nv-red-bright transition-colors">Magazine</a>
          <a href="#featured" className="text-nv-paper/80 hover:text-nv-red-bright transition-colors">This Week</a>
          <a href="#" className="text-nv-paper/80 hover:text-nv-red-bright transition-colors">List a business</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-nv-paper/60">
            <MapPin className="h-4 w-4 text-nv-red-bright" />
            <span>Sydney, AU</span>
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-nv-paper/10 text-nv-paper">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
