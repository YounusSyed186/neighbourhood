import { Fragment, useState } from "react";
import { Download, ExternalLink, Star, Tag, BadgeCheck, Bed, Bath, Pencil } from "lucide-react";
import type { ListingItem } from "@/data/listingTypes";
import type { CategorySlug } from "@/data/categories";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ListingLogo } from "./ListingLogo";
import { LatestReviewPopover } from "./LatestReviewPopover";
import { InlineAdTableRow } from "./InlineAdCard";
import { UpdatePriceModal } from "./UpdatePriceModal";
import { SubmitQuoteModal } from "./SubmitQuoteModal";

interface Props {
  items: ListingItem[];
  context: CategorySlug;
  showAdRow?: boolean;
}

const detailFor = (item: ListingItem, ctx: CategorySlug): string => {
  if (ctx === "events" || ctx === "markets")
    return [item.date, item.time, item.venue].filter(Boolean).join(" · ");
  if (ctx === "tradies") return item.trade ?? "";
  if (ctx === "classes")
    return [item.classType, item.ageRange ? `Ages ${item.ageRange}` : null]
      .filter(Boolean)
      .join(" · ");
  if (ctx === "eats")
    return [item.cuisine, item.priceRange].filter(Boolean).join(" · ");
  if (ctx === "deals") return item.offer ?? "";
  return item.description ?? "";
};

const StatusPill = ({ status }: { status?: ListingItem["propertyStatus"] }) => {
  if (!status) return <span className="text-muted-foreground">—</span>;
  const cls =
    status === "Sold"
      ? "bg-foreground text-background"
      : status === "For sale"
      ? "bg-nv-red text-nv-paper"
      : status === "For rent"
      ? "bg-emerald-600 text-white"
      : "bg-muted text-foreground";
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${cls}`}>
      {status}
    </span>
  );
};

export const ListingTable = ({ items, context, showAdRow }: Props) => {
  const isTradies = context === "tradies";
  const isProperty = context === "property";
  const isEvents = context === "events" || context === "markets";
  const [updateListing, setUpdateListing] = useState<ListingItem | null>(null);
  const [quoteListing, setQuoteListing] = useState<ListingItem | null>(null);

  const adIndex = showAdRow ? Math.min(5, items.length) : -1;
  const totalCols = isProperty ? 9 : isEvents ? 7 : isTradies ? 7 : 6;

  return (
    <>
    <div className="rounded-2xl border border-border overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Suburb</TableHead>
            {isProperty ? (
              <>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Beds / Baths</TableHead>
                <TableHead>Agent / Agency</TableHead>
                <TableHead>Listed</TableHead>
              </>
            ) : isEvents ? (
              <>
                <TableHead>Category</TableHead>
                <TableHead>Day / Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Venue</TableHead>
              </>
            ) : (
              <>
                <TableHead>Details</TableHead>
                {isTradies && <TableHead>Pricing</TableHead>}
                <TableHead>Offer</TableHead>
                <TableHead className="text-right">Rating</TableHead>
              </>
            )}
            <TableHead className="text-right">Link</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item, idx) => (
            <Fragment key={item.id}>
              {idx === adIndex && <InlineAdTableRow colSpan={totalCols} />}
              <TableRow className={isProperty && item.propertyStatus === "Sold" ? "opacity-80" : ""}>
                <TableCell className="font-semibold">
                  <div className="flex items-start gap-3">
                    <ListingLogo name={item.name} logoUrl={item.logoUrl} size="sm" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {item.name}
                        {item.tags?.includes("Kids") && (
                          <Badge className="bg-nv-red/10 text-nv-red border-transparent hover:bg-nv-red/15">
                            Kids
                          </Badge>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-xs text-muted-foreground font-normal mt-0.5 line-clamp-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-muted-foreground">{item.suburb}</TableCell>

                {isProperty ? (
                  <>
                    <TableCell><StatusPill status={item.propertyStatus} /></TableCell>
                    <TableCell className="font-semibold">
                      {item.price ? (
                        item.price
                      ) : (
                        <button
                          type="button"
                          onClick={() => setUpdateListing(item)}
                          className="inline-flex items-center gap-1 rounded-full border border-dashed border-nv-red/50 px-2 py-0.5 text-[11px] font-semibold text-nv-red hover:bg-nv-red hover:text-nv-paper transition-colors"
                        >
                          <Pencil className="h-3 w-3" /> Update info
                        </button>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-3">
                        {item.bedrooms != null && (
                          <span className="inline-flex items-center gap-1"><Bed className="h-3.5 w-3.5" /> {item.bedrooms}</span>
                        )}
                        {item.bathrooms != null && (
                          <span className="inline-flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {item.bathrooms}</span>
                        )}
                        {item.bedrooms == null && item.bathrooms == null && "—"}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">
                      {item.agent || item.agency ? (
                        <div className="flex flex-col">
                          {item.agent && <span className="font-medium">{item.agent}</span>}
                          {item.agency && <span className="text-xs text-muted-foreground">{item.agency}</span>}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                      {item.listedDate
                        ? new Date(item.listedDate).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })
                        : "—"}
                    </TableCell>
                  </>
                ) : isEvents ? (
                  <>
                    <TableCell>
                      {item.eventCategory ? (
                        <span className="inline-flex rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[11px] font-semibold text-nv-red">
                          {item.eventCategory}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-sm font-medium">{item.date ?? "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.time ?? "—"}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.venue ?? "—"}</TableCell>
                  </>
                ) : (
                  <>
                    <TableCell className="text-sm">{detailFor(item, context)}</TableCell>
                    {isTradies && (
                      <TableCell>
                        {item.priceTransparency ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[11px] font-semibold text-nv-red">
                            <BadgeCheck className="h-3 w-3" />
                            {item.priceTransparency}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setQuoteListing(item)}
                            className="inline-flex items-center gap-1 rounded-full border border-dashed border-nv-red/50 px-2 py-0.5 text-[11px] font-semibold text-nv-red hover:bg-nv-red hover:text-nv-paper transition-colors"
                          >
                            <Pencil className="h-3 w-3" /> Submit quote
                          </button>
                        )}
                      </TableCell>
                    )}
                    <TableCell>
                      {item.offer ? (
                        <div className="flex flex-col gap-1">
                          <span className="inline-flex items-center gap-1 text-nv-red text-sm">
                            <Tag className="h-3 w-3" /> {item.offer}
                          </span>
                          {item.voucherUrl && (
                            <a
                              href={item.voucherUrl}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-nv-red hover:underline"
                            >
                              <Download className="h-3 w-3" />
                              {item.voucherLabel ?? "Download voucher"}
                            </a>
                          )}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {item.rating ? (
                        <div className="inline-flex flex-col items-end gap-0.5">
                          <span className="inline-flex items-center gap-1 text-sm font-semibold">
                            <Star className="h-3 w-3 fill-nv-red text-nv-red" />
                            {item.rating.toFixed(1)}
                          </span>
                          {item.googleReviewCount != null && (
                            <span className="text-[10px] text-muted-foreground">
                              {item.googleReviewCount} Google
                            </span>
                          )}
                          {isTradies && <LatestReviewPopover listingId={item.id} review={item.latestReview} variant="table" />}
                        </div>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </>
                )}

                <TableCell className="text-right">
                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-nv-red hover:underline"
                    >
                      Visit <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : item.phone ? (
                    <a
                      href={`tel:${item.phone.replace(/\s/g, "")}`}
                      className="text-sm text-nv-red hover:underline"
                    >
                      {item.phone}
                    </a>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
              </TableRow>
            </Fragment>
          ))}
          {showAdRow && items.length <= adIndex && <InlineAdTableRow colSpan={totalCols} />}
        </TableBody>
      </Table>
    </div>
    {isProperty && (
      <UpdatePriceModal
        listing={updateListing}
        open={!!updateListing}
        onOpenChange={(o) => !o && setUpdateListing(null)}
      />
    )}
    {isTradies && (
      <SubmitQuoteModal
        listing={quoteListing}
        open={!!quoteListing}
        onOpenChange={(o) => !o && setQuoteListing(null)}
      />
    )}
    </>
  );
};
