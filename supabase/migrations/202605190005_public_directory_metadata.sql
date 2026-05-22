-- Preserve UI-facing directory details that do not have first-class columns yet.
-- This keeps the public category pages database-backed without losing fields
-- such as ratings, class ages, property facts, vouchers and sponsor copy.

alter table public.merchants
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

alter table public.events
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

alter table public.offers
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

alter table public.articles
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

alter table public.ads
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

create index if not exists merchants_metadata_json_idx
  on public.merchants using gin (metadata_json);

create index if not exists events_metadata_json_idx
  on public.events using gin (metadata_json);

create index if not exists offers_metadata_json_idx
  on public.offers using gin (metadata_json);

create index if not exists articles_metadata_json_idx
  on public.articles using gin (metadata_json);

create index if not exists ads_metadata_json_idx
  on public.ads using gin (metadata_json);
