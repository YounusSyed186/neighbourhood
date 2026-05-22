import { cn } from "@/lib/utils";

interface Props {
  suburbs: string[];
  activeSuburb: string | null;
  onSuburbChange: (s: string | null) => void;
  showKidsToggle?: boolean;
  kidsOnly: boolean;
  onKidsToggle: (v: boolean) => void;
}

export const CategoryFilters = ({
  suburbs,
  activeSuburb,
  onSuburbChange,
  showKidsToggle,
  kidsOnly,
  onKidsToggle,
}: Props) => {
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
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-nv-red bg-nv-red text-nv-paper"
          : "border-border bg-card text-foreground hover:border-nv-red/40"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="flex flex-wrap items-center gap-2 py-6">
      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground mr-2">
        Filter
      </span>
      <Chip label="All suburbs" active={!activeSuburb} onClick={() => onSuburbChange(null)} />
      {suburbs.map((s) => (
        <Chip key={s} label={s} active={activeSuburb === s} onClick={() => onSuburbChange(s)} />
      ))}
      {showKidsToggle && (
        <>
          <span className="mx-2 h-4 w-px bg-border" />
          <Chip
            label="Kids only"
            active={kidsOnly}
            onClick={() => onKidsToggle(!kidsOnly)}
          />
        </>
      )}
    </div>
  );
};
