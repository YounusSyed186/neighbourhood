import { LayoutGrid, Table as TableIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type ViewMode = "grid" | "table";

interface Props {
  view: ViewMode;
  onChange: (v: ViewMode) => void;
}

export const ViewToggle = ({ view, onChange }: Props) => {
  const Btn = ({
    mode,
    icon: Icon,
    label,
  }: {
    mode: ViewMode;
    icon: typeof LayoutGrid;
    label: string;
  }) => {
    const active = view === mode;
    return (
      <button
        onClick={() => onChange(mode)}
        aria-pressed={active}
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider transition-colors",
          active
            ? "bg-nv-ink text-nv-paper"
            : "bg-card text-muted-foreground hover:text-foreground"
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        {label}
      </button>
    );
  };

  return (
    <div className="inline-flex rounded-full border border-border overflow-hidden">
      <Btn mode="grid" icon={LayoutGrid} label="Grid" />
      <Btn mode="table" icon={TableIcon} label="Table" />
    </div>
  );
};
