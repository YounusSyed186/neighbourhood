## Tiered Sponsor / Advertisement Placements

Add three placement tiers across the site, all driven by a single small data file so sponsors can be swapped without touching components.

### 1. Sponsor data source

Create `src/data/sponsors.ts` exporting:

- `Sponsor` type: `{ id, name, blurb?, logoUrl?, imageUrl?, url?, ctaLabel? }`
- `HOMEPAGE_SPONSORS: Sponsor[]` — the names that scroll in the strip
- `CATEGORY_SPONSORS: Partial<Record<CategorySlug, Sponsor>>` — one hero sponsor per service page (10 entries, all optional)
- `BUCKET_SPONSORS: Partial<Record<TradeBucketKey, Sponsor>>` — one in-page ad per tradie sub-page (Plumbing, Electric, Painting, Building, Garden, Cleaning, Other)

Seed with placeholder local-business names + Unsplash images so every slot renders something believable. A single helper `getSponsor(slug)` / `getBucketSponsor(key)` keeps consumers tidy.

### 2. Homepage sponsor strip (Tier 1)

New component `src/components/nv/SponsorStrip.tsx`:

- Thin full-width strip, dark background to bridge the dark Magazine hero into the light Sections area (uses `bg-nv-ink` top border + `bg-nv-paper` body, or a single `bg-secondary` band — final pick during build).
- Left label: small uppercase "Proudly sponsored by".
- Right side: horizontally scrolling/marquee row of sponsor logos + names (CSS-only marquee with `animation: marquee Xs linear infinite` defined inline or in `index.css`). Pauses on hover. Each item links to the sponsor URL in a new tab.
- Mobile: same marquee, smaller logos, single line.

Mounted in `src/pages/Index.tsx` directly after `<Magazine />` and before `<Sections />`.

### 3. Category hero sponsor slot (Tier 2)

Update `src/components/category/CategoryMasthead.tsx`:

- Convert the inner container to a 12-col grid: copy on `lg:col-span-8`, sponsor card on `lg:col-span-4`.
- New right-side `<HeroSponsorCard sponsor={...} />` (small component co-located in masthead file or `src/components/category/HeroSponsorCard.tsx`):
  - Compact card, `bg-card` with `border-border`, rounded.
  - Tiny "Sponsor" eyebrow label.
  - Sponsor logo + name + one-line blurb + CTA link ("Visit", opens in new tab).
  - If no sponsor for this category: render nothing and let copy span all 12 cols (graceful fallback).
- Pass the sponsor in from `CategoryPage` via `getSponsor(category.slug)`.
- On mobile, sponsor stacks below the copy.

### 4. Tradie sub-page service ad (Tier 3)

Add a new `src/components/category/BucketSponsorAd.tsx`:

- Larger banner-style ad tailored to that trade — e.g. on `/c/tradies/electric`, "Sparky Joe's — book a same-day electrician".
- Layout: image on the left, copy + CTA on the right (mirrors `InlineAdvertiseBanner` styling but uses `bg-card`/border so it reads as a paid placement, with a small "Sponsored" tag).

Wired into `src/pages/CategoryPage.tsx` inside the `activeBucket` branch, rendered between the bucket title block and the filters/grid (only when `getBucketSponsor(activeBucket.key)` returns something). Existing `InlineAdvertiseBanner` (the generic "advertise with us" CTA) stays where it is below the listings.

### Files

**New**
- `src/data/sponsors.ts`
- `src/components/nv/SponsorStrip.tsx`
- `src/components/category/HeroSponsorCard.tsx`
- `src/components/category/BucketSponsorAd.tsx`

**Edited**
- `src/pages/Index.tsx` — mount `<SponsorStrip />` after `<Magazine />`
- `src/components/category/CategoryMasthead.tsx` — 12-col grid + optional sponsor card, accept `sponsor` prop
- `src/pages/CategoryPage.tsx` — pass category sponsor to masthead, render `<BucketSponsorAd />` on tradie sub-pages
- `src/index.css` — `@keyframes marquee` + `.animate-marquee` utility (paused on `:hover`)

### Out of scope

- No CMS / admin UI for editing sponsors — values live in `sponsors.ts` and are edited there.
- No analytics / click tracking.
- No paid-tier logic; every slot is just a static placement.
