-- Seed generated from neighbourhood-mainzip/app/data/listings.ts
-- Run after these migrations:
--   202606020001_clean_events_admin.sql
--   202606030001_business_management.sql
-- Requires at least one auth.users row; created_by uses the first public.users admin or first auth user.

-- 03: Events. Run after suburb seed.
-- Events use public.events.suburb_id and leave the legacy text suburb column null.

insert into public.event_categories (slug, name, description, icon, color, sort_order, is_active) values
  ('family', 'Family', 'Imported from legacy event category Family.', 'users', '#f97316', 1, true),
  ('food-and-drink', 'Food & Drink', 'Imported from legacy event category Food & Drink.', 'utensils', '#ef4444', 2, true),
  ('kids-and-family', 'Kids & Family', 'Imported from legacy event category Kids & Family.', 'baby', '#22c55e', 3, true),
  ('market', 'Market', 'Imported from legacy event category Market.', 'store', '#14b8a6', 4, true),
  ('music', 'Music', 'Imported from legacy event category Music.', 'music', '#0ea5e9', 5, true),
  ('trivia', 'Trivia', 'Imported from legacy event category Trivia.', 'brain', '#8b5cf6', 6, true)
on conflict (slug) do update set name = excluded.name, description = excluded.description, icon = excluded.icon, color = excluded.color, sort_order = excluded.sort_order, is_active = excluded.is_active;

insert into public.events (event_category_id, suburb_id, slug, name, description, suburb, venue_name, venue_address, start_at, end_at, entered_by, source, tags, website_url, image_url, status, published_at) values
  ((select id from public.event_categories where slug = 'family'), (select id from public.suburbs where slug = 'maroubra'), 'vivid-kids-night', 'Vivid Kids - Family Light Walk', 'Family-friendly Vivid installations along the foreshore.
Date: Sat 23 May 2026
Time: 5:30pm - 8:00pm', null, 'Maroubra Beach foreshore', null, '2026-05-23 17:30:00+10'::timestamptz, '2026-05-23 20:00:00+10'::timestamptz, 'NVAdmin', 'legacy-listings', array['Kids', 'events', 'Family']::text[], 'https://example.com/vivid-kids', null, 'published', now()),
  ((select id from public.event_categories where slug = 'kids-and-family'), (select id from public.suburbs where slug = 'little-bay'), 'toddler-music-morning', 'Toddler Music Morning', 'Sing-along and instrument play for under-5s.
Date: Every Wed
Time: 10:00am', null, 'Little Bay Community Hall', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['Kids', 'events', 'classes', 'Kids & Family', '0-5 yrs']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'food-and-drink'), (select id from public.suburbs where slug = 'malabar'), 'mothers-day-long-lunch', 'Mother''s Day Long Lunch', 'Three-course Mother''s Day lunch at The Bay Pizzeria.
Date: Sun 11 May 2026
Time: 12:00pm', null, 'The Bay Pizzeria', null, '2026-05-11 12:00:00+10'::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['events', 'eats', 'deals', 'Food & Drink', 'deal']::text[], 'https://example.com/mday', null, 'published', now()),
  ((select id from public.event_categories where slug = 'trivia'), (select id from public.suburbs where slug = 'little-bay'), 'headland-trivia-night', 'Headland Trivia Night', 'Weekly pub trivia with prizes and bar snacks.
Date: Every Thu
Time: 7:00pm', null, 'The Coast Hotel', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['events', 'Trivia']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'kids-and-family'), (select id from public.suburbs where slug = 'maroubra'), 'kids-storytime', 'Storytime at the Library', 'Free weekly storytime for under-5s.
Date: Every Fri
Time: 10:30am', null, 'Maroubra Library', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['Kids', 'events', 'Kids & Family']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'music'), (select id from public.suburbs where slug = 'malabar'), 'winter-jazz-festival', 'Winter Jazz Festival', 'Three nights of live jazz in the bandstand.
Date: Fri 12 - Sun 14 Jun 2026
Time: From 6pm', null, 'Malabar Bandstand', null, '2026-06-12 18:00:00+10'::timestamptz, '2026-06-14 23:00:00+10'::timestamptz, 'NVAdmin', 'legacy-listings', array['events', 'Music']::text[], 'https://example.com/winterjazz', null, 'published', now()),
  ((select id from public.event_categories where slug = 'kids-and-family'), (select id from public.suburbs where slug = 'chifley'), 'kids-easter-egg-hunt', 'Easter Egg Hunt', 'Annual egg hunt with face painting and a petting zoo.
Date: Sat 4 Apr 2026
Time: 9:30am', null, 'Chifley Reserve', null, '2026-04-04 09:30:00+10'::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['Kids', 'events', 'Kids & Family']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'market'), (select id from public.suburbs where slug = 'little-bay'), 'little-bay-makers-market', 'Little Bay Makers Market', 'Monthly artisan market - food trucks, ceramics, candles.
Date: First Sun of month
Time: 9am - 2pm', null, 'The Coast Centre lawn', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['markets', 'events', 'Market']::text[], 'https://example.com/lbmm', null, 'published', now()),
  ((select id from public.event_categories where slug = 'market'), (select id from public.suburbs where slug = 'maroubra'), 'maroubra-farmers-market', 'Maroubra Farmers Market', 'Weekly farmers market with fresh produce and bakery.
Date: Every Sat
Time: 8am - 1pm', null, 'Maroubra Public School', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['markets', 'Market']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'market'), (select id from public.suburbs where slug = 'chifley'), 'chifley-night-market', 'Chifley Night Market', 'Street food, live music and local makers.
Date: Last Fri of month
Time: 5pm - 9pm', null, 'Chifley Reserve', null, null::timestamptz, null::timestamptz, 'NVAdmin', 'legacy-listings', array['markets', 'events', 'Market']::text[], null, null, 'published', now()),
  ((select id from public.event_categories where slug = 'market'), (select id from public.suburbs where slug = 'malabar'), 'malabar-vintage-fair', 'Malabar Vintage Fair', 'Vintage clothing, vinyl and homewares.
Date: Sun 18 May 2026
Time: 10am - 3pm', null, 'Malabar Hall', null, '2026-05-18 10:00:00+10'::timestamptz, '2026-05-18 15:00:00+10'::timestamptz, 'NVAdmin', 'legacy-listings', array['markets', 'Market']::text[], null, null, 'published', now())
on conflict (slug) do update set event_category_id = excluded.event_category_id, suburb_id = excluded.suburb_id, name = excluded.name, description = excluded.description, suburb = excluded.suburb, venue_name = excluded.venue_name, venue_address = excluded.venue_address, start_at = excluded.start_at, end_at = excluded.end_at, entered_by = excluded.entered_by, source = excluded.source, tags = excluded.tags, website_url = excluded.website_url, image_url = excluded.image_url, status = excluded.status, published_at = excluded.published_at;

insert into public.event_groups (slug, name, description, cover_image_url, starts_at, ends_at, status, published_at) values
  ('family-fun-guide', 'Family Fun Guide', 'Kid-friendly events, storytime, music mornings and family days around the neighbourhood.', null, '2026-04-04 09:30:00+10'::timestamptz, '2026-05-23 20:00:00+10'::timestamptz, 'published', now()),
  ('local-markets-guide', 'Local Markets Guide', 'Farmers markets, makers markets, night markets and vintage finds across the local suburbs.', null, '2026-05-18 10:00:00+10'::timestamptz, null::timestamptz, 'published', now()),
  ('little-bay-whats-on', 'Little Bay What''s On', 'Recurring community events and local highlights for Little Bay.', null, null::timestamptz, null::timestamptz, 'published', now()),
  ('winter-weekend-highlights', 'Winter Weekend Highlights', 'Food, music and local weekend picks for the cooler months.', null, '2026-05-11 12:00:00+10'::timestamptz, '2026-06-14 23:00:00+10'::timestamptz, 'published', now())
on conflict (slug) do update set name = excluded.name, description = excluded.description, cover_image_url = excluded.cover_image_url, starts_at = excluded.starts_at, ends_at = excluded.ends_at, status = excluded.status, published_at = excluded.published_at;

insert into public.event_mappings (event_group_id, event_id, sort_order) values
  ((select id from public.event_groups where slug = 'family-fun-guide'), (select id from public.events where slug = 'kids-easter-egg-hunt'), 1),
  ((select id from public.event_groups where slug = 'family-fun-guide'), (select id from public.events where slug = 'toddler-music-morning'), 2),
  ((select id from public.event_groups where slug = 'family-fun-guide'), (select id from public.events where slug = 'kids-storytime'), 3),
  ((select id from public.event_groups where slug = 'family-fun-guide'), (select id from public.events where slug = 'vivid-kids-night'), 4),
  ((select id from public.event_groups where slug = 'local-markets-guide'), (select id from public.events where slug = 'little-bay-makers-market'), 1),
  ((select id from public.event_groups where slug = 'local-markets-guide'), (select id from public.events where slug = 'maroubra-farmers-market'), 2),
  ((select id from public.event_groups where slug = 'local-markets-guide'), (select id from public.events where slug = 'chifley-night-market'), 3),
  ((select id from public.event_groups where slug = 'local-markets-guide'), (select id from public.events where slug = 'malabar-vintage-fair'), 4),
  ((select id from public.event_groups where slug = 'little-bay-whats-on'), (select id from public.events where slug = 'toddler-music-morning'), 1),
  ((select id from public.event_groups where slug = 'little-bay-whats-on'), (select id from public.events where slug = 'headland-trivia-night'), 2),
  ((select id from public.event_groups where slug = 'little-bay-whats-on'), (select id from public.events where slug = 'little-bay-makers-market'), 3),
  ((select id from public.event_groups where slug = 'winter-weekend-highlights'), (select id from public.events where slug = 'mothers-day-long-lunch'), 1),
  ((select id from public.event_groups where slug = 'winter-weekend-highlights'), (select id from public.events where slug = 'winter-jazz-festival'), 2),
  ((select id from public.event_groups where slug = 'winter-weekend-highlights'), (select id from public.events where slug = 'malabar-vintage-fair'), 3)
on conflict (event_group_id, event_id) do update set sort_order = excluded.sort_order;
