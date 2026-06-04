-- Seed generated from neighbourhood-mainzip/app/data/listings.ts
-- Run after these migrations:
--   202606020001_clean_events_admin.sql
--   202606030001_business_management.sql
-- Requires at least one auth.users row; created_by uses the first public.users admin or first auth user.

-- 01: Suburbs. Run this before business and event seeds.

with seed_admin as (select id from public.users where role = 'admin' order by created_at limit 1), fallback_admin as (select coalesce((select id from seed_admin), (select id from auth.users order by created_at limit 1)) as id)
insert into public.suburbs (slug, name, state, is_active, created_by) values
  ('chifley', 'Chifley', 'NSW', true, (select id from fallback_admin)),
  ('little-bay', 'Little Bay', 'NSW', true, (select id from fallback_admin)),
  ('malabar', 'Malabar', 'NSW', true, (select id from fallback_admin)),
  ('maroubra', 'Maroubra', 'NSW', true, (select id from fallback_admin)),
  ('phillip-bay', 'Phillip Bay', 'NSW', true, (select id from fallback_admin))
on conflict (slug) do update set name = excluded.name, state = excluded.state, is_active = excluded.is_active;
