## Redesign ListingCard for consistent layout

Restructure the card so every tile is the same height with clearly designated zones, regardless of which optional fields a listing has.

### New card anatomy (top → bottom)

```text
┌──────────────────────────────────────────┐
│  [cover image OR colored header strip]   │  ← fixed-height media zone
│                              [logo chip] │
├──────────────────────────────────────────┤
│  CATEGORY · CATEGORY              ★ 4.8  │  ← meta row (rating top-right)
│  Full-width headline, no truncation,     │  ← title spans full width
│  wraps as needed                          │
│  📍 Suburb                                │
│                                            │
│  Short description (clamped to 2 lines)  │  ← fixed slot, even if empty
├──────────────────────────────────────────┤
│  PRICING            TRANSPARENCY          │  ← dedicated pricing strip
│  $$ / Upfront pricing / Fixed quotes     │     (shown only for tradies/eats;
│                                            │      reserves space when absent)
├──────────────────────────────────────────┤
│  [Offer pill]   (if any)                  │  ← optional, fixed slot
│  [Voucher CTA]  (if any)                  │
├──────────────────────────────────────────┤
│  mt-auto pushes footer down               │
│  ─────────────────────────────────────    │
│  🌐 Website   📞 Call   ✉ Email   💬 IG   │  ← contact row
│  ─────────────────────────────────────    │
│  ★ 4.8  · 246 Google reviews  · "Latest"  │  ← reviews row (own zone)
└──────────────────────────────────────────┘
```

Key principles:
- `article` becomes `flex flex-col h-full`; the parent grid already gives equal columns, so `h-full` makes every card the same height in a row.
- Headline moves below the meta row and spans the full card width (no longer competes with the rating chip beside it).
- Rating chip moves up to the category meta row (top-right), out of the title row.
- Reviews get their own bottom zone, visually separated from the contact row by a divider — same treatment as Website/Call.
- Pricing zone is rendered only when `priceTransparency` (tradies) or `priceRange` (eats) exists; for tradies sub-pages it's always rendered (with em-dash if missing) so cards stay aligned.
- Description gets `line-clamp-2` and a `min-h` so cards with/without descriptions still align.
- Footer (`mt-auto`) ensures contact + reviews always sit at the bottom edge.

### Files to change

1. **`src/components/category/ListingCard.tsx`** — full restructure per layout above:
   - Add `h-full flex flex-col` to root.
   - Move rating chip into the categories row (top-right).
   - Make the title `<h3>` full-width on its own line.
   - Add a new `Pricing` zone block (between description and offer) that renders `priceTransparency` and/or `priceRange`/`price`. For tradie context, reserve space even when empty.
   - Wrap description in `min-h-[2.5rem] line-clamp-2`.
   - Group contact links into a compact row (Website / Call / Email / Instagram) with consistent icon-only-on-mobile, label-on-desktop styling.
   - Add a separate **reviews row** below the contact row containing: star rating + Google review count + `LatestReviewPopover`. Separated by a `border-t`.
   - Use `mt-auto` on the footer wrapper so reviews always anchor at the bottom.

2. **`src/components/category/LatestReviewPopover.tsx`** — small tweak so the trigger fits inline in the new bottom row (text-style link, not chip).

No data changes; uses existing `rating`, `googleReviewCount`, `priceTransparency`, `priceRange`/`price`, `latestReview` fields already in `ListingItem`.

### Out of scope
- ListingTable view (already updated previously).
- Other category components (TradeBuckets, sponsors, etc.).
