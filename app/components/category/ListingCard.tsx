import { useState } from "react";
import {
  MapPin, Phone, Globe, Mail, Instagram, Star, Tag, Calendar, Bed, Bath, Download, BadgeCheck, Pencil,
} from "lucide-react";
import type { ListingItem } from "@/data/listingTypes";
import type { CategorySlug } from "@/data/categories";
import { Badge } from "@/components/ui/badge";

import { ListingLogo } from "./ListingLogo";
import { LatestReviewPopover } from "./LatestReviewPopover";
import { UpdatePriceModal } from "./UpdatePriceModal";
import { SubmitQuoteModal } from "./SubmitQuoteModal";

interface Props {
  item: ListingItem;
  context: CategorySlug;
}

const ContactLink = ({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Globe;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-1.5 text-sm text-foreground hover:text-nv-red transition-colors"
  >
    <Icon className="h-3.5 w-3.5" />
    <span className="hidden sm:inline">{label}</span>
  </a>
);

export const ListingCard = ({ item, context }: Props) => {
  const [updateOpen, setUpdateOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const isDealContext = context === "deals";
  const isPropertyContext = context === "property";
  const isEventContext = context === "events" || context === "markets";
  const isTradieContext = context === "tradies";
  const isEatsContext = context === "eats";
  const isKids = item.tags?.includes("Kids");
  

  const showPricingZone =
    isTradieContext ||
    !!item.priceTransparency ||
    !!item.priceRange ||
    (isEatsContext && !!item.priceRange);

  return (
    <>
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-nv-red/40 hover:shadow-tile">
      {/* Media zone */}
      {item.imageUrl ? (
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
      ) : (
        <div className="relative flex h-20 w-full items-end bg-gradient-to-br from-nv-red/10 via-nv-red/5 to-transparent px-6 pb-3">
          {item.logoUrl ? (
            <div className="absolute -bottom-6 left-4">
              <ListingLogo
                name={item.name}
                logoUrl={item.logoUrl}
                size="md"
                className="ring-2 ring-card shadow-md"
              />
            </div>
          ) : (
            <div className="absolute -bottom-6 left-4">
              <ListingLogo name={item.name} size="md" className="ring-2 ring-card shadow-md" />
            </div>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 pt-7">
        {/* Meta row: categories + rating chip */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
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
          {item.rating && (
            <div className="flex shrink-0 items-center gap-1 rounded-full bg-nv-ink/5 px-2.5 py-1 text-xs font-semibold">
              <Star className="h-3 w-3 fill-nv-red text-nv-red" />
              {item.rating.toFixed(1)}
            </div>
          )}
        </div>

        {/* Full-width headline */}
        <h3 className="mt-2 font-display text-2xl tracking-tight leading-tight">
          {item.name}
        </h3>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {item.suburb}
        </p>

        {/* Description (fixed slot) */}
        <p className="mt-3 min-h-[2.5rem] text-sm text-muted-foreground text-pretty line-clamp-2">
          {item.description ?? ""}
        </p>

        {/* Pricing zone */}
        {showPricingZone && (
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-lg border border-dashed border-border bg-secondary/40 px-3 py-2 text-xs">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
              Pricing
            </span>
            {item.priceTransparency ? (
              <span className="inline-flex items-center gap-1 font-semibold text-nv-red">
                <BadgeCheck className="h-3 w-3" />
                {item.priceTransparency}
              </span>
            ) : null}
            {item.priceRange && (
              <span className="font-semibold">{item.priceRange}</span>
            )}
            {!item.priceTransparency && !item.priceRange && (
              isTradieContext ? (
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-nv-red/50 px-2 py-0.5 text-[11px] font-semibold text-nv-red hover:bg-nv-red hover:text-nv-paper transition-colors"
                >
                  <Pencil className="h-3 w-3" /> Submit quote
                </button>
              ) : (
                <span className="text-muted-foreground">On request</span>
              )
            )}
          </div>
        )}

        {/* Property highlight */}
        {isPropertyContext && (
          <div
            className={`mt-4 rounded-lg border px-3 py-2.5 text-sm ${
              item.propertyStatus === "Sold"
                ? "border-muted bg-muted/40"
                : item.propertyStatus === "For sale"
                ? "border-nv-red/30 bg-nv-red/5"
                : item.propertyStatus === "For rent"
                ? "border-emerald-500/30 bg-emerald-500/5"
                : "border-border bg-secondary/60"
            }`}
          >
            <div className="flex flex-wrap items-center gap-2">
              {item.propertyStatus && (
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                    item.propertyStatus === "Sold"
                      ? "bg-foreground text-background"
                      : item.propertyStatus === "For sale"
                      ? "bg-nv-red text-nv-paper"
                      : item.propertyStatus === "For rent"
                      ? "bg-emerald-600 text-white"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {item.propertyStatus}
                </span>
              )}
              {item.price ? (
                <span className="font-semibold">{item.price}</span>
              ) : isPropertyContext ? (
                <button
                  type="button"
                  onClick={() => setUpdateOpen(true)}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-nv-red/50 px-2 py-0.5 text-[11px] font-semibold text-nv-red hover:bg-nv-red hover:text-nv-paper transition-colors"
                >
                  <Pencil className="h-3 w-3" /> Add price
                </button>
              ) : null}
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
                <span className="text-muted-foreground">· {item.propertyType}</span>
              )}
            </div>
            {(item.agent || item.agency || item.listedDate) && (
              <p className="mt-1.5 text-xs text-muted-foreground">
                {item.agent}
                {item.agent && item.agency ? " · " : ""}
                {item.agency}
                {item.listedDate && (item.agent || item.agency) ? " · " : ""}
                {item.listedDate && (
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Listed {new Date(item.listedDate).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                )}
              </p>
            )}
          </div>
        )}

        {/* Event highlight */}
        {isEventContext && (item.date || item.venue || item.eventCategory) && (
          <div className="mt-4 rounded-lg bg-secondary/60 px-3 py-2 text-sm">
            {item.eventCategory && (
              <span className="mb-1.5 inline-flex rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-nv-red">
                {item.eventCategory}
              </span>
            )}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              {item.date && (
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Calendar className="h-3.5 w-3.5 text-nv-red" />
                  {item.date}
                </span>
              )}
              {item.time && <span className="text-muted-foreground">{item.time}</span>}
              {item.venue && <span className="text-muted-foreground">· {item.venue}</span>}
            </div>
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

        {/* Voucher */}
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

        {/* Misc category meta */}
        {(item.cuisine || item.trade || item.classType || item.ageRange) && (
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-muted-foreground">
            {item.cuisine && <span>{item.cuisine}</span>}
            {item.trade && <span>{item.trade}</span>}
            {item.classType && <span>{item.classType}</span>}
            {item.ageRange && <span>· Ages {item.ageRange}</span>}
          </div>
        )}

        {/* Footer pinned to bottom */}
        <div className="mt-auto pt-5">
          {/* Contact row */}
          <div className="flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-4">
            {item.website && (
              <ContactLink href={item.website} icon={Globe} label="Website" />
            )}
            {item.phone && (
              <a
                href={`tel:${item.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red"
              >
                <Phone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Call</span>
              </a>
            )}
            {item.email && (
              <a
                href={`mailto:${item.email}`}
                className="inline-flex items-center gap-1.5 text-sm hover:text-nv-red"
              >
                <Mail className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Email</span>
              </a>
            )}
            {item.instagram && (
              <ContactLink
                href={`https://instagram.com/${item.instagram.replace("@", "")}`}
                icon={Instagram}
                label={item.instagram}
              />
            )}
            {item.address && !item.website && !item.phone && (
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" /> {item.address}
              </span>
            )}
          </div>

          {/* Reviews row */}
          {(item.rating || item.googleReviewCount != null) && (
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3 text-xs text-muted-foreground">
              {item.rating && (
                <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                  <Star className="h-3 w-3 fill-nv-red text-nv-red" />
                  {item.rating.toFixed(1)}
                </span>
              )}
              {item.googleReviewCount != null && (
                <span>{item.googleReviewCount} Google reviews</span>
              )}
              <LatestReviewPopover listingId={item.id} review={item.latestReview} variant="card" />
            </div>
          )}
        </div>
      </div>
    </article>
    {isPropertyContext && (
      <UpdatePriceModal listing={item} open={updateOpen} onOpenChange={setUpdateOpen} />
    )}
    {isTradieContext && (
      <SubmitQuoteModal listing={item} open={quoteOpen} onOpenChange={setQuoteOpen} />
    )}
    </>
  );
};
