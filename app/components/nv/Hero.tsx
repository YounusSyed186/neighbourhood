import { Search, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-sydney.jpg";
import { assetUrl } from "@/lib/assets";

export const Hero = () => {
  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={assetUrl(heroImg)}
          alt="Aerial view of a Sydney neighbourhood at golden hour"
          width={1920}
          height={1280}
          className="h-full w-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/40 to-transparent" />
        <div className="absolute inset-0 bg-ink/20" />
      </div>

      <div className="relative container mx-auto pb-20 pt-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-paper/30 bg-paper/10 backdrop-blur-md px-4 py-1.5 text-paper text-xs font-medium tracking-wide uppercase animate-fade-in">
            <Sparkles className="h-3.5 w-3.5 text-ochre" />
            Sydney's Local Community Hub
          </div>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium text-paper leading-[0.95] tracking-tight text-balance animate-fade-up">
            Everything <em className="text-ochre font-normal">local</em>,
            <br />
            in one place.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-paper/80 text-pretty animate-fade-up [animation-delay:120ms]">
            Tradies, eats, parties, property, markets, deals and the people who make
            our suburbs hum — all under one roof.
          </p>

          {/* Search */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 max-w-2xl flex items-center gap-2 rounded-2xl bg-paper p-2 shadow-lift animate-fade-up [animation-delay:240ms]"
          >
            <div className="flex items-center pl-3 text-muted-foreground">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="What are you looking for? Try 'electrician', 'pizza', 'farmers market'…"
              className="flex-1 bg-transparent px-2 py-3 text-ink placeholder:text-muted-foreground/80 focus:outline-none text-base"
            />
            <button
              type="submit"
              className="rounded-xl bg-ink hover:bg-accent text-paper px-6 py-3 text-sm font-semibold transition-colors"
            >
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2 animate-fade-up [animation-delay:360ms]">
            {["Plumbers near me", "Sunday brunch", "Kids parties", "Yoga studios", "Weekend markets"].map((t) => (
              <button
                key={t}
                className="rounded-full border border-paper/30 bg-paper/10 backdrop-blur-md text-paper/90 hover:bg-paper hover:text-ink transition-all text-sm px-4 py-1.5"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
