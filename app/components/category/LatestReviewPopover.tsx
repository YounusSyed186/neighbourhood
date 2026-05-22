import { Star, Quote } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { getLatestReview, type LatestReview } from "@/data/tradieReviews";

interface Props {
  listingId: string;
  review?: LatestReview;
  variant?: "card" | "table";
}

export const LatestReviewPopover = ({ listingId, review: providedReview, variant = "card" }: Props) => {
  const review = providedReview ?? getLatestReview(listingId);
  if (!review) return null;

  const triggerClass =
    variant === "card"
      ? "inline-flex items-center gap-1 text-[11px] font-semibold text-nv-red hover:underline"
      : "inline-flex items-center gap-1 text-[10px] font-semibold text-nv-red hover:underline";

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className={triggerClass} aria-label="Read latest Google review">
          <Quote className="h-3 w-3" />
          Latest review
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-semibold">{review.author}</p>
          <span className="inline-flex items-center gap-1 text-xs font-semibold">
            <Star className="h-3 w-3 fill-nv-red text-nv-red" />
            {review.rating.toFixed(1)}
          </span>
        </div>
        <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {review.date} · Google
        </p>
        <p className="mt-2 text-sm text-foreground/90 text-pretty">
          “{review.text}”
        </p>
      </PopoverContent>
    </Popover>
  );
};
