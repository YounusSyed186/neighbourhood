import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  listedWithin: string;
  onListedWithinChange: (v: string) => void;
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
    {children}
  </span>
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
  listedWithin,
  onListedWithinChange,
}: Props) => {
  const statuses: PropertyStatusFilter[] = ["all", "For sale", "Sold", "For rent", "Off-market"];
  const listedOptions: { value: string; label: string }[] = [
    { value: "any", label: "Any time" },
    { value: "7", label: "Last 7 days" },
    { value: "30", label: "Last 30 days" },
    { value: "90", label: "Last 3 months" },
    { value: "180", label: "Last 6 months" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      <div className="flex items-center gap-2">
        <Label>Status</Label>
        <Select value={status} onValueChange={(v) => onStatusChange(v as PropertyStatusFilter)}>
          <SelectTrigger className="h-9 w-[140px] rounded-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((s) => (
              <SelectItem key={s} value={s}>
                {s === "all" ? "All statuses" : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label>Beds</Label>
        <Select
          value={beds === null ? "any" : String(beds)}
          onValueChange={(v) => onBedsChange(v === "any" ? null : Number(v))}
        >
          <SelectTrigger className="h-9 w-[110px] rounded-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            {[1, 2, 3, 4, 5].map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}+ beds
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label>Baths</Label>
        <Select
          value={baths === null ? "any" : String(baths)}
          onValueChange={(v) => onBathsChange(v === "any" ? null : Number(v))}
        >
          <SelectTrigger className="h-9 w-[110px] rounded-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            {[1, 2, 3].map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}+ baths
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-2">
        <Label>Price</Label>
        <input
          type="number"
          inputMode="numeric"
          placeholder="Min $"
          value={priceMin}
          onChange={(e) => onPriceMinChange(e.target.value)}
          className="h-9 w-24 rounded-full border border-border bg-card px-3 text-xs focus:border-nv-red/60 focus:outline-none"
        />
        <input
          type="number"
          inputMode="numeric"
          placeholder="Max $"
          value={priceMax}
          onChange={(e) => onPriceMaxChange(e.target.value)}
          className="h-9 w-24 rounded-full border border-border bg-card px-3 text-xs focus:border-nv-red/60 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-2">
        <Label>Listed</Label>
        <Select value={listedWithin} onValueChange={onListedWithinChange}>
          <SelectTrigger className="h-9 w-[150px] rounded-full text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {listedOptions.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
