import { Instagram, Facebook, Mail } from "lucide-react";

const cols = [
  { title: "Services", links: ["NV Tradies", "NV Homes", "NV Eats", "NV Parties", "NV Wellness", "NV Local Markets"] },
  { title: "Discovery", links: ["NV Deals", "NV Events", "NV Directory", "NV Magazine"] },
  { title: "For business", links: ["List your business", "Advertise", "Sponsored placements", "Partner with us"] },
  { title: "About", links: ["Our story", "Contact", "Privacy", "Terms"] },
];

export const Footer = () => {
  return (
    <footer className="relative bg-nv-ink text-nv-paper pt-20 pb-10 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-nv-paper/10">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-nv-red-bright text-nv-paper font-display text-lg">N</span>
              <span className="font-display text-2xl tracking-tight"><span className="text-nv-red-bright">Neighbourhood</span> Voice</span>
            </div>
            <p className="mt-5 text-paper/70 max-w-sm text-pretty">
              The local hub for Sydney — built by neighbours, for neighbours.
              Stories, services and the small businesses we love.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex items-center gap-2 max-w-sm">
              <div className="flex-1 flex items-center gap-2 rounded-full bg-paper/10 border border-paper/20 px-4 py-2.5">
                <Mail className="h-4 w-4 text-paper/60" />
                <input
                  type="email"
                  placeholder="Get the monthly edition"
                  className="flex-1 bg-transparent text-sm text-paper placeholder:text-paper/50 focus:outline-none"
                />
              </div>
              <button className="rounded-full bg-nv-red-bright text-nv-paper px-5 py-2.5 text-sm font-bold uppercase tracking-wider hover:bg-nv-red transition-colors">
                Join
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright mb-4">{c.title}</p>
                <ul className="space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-sm text-paper/70 hover:text-paper transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-paper/50">
          <p>© 2026 Neighbourhood Voice · Made in Sydney</p>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Instagram" className="hover:text-paper transition-colors"><Instagram className="h-5 w-5" /></a>
            <a href="#" aria-label="Facebook" className="hover:text-paper transition-colors"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>

      {/* big wordmark */}
      <div className="pointer-events-none select-none mt-12 overflow-hidden">
        <p className="font-display font-medium text-[18vw] leading-[0.85] text-paper/[0.04] whitespace-nowrap text-center">
          neighbourhood.
        </p>
      </div>
    </footer>
  );
};
