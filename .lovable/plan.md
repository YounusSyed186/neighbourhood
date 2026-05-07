# Plan: Magazine view for the May 2026 contents

Add a second view to the magazine contents section so readers can switch between the existing **Cards** view and a new **Magazine** view that shows each section as a mini cover page.

## What the user will see

In `/magazine/may-2026#contents`, next to the "Inside this edition" heading, a small two-button toggle appears:

```text
[ Cards ]  [ Magazine ]
```

- **Cards** (default) — current grid of content cards with thumbnails, blurbs, "Read story".
- **Magazine** — a grid of vertical, portrait-oriented mini "cover pages", one per section. Each mini cover is intentionally understated (less flashy than the main May 2026 cover):
  - Portrait aspect ratio (3/4), cream/paper background, subtle border, soft shadow.
  - Top: small red "THE NEIGHBOURHOOD VOICE" wordmark + thin red rule.
  - Middle: large display title of the section (e.g. "Toddler Activities Guide", "Weekly Lunch Special").
  - Bottom: category label + page number (e.g. `EVENTS · p.3`) and the edition tag ("May 2026 · Issue 08").
  - No blurb, no thumbnail, no "Read story" button — just a clean cover.
  - Hover: slight lift + red accent line, same affordance as current cards.
  - Click: same behaviour as current cards (placeholder button — story pages aren't built yet).

Layout: 2 columns on mobile, 3 on small screens, 4–5 on large screens, so the cards read like a row of stacked magazines.

## Files to change

- `src/components/magazine/ContentsGrid.tsx`
  - Add local `useState<"cards" | "magazine">` for the view mode.
  - Add a small toggle (styled like the existing `ViewToggle` in `src/components/category/ViewToggle.tsx` for visual consistency) in the header row.
  - Keep the existing cards rendering for `cards` mode.
  - Add a new `MagazineCoversGrid` rendering for `magazine` mode (can live in the same file or a sibling `MagazineCovers.tsx` — will use a sibling file to keep `ContentsGrid` readable).

- `src/components/magazine/MagazineCovers.tsx` (new)
  - Renders the grid of mini cover-page cards from `sections` in `src/data/magazine-may-2026.ts`.
  - Pulls edition info (`mayEdition.month`, `year`, `editionNumber`) for the footer line on each cover.
  - Reuses the existing `categoryColor` mapping for the category label tint.

No data changes are needed — `sections` already has `title`, `category`, `page`, `number`. No new images required (mini covers are typographic).

## Out of scope

- No routing/story pages (click is still a no-op button, matching today's behaviour).
- No changes to the main magazine hero or past editions.
