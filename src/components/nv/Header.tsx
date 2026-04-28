import { useEffect, useState } from "react";
import { MapPin, Menu } from "lucide-react";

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
        scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-4">
        <a href="#" className="flex items-center gap-2 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper font-display font-bold text-lg group-hover:bg-accent transition-colors">
            N
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">
            Neighbourhood<span className="text-accent">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#sections" className="hover:text-accent transition-colors">Explore</a>
          <a href="#magazine" className="hover:text-accent transition-colors">Magazine</a>
          <a href="#featured" className="hover:text-accent transition-colors">This Week</a>
          <a href="#" className="hover:text-accent transition-colors">List a business</a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            <span>Sydney, AU</span>
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-secondary">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
