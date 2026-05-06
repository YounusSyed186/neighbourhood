import { cn } from "@/lib/utils";

export type PropertyStatusFilter = "all" | "For sale" | "Sold" | "For rent" | "Off-market";

interface Props {
  status: PropertyStatusFilter;
  onStatusChange: (s: PropertyStatusFilter) => void;
  beds: number | null;
  onBedsChange: (n: number | null) => void;
  baths: number | null;
  onBathsChange: (n: number | null) => void;
  priceMin: string;
  priceMax: string;
  onPriceMinChange: (v: string) => void;
  onPriceMaxChange: (v: string) => void;
}

const Chip = ({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
      active
        ? "border-nv-red bg-nv-red text-nv-paper"
        : "border-border bg-card text-foreground hover:border-nv-red/40"
    )}
  >
    {label}
  </button>
);

export const PropertyFilters = ({
  status,
  onStatusChange,
  beds,
  onBedsChange,
  baths,
  onBathsChange,
  priceMin,
  priceMax,
  onPriceMinChange,
  onPriceMaxChange,
}: Props) => {
  const statuses: PropertyStatusFilter[] = ["all", "For sale", "Sold", "For rent", "Off-market"];
  return (
    <div className="flex flex-wrap items-center gap-2 py-4">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mr-1">
        Status
      </span>
      {statuses.map((s) => (
        <Chip
          key={s}
          label={s === "all" ? "All" : s}
          active={status === s}
          onClick={() => onStatusChange(s)}
        />
      ))}
      <span className="mx-2 h-4 w-px bg-border" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mr-1">
        Beds
      </span>
      <Chip label="Any" active={beds === null} onClick={() => onBedsChange(null)} />
      {[1, 2, 3, 4, 5].map((n) => (
        <Chip key={n} label={`${n}+`} active={beds === n} onClick={() => onBedsChange(n)} />
      ))}
      <span className="mx-2 h-4 w-px bg-border" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mr-1">
        Baths
      </span>
      <Chip label="Any" active={baths === null} onClick={() => onBathsChange(null)} />
      {[1, 2, 3].map((n) => (
        <Chip key={n} label={`${n}+`} active={baths === n} onClick={() => onBathsChange(n)} />
      ))}
      <span className="mx-2 h-4 w-px bg-border" />
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mr-1">
        Price
      </span>
      <input
        type="number"
        inputMode="numeric"
        placeholder="Min $"
        value={priceMin}
        onChange={(e) => onPriceMinChange(e.target.value)}
        className="w-24 rounded-full border border-border bg-card px-3 py-1.5 text-xs focus:border-nv-red/60 focus:outline-none"
      />
      <input
        type="number"
        inputMode="numeric"
        placeholder="Max $"
        value={priceMax}
        onChange={(e) => onPriceMaxChange(e.target.value)}
        className="w-24 rounded-full border border-border bg-card px-3 py-1.5 text-xs focus:border-nv-red/60 focus:outline-none"
      />
    </div>
  );
};
