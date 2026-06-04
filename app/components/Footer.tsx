import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-nv-ink text-nv-paper">
      <div className="container mx-auto flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Image src="/logo.webp" alt="The Neighbourhood Voice" width={160} height={48} className="h-12 w-auto brightness-0 invert" style={{ width: "auto" }} />
          <p className="mt-4 max-w-md text-sm leading-6 text-nv-paper/65">
            Local events, guides and community moments across Sydney, managed with a clean editorial workflow.
          </p>
        </div>
        <p className="text-[11px] font-black uppercase tracking-[0.22em] text-nv-paper/45">
          Neighbourhood Voice Events
        </p>
      </div>
    </footer>
  );
}
