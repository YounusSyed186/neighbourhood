import { useState } from "react";

const initialsFor = (name: string) =>
  name
    .replace(/[^A-Za-z0-9 &]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0]?.toUpperCase() ?? "")
    .join("") || "•";

// Stable color from name → small palette of brand-friendly tints
const PALETTE = [
  "bg-nv-red/10 text-nv-red",
  "bg-nv-ink/5 text-nv-ink",
  "bg-secondary text-foreground",
  "bg-nv-red/15 text-nv-red",
];
const tintFor = (name: string) => {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
};

interface Props {
  name: string;
  logoUrl?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: "h-9 w-9 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
};

export const ListingLogo = ({ name, logoUrl, size = "md", className = "" }: Props) => {
  const [errored, setErrored] = useState(false);
  const base = `shrink-0 rounded-xl overflow-hidden ring-1 ring-border ${SIZES[size]} ${className}`;

  if (logoUrl && !errored) {
    return (
      <img
        src={logoUrl}
        alt={`${name} logo`}
        loading="lazy"
        onError={() => setErrored(true)}
        className={`${base} object-cover bg-muted`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${base} ${tintFor(name)} flex items-center justify-center font-display font-bold tracking-tight`}
    >
      {initialsFor(name)}
    </div>
  );
};
