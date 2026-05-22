-- Optional navbar-specific image per directory category.
-- When nav_image is null, the UI falls back to categories.hero_image.

alter table public.categories
  add column if not exists nav_image text;
