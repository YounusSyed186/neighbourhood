## Goal

In the magazine view (the new toggle on `/magazine/may-2026#contents`), replace ~80% of the typographic mini covers with full-bleed mock cover images styled like the May 2026 hero cover (`mag-cover-hero.jpg`), each carrying its own section title. Keep ~20% as the current typographic cards so we still demonstrate the fallback.

## What changes

### 1. Generate mock cover images

Use the agent-side `generate_image` tool to create one portrait (3:4) mock cover per selected section. Each cover follows the May 2026 cover language:

- Cream/paper background with subtle paper texture
- Thin red top rule + small "THE NEIGHBOURHOOD VOICE" wordmark
- A relevant illustrated/photographic visual for the section (e.g. toddlers at a library, Vivid lights, mother's-day high tea, plated lunch, baker at oven, market stalls, Little Bay coastline, sale signs, agency leaderboard, business storefront)
- Large display section title overlaid near the bottom
- Small "May 2026 · Issue 08 · p.X" line

Sections that GET a cover image (12 of 16, 75%):
toddler-activities, vivid-sydney-kids, mothers-events, mothers-day-dining, local-food-guide, man-behind-the-oven, local-markets-guide, little-bay-market, young-entrepreneur, recent-property-sales, top-sales-by-agent, free-business-advertise.

Sections that stay typographic (4 of 16, 25%):
weekly-lunch-special, tradies-cleaners, property-market-activity, top-sales-by-agency.

Files saved to `src/assets/mag/covers/<id>.jpg`.

### 2. Data update — `src/data/magazine-may-2026.ts`

Add a new optional field on `MagazineSection`:

```ts
cover?: string; // imported portrait cover image
```

Import the 12 new cover assets and assign `cover` on the matching sections. Leave `image` (the existing 16:9 thumbnail used by the Cards view) untouched.

### 3. `src/components/magazine/MagazineCovers.tsx`

For each section:

- If `s.cover` exists → render a full-bleed `<img>` filling the 3/4 card, with a subtle bottom gradient and a small bottom-right `p.X` chip overlay. No extra title overlay (the title is baked into the image).
- Else → render the existing typographic layout (masthead + title + footer) unchanged.

Hover + click behaviour stays the same (lift, red accent line, no-op button).

### 4. No changes

- Cards view (existing thumbnails) is untouched.
- `ContentsGrid.tsx` toggle stays as-is.
- No routing changes.

## Out of scope

- Real article pages.
- Editing the main hero cover.
