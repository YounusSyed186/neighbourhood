import { Header } from "@/components/nv/Header";
import { Sections } from "@/components/nv/Sections";
import { Magazine } from "@/components/nv/Magazine";
import { SponsorStrip } from "@/components/nv/SponsorStrip";
import { Magazine } from "@/components/nv/Magazine";
import { Ollie } from "@/components/nv/Ollie";
import { Featured } from "@/components/nv/Featured";
import { Advertise } from "@/components/nv/Advertise";
import { Contact } from "@/components/nv/Contact";
import { Blogs } from "@/components/nv/Blogs";
import { Subscribe } from "@/components/nv/Subscribe";
import { Footer } from "@/components/nv/Footer";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Neighbourhood Voice — Sydney's Local Community Hub";
    const meta = document.querySelector('meta[name="description"]');
    const content = "Tradies, eats, parties, property, markets, deals, events and more — everything local in Sydney, in one place.";
    if (meta) meta.setAttribute("content", content);
    else {
      const m = document.createElement("meta");
      m.name = "description";
      m.content = content;
      document.head.appendChild(m);
    }
  }, []);

  // Smooth-scroll to section when arriving with a hash (e.g. /#contact)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (!el) return false;
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
      return true;
    };
    // small delay so layout settles after route change
    const t = setTimeout(() => {
      if (!tryScroll()) setTimeout(tryScroll, 200);
    }, 80);
    return () => clearTimeout(t);
  }, [location.hash, location.key]);

  return (
    <main className="font-body bg-background text-foreground antialiased">
      <Header />
      <Magazine />
      <Sections />
      <Ollie />
      <Featured />
      <Advertise />
      <Contact />
      <Blogs />
      <Subscribe />
      <Footer />
    </main>
  );
};

export default Index;
