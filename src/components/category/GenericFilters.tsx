import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterDef {
  key: string;
  label: string;
  options: string[]; // raw values, "all" prepended automatically
  width?: string;
}

interface Props {
  filters: FilterDef[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
    {children}
  </span>
);

export const GenericFilters = ({ filters, values, onChange }: Props) => {
  if (filters.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
      {filters.map((f) => (
        <div key={f.key} className="flex items-center gap-2">
          <Label>{f.label}</Label>
          <Select
            value={values[f.key] ?? "all"}
            onValueChange={(v) => onChange(f.key, v)}
          >
            <SelectTrigger className={`h-9 ${f.width ?? "w-[160px]"} rounded-full text-xs`}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All {f.label.toLowerCase()}</SelectItem>
              {f.options.map((opt) => (
                <SelectItem key={opt} value={opt}>
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ))}
    </div>
  );
};

export type { FilterDef };
