import { Download, ExternalLink, Star, Tag, BadgeCheck } from "lucide-react";
import type { ListingItem } from "@/data/listings";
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

interface Props {
  items: ListingItem[];
  context: CategorySlug;
}

const detailFor = (item: ListingItem, ctx: CategorySlug): string => {
  if (ctx === "property")
    return [
      item.propertyStatus,
      item.price,
      item.bedrooms != null ? `${item.bedrooms} bed` : null,
      item.bathrooms != null ? `${item.bathrooms} bath` : null,
    ]
      .filter(Boolean)
      .join(" · ");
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

export const ListingTable = ({ items, context }: Props) => {
  const isTradies = context === "tradies";
  return (
    <div className="rounded-2xl border border-border overflow-hidden bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Suburb</TableHead>
            <TableHead>Details</TableHead>
            {isTradies && <TableHead>Pricing</TableHead>}
            <TableHead>Offer</TableHead>
            <TableHead className="text-right">Rating</TableHead>
            <TableHead className="text-right">Link</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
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
              <TableCell className="text-sm">{detailFor(item, context)}</TableCell>
              {isTradies && (
                <TableCell>
                  {item.priceTransparency ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-nv-red/20 bg-nv-red/5 px-2 py-0.5 text-[11px] font-semibold text-nv-red">
                      <BadgeCheck className="h-3 w-3" />
                      {item.priceTransparency}
                    </span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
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
                    {isTradies && <LatestReviewPopover listingId={item.id} variant="table" />}
                  </div>
                ) : (
                  <span className="text-muted-foreground">—</span>
                )}
              </TableCell>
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
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
