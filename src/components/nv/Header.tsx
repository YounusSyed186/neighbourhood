import { useEffect, useState } from "react";
import { MapPin, Menu } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.webp";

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
          ? "bg-nv-paper/95 backdrop-blur-xl border-b border-border shadow-soft"
          : "bg-nv-paper/85 backdrop-blur-sm"
      } text-foreground`}
    >
      <div className="container mx-auto flex items-center justify-between py-2.5">
        <Link to="/" className="flex items-center group" aria-label="The Neighbourhood Voice — home">
          <img
            src={logo}
            alt="The Neighbourhood Voice"
            width={160}
            height={48}
            fetchPriority="high"
            className="h-11 sm:h-12 w-auto transition-transform duration-300 group-hover:-rotate-1"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold uppercase tracking-wider">
          {navItems.map((item) => (
            <a
              key={item.hash}
              href={`/#${item.hash}`}
              onClick={(e) => goToSection(e, item.hash)}
              className="text-foreground/75 hover:text-nv-red transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/#contact"
            onClick={(e) => goToSection(e, "contact")}
            className="text-foreground/75 hover:text-nv-red transition-colors"
          >
            List a business
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <MapPin className="h-4 w-4 text-nv-red" />
            <span>Sydney, AU</span>
          </div>
          <button className="md:hidden p-2 rounded-lg hover:bg-foreground/5 text-foreground">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
