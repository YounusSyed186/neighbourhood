## Goal

Create a new route `/magazine/may-2026` that renders the May edition as a digital magazine. The page opens with a hero + a grid of "contents" cards (one per article in the printed Table of Contents). Clicking a card smooth-scrolls to that article's section further down the same page. Wire the existing "Read this edition" CTA and past-edition cover thumbnails on the landing page to navigate here.

## Pages & Routing

- New route in `src/App.tsx`: `/magazine/:slug` → `MagazinePage` component (above the catch-all).
- New file: `src/pages/MagazinePage.tsx`.
- New folder: `src/components/magazine/` containing the page building blocks.
- For now only one slug is wired up: `may-2026`. Other past months render a "Coming soon" state so links don't break.

## Page Structure (MagazinePage)

1. **Header** — reuse existing `<Header />` (dark) for visual consistency. Add a "Back to home" link.
2. **Magazine masthead** — edition badge ("Edition #08 · May 2026"), title "The Neighbourhood Voice — Little Bay", suburb chips (Malabar · Maroubra · Little Bay), download PDF + share buttons.
3. **Contents grid** — section heading "Inside this edition". Responsive grid (1 col mobile, 2 col sm, 3 col lg) of cards. Each card shows:
   - Category tag (Events / Food / Community / Property / Business)
   - Article title
   - One-line description
   - Page reference (e.g. "p. 3")
   - Small arrow icon
   - On click: smooth-scroll to the corresponding `<section id="...">` further down (using `element.scrollIntoView({ behavior: 'smooth', block: 'start' })` with header offset).
4. **Article sections** — one `<section id="...">` per contents item, rendered in print order. Each section has:
   - Category eyebrow
   - Title (h2, font-display)
   - Body content rendered from structured data (paragraphs, tables, image placeholders)
   - "Back to contents" link that scrolls to the top contents grid.
5. **Footer** — reuse existing `<Footer />`.

## Contents Data

Define the 16 entries from the printed TOC (page 2) as an array in `src/data/magazine-may-2026.ts`:

```ts
export type MagazineSection = {
  id: string;            // anchor slug, e.g. "toddler-activities"
  number: number;        // 1..16
  category: 'Events' | 'Food' | 'Community' | 'Property' | 'Business';
  title: string;
  blurb: string;         // short description for the card
  page: number;          // page in the printed PDF
  body: SectionBlock[];  // rendered content (paragraph | table | image | list)
};
```

Sections (matching the PDF TOC):
1. Toddler Activities Guide – May (Events, p.3)
2. Vivid Sydney 2026 – Kids Picks (Events, p.6)
3. May Mother's Events Guide (Events, p.7)
4. Mother's Day Dining Offers (Food, p.8)
5. Your Weekly Lunch Special (Food, p.8)
6. Local Food Guide – Little Bay (Food, p.10)
7. The Man Behind the Oven (Community, p.11)
8. Local Markets Guide (Community, p.14)
9. Little Bay Market Spotlight (Community, p.15)
10. Young Entrepreneur: Bin Cleaning Business (Community, p.16)
11. Local Recommendations: Tradies / Cleaners (Community, p.19)
12. Recent Property Sales (Property, p.20)
13. Top Sales by Agent (Property, p.22)
14. Property Market Activity (Property, p.23)
15. Top Sales by Agency (Property, p.24)
16. Free Business Advertise (Business, p.25)

For this iteration, populate each section's `body` with a short summary paragraph + a "Read full article in print PDF" link. Filling in long-form content from the PDF (tables, etc.) can happen in a follow-up — confirm if you want that all wired in this pass.

## Wiring on the Landing Page

Edit `src/components/nv/Magazine.tsx`:
- "Read this edition" button → `<Link to="/magazine/may-2026">`.
- Cover image → wrap in same `<Link>`.
- Past edition thumbnails (April, March, Feb) → `<Link to="/magazine/{month}-2026">` (those slugs render the "Coming soon" page).
- "View all magazines" CTA stays as-is (no archive page yet).

Replace `<a>` with `react-router-dom`'s `Link`. Import added at top of file.

## Smooth-Scroll Behaviour

- Each contents card is a `<button>` calling a `scrollToSection(id)` helper.
- Helper uses `document.getElementById(id)` and accounts for the fixed header height (~80px) by computing `getBoundingClientRect().top + window.scrollY - 80` then `window.scrollTo({ top, behavior: 'smooth' })`.
- Update URL hash via `history.replaceState(null, '', '#' + id)` so the section is shareable.
- On mount, if `location.hash` is present, scroll to that section after a short tick.

## Styling

Follows the existing brand tokens (`nv-ink`, `nv-paper`, `nv-red`, `nv-red-bright`, `font-display`, `font-script`).
- Page background: `bg-nv-paper text-nv-ink`.
- Contents grid cards: white card on paper bg, hairline border, hover lifts and shows `nv-red-bright` accent bar on the left.
- Article section dividers: thin red rule + category eyebrow in `nv-red`.

## Files Touched

- create `src/pages/MagazinePage.tsx`
- create `src/components/magazine/MagazineMasthead.tsx`
- create `src/components/magazine/ContentsGrid.tsx`
- create `src/components/magazine/ArticleSection.tsx`
- create `src/data/magazine-may-2026.ts`
- edit `src/App.tsx` (add route)
- edit `src/components/nv/Magazine.tsx` (Link wiring)

## Open Question

Article bodies: do you want me to (a) populate every section with the full text/tables extracted from the PDF in this pass, or (b) start with title + short blurb + "view PDF" link per section, and fill content in follow-up edits as you review each one?
