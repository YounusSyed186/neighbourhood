Proceeding with the previously outlined plan:

1. Add dynamic route `/c/:slug` in `src/App.tsx` → new `CategoryPage`.
2. Create per-category data files in `src/data/` populated from the spreadsheet, with a shared `ListingItem` schema where each entity can belong to multiple categories.
3. Replace "Magazines" tile with "Classes" in `src/components/nv/Sections.tsx`; rename Homes→Property and Parties→Charities; wire all 10 tiles to `/c/:slug`.
4. Build components: `CategoryMasthead`, `CategoryFilters` (suburb + Kids tag), `ListingCard` (renders fields conditionally per category, hyperlinks where available).
5. Events page merges adult + toddler events with a "Kids" tag filter.
6. Deals page aggregates any entity carrying an offer field.

Out of scope items will be skipped per your note.