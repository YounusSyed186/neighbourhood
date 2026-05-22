-- Home directory cards need an admin-managed image per category.

alter table public.categories
  add column if not exists hero_image text;
