import { Calendar, Tag, Store, Tent, ArrowUpRight } from "lucide-react";

const items = [
  {
    kind: "Top Event",
    icon: Calendar,
    title: "Surry Hills Jazz Under the Stars",
    meta: "Sat 9 May · 6:30pm · Free entry",
    accent: "bg-jacaranda/10 text-jacaranda",
    big: true,
  },
  {
    kind: "Popular Deal",
    icon: Tag,
    title: "2-for-1 sourdough at Bourke Street Bakery",
    meta: "Ends Sunday · 18 left today",
    accent: "bg-terracotta/10 text-terracotta",
  },
  {
    kind: "New Business",
    icon: Store,
    title: "Honeysuckle — slow-coffee in Marrickville",
    meta: "Now open · Tues–Sun",
    accent: "bg-eucalyptus/10 text-eucalyptus",
  },
  {
    kind: "Market Highlight",
    icon: Tent,
    title: "Carriageworks Farmers Market — autumn produce",
    meta: "Every Saturday · 8am–1pm",
    accent: "bg-ochre/15 text-ochre",
  },
];

export const Featured = () => {
  return (
    <section id="featured" className="relative py-24 sm:py-32 bg-gradient-paper">
      <div className="container mx-auto">
        <div className="flex items-end justify-between gap-6 mb-14 flex-wrap">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">Featured this week</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-balance">
              The pulse of the <em>neighbourhood</em>.
            </h2>
          </div>
          <a href="#" className="text-sm font-medium hover:text-accent transition-colors inline-flex items-center gap-1">
            See everything <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[minmax(220px,auto)]">
          {items.map((it, i) => (
            <a
              key={it.title}
              href="#"
              className={`nv-tile group flex flex-col justify-between ${
                it.big ? "lg:col-span-2 lg:row-span-2 bg-ink text-paper border-ink" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${it.big ? "bg-ochre/20 text-ochre" : it.accent}`}>
                  <it.icon className="h-3.5 w-3.5" /> {it.kind}
                </span>
              </div>
              <div>
                <h3 className={`font-display ${it.big ? "text-4xl md:text-5xl mt-8" : "text-2xl mt-6"} font-medium tracking-tight text-balance leading-tight`}>
                  {it.title}
                </h3>
                <p className={`mt-3 text-sm ${it.big ? "text-paper/70" : "text-muted-foreground"}`}>
                  {it.meta}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
