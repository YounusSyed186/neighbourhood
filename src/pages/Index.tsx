import { Header } from "@/components/nv/Header";
import { Hero } from "@/components/nv/Hero";
import { Sections } from "@/components/nv/Sections";
import { Magazine } from "@/components/nv/Magazine";
import { Featured } from "@/components/nv/Featured";
import { Footer } from "@/components/nv/Footer";
import { useEffect } from "react";

const Index = () => {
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

  return (
    <main className="font-body bg-background text-foreground antialiased">
      <Header />
      <Hero />
      <Sections />
      <Magazine />
      <Featured />
      <Footer />
    </main>
  );
};

export default Index;
