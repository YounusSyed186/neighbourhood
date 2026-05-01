import { useEffect, useState } from "react";
import { MapPin, Menu, MessageCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSection = (e: React.MouseEvent, hash: string) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const el = document.getElementById(hash);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: "smooth" });
        history.replaceState(null, "", `#${hash}`);
      }
    } else {
      navigate(`/#${hash}`);
    }
  };

  const navItems = [
    { label: "Explore", hash: "sections" },
    { label: "Magazine", hash: "magazine" },
    { label: "This Week", hash: "featured" },
    { label: "Contact", hash: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-nv-ink/95 backdrop-blur-xl border-b border-nv-paper/10 shadow-lift"
          : "bg-nv-ink/85 backdrop-blur-sm"
      } text-nv-paper`}
    >
      <div className="container mx-auto flex items-center justify-between py-3.5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-nv-red-bright text-nv-paper transition-colors group-hover:bg-nv-red">
            <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg sm:text-xl tracking-tight leading-none">
            <span className="text-nv-red-bright">Neighbourhood</span>
            <span className="text-nv-paper"> Voice</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-wider">
          {navItems.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              onClick={(e) => goToSection(e, item.hash)}
              className="text-nv-paper/80 hover:text-nv-red-bright transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={(e) => goToSection(e, "contact")}
            className="text-nv-paper/80 hover:text-nv-red-bright transition-colors"
          >
            List a business
          </a>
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
