import {
  MapPin, Phone, Globe, Mail, Instagram, Star, Tag, Calendar, Bed, Bath, Download, BadgeCheck,
} from "lucide-react";
import type { ListingItem } from "@/data/listings";
import type { CategorySlug } from "@/data/categories";
import { Badge } from "@/components/ui/badge";
import { ListingLogo } from "./ListingLogo";
import { LatestReviewPopover } from "./LatestReviewPopover";

interface Props {
  item: ListingItem;
  context: CategorySlug;
}

const Link = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-nv-red transition-colors"
  >
    {children}
  </a>
);

export const ListingCard = ({ item, context }: Props) => {
  const isDealContext = context === "deals";
  const isPropertyContext = context === "property";
  const isEventContext = context === "events" || context === "markets";
  const isKids = item.tags?.includes("Kids");

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile">
      {/* Optional cover image */}
      {item.imageUrl && (
        <div className="relative h-40 w-full overflow-hidden bg-muted">
          <img
            src={item.imageUrl}
            alt={`${item.name} cover`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {item.logoUrl && (
            <div className="absolute bottom-3 left-4">
              <ListingLogo
                name={item.name}
                logoUrl={item.logoUrl}
                size="md"
                className="ring-2 ring-card shadow-md"
              />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-col p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            {/* Inline logo (or initials fallback) only when no cover image */}
            {!item.imageUrl && (
              <ListingLogo
                name={item.name}
                logoUrl={item.logoUrl}
                size="md"
              />
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                {item.categories.map((c) => (
                  <span
                    key={c}
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                      c === context ? "text-nv-red" : "text-muted-foreground"
                    }`}
                  >
                    {c}
                  </span>
                ))}
                {isKids && (
                  <Badge className="bg-nv-red/10 text-nv-red border-transparent hover:bg-nv-red/15">
                    Kids
                  </Badge>
                )}
              </div>
              <h3 className="font-display text-2xl tracking-tight leading-tight">
                {item.name}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {item.suburb}
              </p>
            </div>
          </div>
          {item.rating && (
            <div className="flex shrink-0 flex-col items-end gap-1">
              <div className="flex items-center gap-1 rounded-full bg-nv-ink/5 px-2.5 py-1 text-xs font-semibold">
                <Star className="h-3 w-3 fill-nv-red text-nv-red" />
                {item.rating.toFixed(1)}
              </div>
              {item.googleReviewCount != null && (
                <span className="text-[10px] text-muted-foreground">
                  {item.googleReviewCount} Google reviews
                </span>
              )}
              <LatestReviewPopover listingId={item.id} variant="card" />
            </div>
          )}
        </div>

        {item.priceTransparency && (
          <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-nv-red/20 bg-nv-red/5 px-2.5 py-1 text-[11px] font-semibold text-nv-red">
            <BadgeCheck className="h-3 w-3" />
            {item.priceTransparency}
          </div>
        )}
        {/* sentinel */}

      {item.description && (
        <p className="mt-3 text-sm text-muted-foreground text-pretty">{item.description}</p>
      )}

      {/* Property highlight */}
      {isPropertyContext && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-secondary/60 px-3 py-2 text-sm">
          {item.propertyStatus && (
            <span className="font-semibold text-nv-red">{item.propertyStatus}</span>
          )}
          {item.price && <span className="font-semibold">{item.price}</span>}
          {item.bedrooms != null && (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Bed className="h-3.5 w-3.5" /> {item.bedrooms}
            </span>
          )}
          {item.bathrooms != null && (
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Bath className="h-3.5 w-3.5" /> {item.bathrooms}
            </span>
          )}
          {item.propertyType && (
            <span className="text-muted-foreground">{item.propertyType}</span>
          )}
        </div>
      )}

      {/* Event highlight */}
      {isEventContext && (item.date || item.venue) && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-secondary/60 px-3 py-2 text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Calendar className="h-3.5 w-3.5 text-nv-red" />
            {item.date}
          </span>
          {item.time && <span className="text-muted-foreground">{item.time}</span>}
          {item.venue && <span className="text-muted-foreground">· {item.venue}</span>}
        </div>
      )}

      {/* Deal pill */}
      {item.offer && (
        <div className={`mt-4 flex items-start gap-2 rounded-lg px-3 py-2.5 text-sm ${isDealContext ? "bg-nv-red text-nv-paper" : "bg-nv-red/10 text-nv-red"}`}>
          <Tag className="h-4 w-4 shrink-0 mt-0.5" />
          <div className="min-w-0">
            <p className="font-semibold leading-tight">{item.offer}</p>
            {item.offerExpires && (
              <p className={`text-xs mt-0.5 ${isDealContext ? "opacity-80" : "opacity-70"}`}>
                {item.offerExpires}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Downloadable voucher */}
      {item.voucherUrl && (
        <a
          href={item.voucherUrl}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg border border-nv-red bg-background px-3 py-2 text-sm font-semibold text-nv-red transition-colors hover:bg-nv-red hover:text-nv-paper"
        >
          <Download className="h-3.5 w-3.5" />
          {item.voucherLabel ?? "Download voucher"}
        </a>
      )}

      {/* Misc category-specific meta */}
      {(item.cuisine || item.trade || item.classType || item.ageRange) && (
        <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
          {item.cuisine && <span>{item.cuisine}</span>}
          {item.trade && <span>{item.trade}</span>}
          {item.classType && <span>{item.classType}</span>}
          {item.priceRange && <span>· {item.priceRange}</span>}
          {item.ageRange && <span>· Ages {item.ageRange}</span>}
        </div>
      )}

      {/* Contact row */}
      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">
        {item.website && (
          <Link href={item.website}>
            <Globe className="h-3.5 w-3.5" /> Website
          </Link>
        )}
        {item.phone && (
          <a
            href={`tel:${item.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red"
          >
            <Phone className="h-3.5 w-3.5" /> {item.phone}
          </a>
        )}
        {item.email && (
          <a
            href={`mailto:${item.email}`}
            className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red"
          >
            <Mail className="h-3.5 w-3.5" /> Email
          </a>
        )}
        {item.instagram && (
          <Link href={`https://instagram.com/${item.instagram.replace("@", "")}`}>
            <Instagram className="h-3.5 w-3.5" /> {item.instagram}
          </Link>
        )}
        {item.address && !item.website && (
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" /> {item.address}
          </span>
        )}
      </div>
      </div>
    </article>
  );
};
