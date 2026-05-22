-- Home-page magazine carousel copy and links live alongside each edition.

alter table public.magazine_editions
  add column if not exists metadata_json jsonb not null default '{}'::jsonb;

create index if not exists magazine_editions_metadata_json_idx
  on public.magazine_editions using gin (metadata_json);
