-- Neighbourhood Voice local development seed data.
-- Supabase CLI runs this after migrations during `supabase db reset`.
-- All rows are dummy/demo data and use natural-key upserts where possible.

insert into public.categories (slug, name, group_name, blurb, tagline, sort_order)
values
  ('events', 'Events', 'Discovery', 'Family, kids and citywide highlights - all on one calendar.', 'What''s on', 10),
  ('markets', 'Markets', 'Discovery', 'Farmers, artisan and night markets across the area.', 'Weekend markets', 20),
  ('deals', 'Deals', 'Discovery', 'Coupons, vouchers and limited-quantity local offers.', 'Save local', 30),
  ('playgrounds', 'Playgrounds', 'Discovery', 'Parks, playgrounds and family spots worth the trip.', 'Run wild', 40),
  ('tradies', 'Tradies', 'Services', 'Sparkies, plumbers, painters, cleaners - vetted local pros.', 'Vetted local pros', 50),
  ('property', 'Property', 'Services', 'Sold, for sale, for rent - and quiet off-market listings.', 'Bricks and mortar', 60),
  ('eats', 'Eats', 'Services', 'Restaurants, cafes, pubs, bakeries and takeaway across the neighbourhood.', 'Where the locals eat', 70),
  ('classes', 'Classes', 'Services', 'Music, art, dance, sport and learning classes for all ages.', 'Learn something new', 80),
  ('wellness', 'Wellness', 'Services', 'Gyms, yoga, pilates, PTs and health practitioners nearby.', 'Body and mind', 90),
  ('charities', 'Charities', 'Services', 'Local causes, community groups and ways to give back.', 'Give back local', 100)
on conflict (slug) do update
set
  name = excluded.name,
  group_name = excluded.group_name,
  blurb = excluded.blurb,
  tagline = excluded.tagline,
  sort_order = excluded.sort_order,
  updated_at = now();

insert into public.semantic_tags (name, slug, type, category, description)
values
  ('Quiet', 'quiet', 'vibe', 'ambience', 'Lower-noise places suited to focused time or calmer visits.'),
  ('Family friendly', 'family-friendly', 'audience', 'families', 'Suitable for parents, children and multi-age groups.'),
  ('Wellness focused', 'wellness-focused', 'intent', 'health', 'Strong fit for health, movement, recovery or mental wellbeing.'),
  ('Eco conscious', 'eco-conscious', 'value', 'sustainability', 'Prioritises sustainable practices, products or community impact.'),
  ('Remote work friendly', 'remote-work-friendly', 'intent', 'work', 'Good for laptop sessions, meetings or focused remote work.'),
  ('Luxury', 'luxury', 'price_position', 'premium', 'Premium experience, service level or price positioning.'),
  ('Budget friendly', 'budget-friendly', 'price_position', 'value', 'Accessible pricing or strong local value.'),
  ('Dog friendly', 'dog-friendly', 'audience', 'pets', 'Welcomes dogs or is practical for dog owners.'),
  ('Kid friendly', 'kid-friendly', 'audience', 'families', 'Especially useful for younger children.'),
  ('Date night', 'date-night', 'intent', 'social', 'Suited to evening meals, drinks or special occasions.'),
  ('Rainy day', 'rainy-day', 'context', 'weather', 'Useful when outdoor plans are not ideal.'),
  ('Weekend', 'weekend', 'context', 'time', 'Best discovered or attended on weekends.'),
  ('Locally owned', 'locally-owned', 'value', 'community', 'Owned or operated by people in the local area.'),
  ('Open late', 'open-late', 'context', 'time', 'Useful for evening visits.'),
  ('Emergency help', 'emergency-help', 'intent', 'services', 'Useful for urgent household or local service needs.')
on conflict (slug) do update
set
  name = excluded.name,
  type = excluded.type,
  category = excluded.category,
  description = excluded.description,
  updated_at = now();

insert into public.suburbs (
  name,
  slug,
  state,
  postcode,
  hero_image,
  population,
  median_age,
  family_score,
  wellness_score,
  nightlife_score,
  safety_score,
  local_vibe,
  demographics_json,
  top_interests_json,
  facebook_groups_json,
  schools_json,
  hotspots_json
)
values
  (
    'Little Bay',
    'little-bay',
    'NSW',
    '2036',
    '/images/suburbs/little-bay.jpg',
    4900,
    38,
    86,
    76,
    42,
    82,
    'Coastal, family-oriented and quietly village-like.',
    '{"families": 62, "renters": 28, "owner_occupiers": 72}'::jsonb,
    '["markets", "cafes", "coastal walks", "family activities"]'::jsonb,
    '["Little Bay Locals", "Eastern Beaches Community Board"]'::jsonb,
    '["Little Bay Community School"]'::jsonb,
    '["Little Bay Beach", "Prince Henry Centre", "Coastal Walk"]'::jsonb
  ),
  (
    'Maroubra',
    'maroubra',
    'NSW',
    '2035',
    '/images/suburbs/maroubra.jpg',
    31000,
    36,
    82,
    78,
    64,
    76,
    'Beach energy, strong food culture and a broad local services base.',
    '{"families": 55, "renters": 41, "owner_occupiers": 59}'::jsonb,
    '["surf", "food", "fitness", "property", "kids sport"]'::jsonb,
    '["Maroubra Community", "Maroubra Mums", "Eastern Suburbs Recommendations"]'::jsonb,
    '["Maroubra Junction Public School", "St Mary St Joseph Catholic Primary"]'::jsonb,
    '["Maroubra Beach", "Heffron Park", "Maroubra Junction"]'::jsonb
  ),
  (
    'Malabar',
    'malabar',
    'NSW',
    '2036',
    '/images/suburbs/malabar.jpg',
    5200,
    40,
    84,
    70,
    38,
    80,
    'Neighbourly, coastal and practical, with strong family routines.',
    '{"families": 64, "renters": 24, "owner_occupiers": 76}'::jsonb,
    '["local services", "schools", "parks", "takeaway", "community groups"]'::jsonb,
    '["Malabar Locals", "Randwick City Community"]'::jsonb,
    '["Malabar Public School"]'::jsonb,
    '["Malabar Beach", "Pioneers Park", "Randwick Golf Course"]'::jsonb
  ),
  (
    'Botany',
    'botany',
    'NSW',
    '2019',
    '/images/suburbs/botany.jpg',
    12500,
    35,
    76,
    74,
    56,
    74,
    'Creative, convenient and full of small-business momentum.',
    '{"families": 49, "renters": 46, "owner_occupiers": 54}'::jsonb,
    '["cafes", "remote work", "breweries", "events", "markets"]'::jsonb,
    '["Botany Locals", "Bayside Business Network"]'::jsonb,
    '["Botany Public School"]'::jsonb,
    '["Botany Road", "Sir Joseph Banks Park", "The Cannery"]'::jsonb
  )
on conflict (slug) do update
set
  name = excluded.name,
  state = excluded.state,
  postcode = excluded.postcode,
  hero_image = excluded.hero_image,
  population = excluded.population,
  median_age = excluded.median_age,
  family_score = excluded.family_score,
  wellness_score = excluded.wellness_score,
  nightlife_score = excluded.nightlife_score,
  safety_score = excluded.safety_score,
  local_vibe = excluded.local_vibe,
  demographics_json = excluded.demographics_json,
  top_interests_json = excluded.top_interests_json,
  facebook_groups_json = excluded.facebook_groups_json,
  schools_json = excluded.schools_json,
  hotspots_json = excluded.hotspots_json,
  updated_at = now();

insert into public.merchants (
  name,
  slug,
  description,
  short_description,
  category_id,
  suburb_id,
  verified,
  featured,
  trust_score,
  logo_url,
  hero_image_url,
  gallery_json,
  website_url,
  instagram_url,
  phone,
  email,
  address,
  semantic_summary,
  approval_status,
  approved_at
)
select
  merchant.name,
  merchant.slug,
  merchant.description,
  merchant.short_description,
  categories.id,
  suburbs.id,
  merchant.verified,
  merchant.featured,
  merchant.trust_score,
  merchant.logo_url,
  merchant.hero_image_url,
  merchant.gallery_json::jsonb,
  merchant.website_url,
  merchant.instagram_url,
  merchant.phone,
  merchant.email,
  merchant.address,
  merchant.semantic_summary,
  merchant.approval_status::public.approval_status,
  merchant.approved_at::timestamptz
from (
  values
    ('South Coast Plumbing', 'south-coast-plumbing', 'Licensed local plumbers for urgent leaks, hot water and bathroom repairs.', 'Fast plumbing help for coastal homes.', 'tradies', 'maroubra', true, true, 92.5, '/logos/south-coast-plumbing.png', '/images/merchants/south-coast-plumbing.jpg', '["/images/merchants/plumbing-1.jpg", "/images/merchants/plumbing-2.jpg"]', 'https://example.com/south-coast-plumbing', '@southcoastplumbing', '02 9000 1111', 'hello@southcoastplumbing.example', 'Maroubra NSW 2035', 'Trusted emergency plumbing team for family homes and apartment blocks.', 'approved', '2026-05-01 10:00:00+10'),
    ('Little Bay Bakehouse', 'little-bay-bakehouse', 'Neighbourhood bakery with sourdough, pastries and strong morning coffee.', 'Sourdough, croissants and coffee by the beach.', 'eats', 'little-bay', true, true, 88.0, '/logos/little-bay-bakehouse.png', '/images/merchants/little-bay-bakehouse.jpg', '["/images/merchants/bakery-1.jpg", "/images/merchants/bakery-2.jpg"]', 'https://example.com/little-bay-bakehouse', '@littlebaybakehouse', '02 9000 2222', 'orders@littlebaybakehouse.example', '1 Coast Hospital Road, Little Bay NSW 2036', 'Warm local bakery suited to families, remote workers and weekend brunch.', 'approved', '2026-05-02 09:30:00+10'),
    ('Botany Movement Studio', 'botany-movement-studio', 'Pilates, mobility and small-group training for beginners and regulars.', 'Pilates and mobility in a calm studio.', 'wellness', 'botany', true, false, 84.0, '/logos/botany-movement-studio.png', '/images/merchants/botany-movement-studio.jpg', '["/images/merchants/wellness-1.jpg"]', 'https://example.com/botany-movement-studio', '@botanymovement', '02 9000 3333', 'studio@botanymovement.example', 'Botany Road, Botany NSW 2019', 'Wellness studio for low-pressure movement, strength and recovery.', 'approved', '2026-05-03 12:00:00+10'),
    ('Malabar Garden Crew', 'malabar-garden-crew', 'Garden clean-ups, hedge trimming and monthly maintenance for local homes.', 'Practical garden maintenance with transparent pricing.', 'tradies', 'malabar', false, false, 73.0, null, '/images/merchants/malabar-garden-crew.jpg', '[]', 'https://example.com/malabar-garden-crew', '@malabargardens', '02 9000 4444', 'crew@malabargarden.example', 'Malabar NSW 2036', 'Budget-friendly garden team for family homes and strata courtyards.', 'pending', null)
) as merchant (
  name,
  slug,
  description,
  short_description,
  category_slug,
  suburb_slug,
  verified,
  featured,
  trust_score,
  logo_url,
  hero_image_url,
  gallery_json,
  website_url,
  instagram_url,
  phone,
  email,
  address,
  semantic_summary,
  approval_status,
  approved_at
)
join public.categories on categories.slug = merchant.category_slug
join public.suburbs on suburbs.slug = merchant.suburb_slug
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  short_description = excluded.short_description,
  category_id = excluded.category_id,
  suburb_id = excluded.suburb_id,
  verified = excluded.verified,
  featured = excluded.featured,
  trust_score = excluded.trust_score,
  logo_url = excluded.logo_url,
  hero_image_url = excluded.hero_image_url,
  gallery_json = excluded.gallery_json,
  website_url = excluded.website_url,
  instagram_url = excluded.instagram_url,
  phone = excluded.phone,
  email = excluded.email,
  address = excluded.address,
  semantic_summary = excluded.semantic_summary,
  approval_status = excluded.approval_status,
  approved_at = excluded.approved_at,
  updated_at = now();

insert into public.merchant_tags (merchant_id, tag_id)
select merchants.id, semantic_tags.id
from (
  values
    ('south-coast-plumbing', 'emergency-help'),
    ('south-coast-plumbing', 'family-friendly'),
    ('little-bay-bakehouse', 'family-friendly'),
    ('little-bay-bakehouse', 'remote-work-friendly'),
    ('little-bay-bakehouse', 'locally-owned'),
    ('botany-movement-studio', 'wellness-focused'),
    ('botany-movement-studio', 'quiet'),
    ('malabar-garden-crew', 'budget-friendly')
) as link(merchant_slug, tag_slug)
join public.merchants on merchants.slug = link.merchant_slug
join public.semantic_tags on semantic_tags.slug = link.tag_slug
on conflict do nothing;

insert into public.organizers (name, slug, description, website_url, email, phone, approval_status)
values
  ('Eastern Beaches Markets', 'eastern-beaches-markets', 'Community market organizer for coastal food and maker events.', 'https://example.com/eastern-beaches-markets', 'events@easternbeachesmarkets.example', '02 9100 1000', 'approved'),
  ('Randwick Family Collective', 'randwick-family-collective', 'Volunteer-led family activities and seasonal community days.', 'https://example.com/randwick-family-collective', 'hello@randwickfamily.example', '02 9100 2000', 'approved')
on conflict (slug) do update
set
  name = excluded.name,
  description = excluded.description,
  website_url = excluded.website_url,
  email = excluded.email,
  phone = excluded.phone,
  approval_status = excluded.approval_status,
  updated_at = now();

insert into public.events (
  organizer_id,
  title,
  slug,
  description,
  event_type,
  suburb_id,
  merchant_id,
  start_date,
  end_date,
  featured_image,
  ticket_url,
  is_featured,
  approval_status
)
select
  organizers.id,
  event.title,
  event.slug,
  event.description,
  event.event_type,
  suburbs.id,
  merchants.id,
  event.start_date::timestamptz,
  event.end_date::timestamptz,
  event.featured_image,
  event.ticket_url,
  event.is_featured,
  event.approval_status::public.approval_status
from (
  values
    ('eastern-beaches-markets', 'Little Bay Winter Market', 'little-bay-winter-market-2026', 'A Sunday market with local bakers, makers and kids activities.', 'market', 'little-bay', null::text, '2026-06-07 09:00:00+10', '2026-06-07 14:00:00+10', '/images/events/little-bay-winter-market.jpg', 'https://example.com/tickets/little-bay-market', true, 'approved'),
    ('randwick-family-collective', 'Maroubra Kids Sport Try Day', 'maroubra-kids-sport-try-day-2026', 'A free morning for children to try soccer, netball and surf fitness.', 'family', 'maroubra', null::text, '2026-06-14 10:00:00+10', '2026-06-14 13:00:00+10', '/images/events/kids-sport.jpg', null::text, false, 'approved'),
    ('eastern-beaches-markets', 'Botany Laneway Supper', 'botany-laneway-supper-2026', 'A food-led evening with local venues and live acoustic sets.', 'food', 'botany', 'little-bay-bakehouse', '2026-06-20 17:00:00+10', '2026-06-20 21:30:00+10', '/images/events/botany-laneway-supper.jpg', 'https://example.com/events/botany-supper', true, 'pending')
) as event (
  organizer_slug,
  title,
  slug,
  description,
  event_type,
  suburb_slug,
  merchant_slug,
  start_date,
  end_date,
  featured_image,
  ticket_url,
  is_featured,
  approval_status
)
join public.organizers on organizers.slug = event.organizer_slug
join public.suburbs on suburbs.slug = event.suburb_slug
left join public.merchants on merchants.slug = event.merchant_slug
on conflict (slug) do update
set
  organizer_id = excluded.organizer_id,
  title = excluded.title,
  description = excluded.description,
  event_type = excluded.event_type,
  suburb_id = excluded.suburb_id,
  merchant_id = excluded.merchant_id,
  start_date = excluded.start_date,
  end_date = excluded.end_date,
  featured_image = excluded.featured_image,
  ticket_url = excluded.ticket_url,
  is_featured = excluded.is_featured,
  approval_status = excluded.approval_status,
  updated_at = now();

insert into public.offers (
  merchant_id,
  title,
  slug,
  description,
  coupon_code,
  start_date,
  expiry_date,
  featured_image,
  offer_type,
  is_featured,
  click_count,
  claim_count,
  approval_status
)
select
  merchants.id,
  offer.title,
  offer.slug,
  offer.description,
  offer.coupon_code,
  offer.start_date::timestamptz,
  offer.expiry_date::timestamptz,
  offer.featured_image,
  offer.offer_type,
  offer.is_featured,
  offer.click_count,
  offer.claim_count,
  offer.approval_status::public.approval_status
from (
  values
    ('little-bay-bakehouse', 'Free coffee with any sourdough loaf', 'free-coffee-sourdough-little-bay', 'Bring the code in-store before 10am on weekdays.', 'NVCOFFEE', '2026-05-01 00:00:00+10', '2026-06-30 23:59:59+10', '/images/offers/sourdough-coffee.jpg', 'coupon', true, 42, 12, 'approved'),
    ('botany-movement-studio', 'Two-week intro pass', 'botany-movement-two-week-intro', 'Unlimited beginner-friendly classes for two weeks.', 'MOVELOCAL', '2026-05-15 00:00:00+10', '2026-07-15 23:59:59+10', '/images/offers/movement-pass.jpg', 'voucher', false, 28, 7, 'approved'),
    ('south-coast-plumbing', 'No call-out fee for Little Bay leaks', 'no-callout-little-bay-leaks', 'Available for weekday leak inspections in Little Bay and Malabar.', 'NVLEAK', '2026-05-01 00:00:00+10', '2026-05-31 23:59:59+10', null::text, 'service', false, 19, 5, 'approved')
) as offer (
  merchant_slug,
  title,
  slug,
  description,
  coupon_code,
  start_date,
  expiry_date,
  featured_image,
  offer_type,
  is_featured,
  click_count,
  claim_count,
  approval_status
)
join public.merchants on merchants.slug = offer.merchant_slug
on conflict (slug) do update
set
  merchant_id = excluded.merchant_id,
  title = excluded.title,
  description = excluded.description,
  coupon_code = excluded.coupon_code,
  start_date = excluded.start_date,
  expiry_date = excluded.expiry_date,
  featured_image = excluded.featured_image,
  offer_type = excluded.offer_type,
  is_featured = excluded.is_featured,
  click_count = excluded.click_count,
  claim_count = excluded.claim_count,
  approval_status = excluded.approval_status,
  updated_at = now();

insert into public.articles (
  title,
  slug,
  excerpt,
  content,
  featured_image,
  suburb_id,
  article_type,
  seo_title,
  seo_description,
  published_at
)
select
  article.title,
  article.slug,
  article.excerpt,
  article.content,
  article.featured_image,
  suburbs.id,
  article.article_type,
  article.seo_title,
  article.seo_description,
  article.published_at::timestamptz
from (
  values
    ('The Local Food Guide: Malabar to Little Bay', 'local-food-guide-malabar-little-bay', 'Where to eat, drink and pick up something good on the coast.', 'A dummy long-form article body for local food discovery, merchant links and SEO testing.', '/images/articles/local-food-guide.jpg', 'little-bay', 'guide', 'Local Food Guide for Malabar and Little Bay', 'A local guide to cafes, bakeries and relaxed dining across Malabar and Little Bay.', '2026-05-08 08:00:00+10'),
    ('A Weekend Around Botany', 'weekend-around-botany', 'Markets, studios and quiet laneways for a low-key weekend.', 'A dummy article body about Botany cafes, markets and local services.', '/images/articles/weekend-botany.jpg', 'botany', 'feature', 'A Weekend Around Botany', 'Plan a relaxed weekend around Botany with food, movement and local markets.', '2026-05-12 08:00:00+10'),
    ('How to Choose a Local Tradie', 'choose-a-local-tradie', 'A practical checklist before you book household help.', 'A dummy advice article covering trust score, insurance, reviews and transparent pricing.', '/images/articles/local-tradie-guide.jpg', 'maroubra', 'advice', 'How to Choose a Local Tradie', 'A Neighbourhood Voice checklist for choosing trusted local tradespeople.', '2026-05-16 08:00:00+10')
) as article (
  title,
  slug,
  excerpt,
  content,
  featured_image,
  suburb_slug,
  article_type,
  seo_title,
  seo_description,
  published_at
)
join public.suburbs on suburbs.slug = article.suburb_slug
on conflict (slug) do update
set
  title = excluded.title,
  excerpt = excluded.excerpt,
  content = excluded.content,
  featured_image = excluded.featured_image,
  suburb_id = excluded.suburb_id,
  article_type = excluded.article_type,
  seo_title = excluded.seo_title,
  seo_description = excluded.seo_description,
  published_at = excluded.published_at,
  updated_at = now();

insert into public.article_merchants (article_id, merchant_id)
select articles.id, merchants.id
from (
  values
    ('local-food-guide-malabar-little-bay', 'little-bay-bakehouse'),
    ('weekend-around-botany', 'botany-movement-studio'),
    ('choose-a-local-tradie', 'south-coast-plumbing'),
    ('choose-a-local-tradie', 'malabar-garden-crew')
) as link(article_slug, merchant_slug)
join public.articles on articles.slug = link.article_slug
join public.merchants on merchants.slug = link.merchant_slug
on conflict do nothing;

insert into public.article_events (article_id, event_id)
select articles.id, events.id
from (
  values
    ('local-food-guide-malabar-little-bay', 'little-bay-winter-market-2026'),
    ('weekend-around-botany', 'botany-laneway-supper-2026')
) as link(article_slug, event_slug)
join public.articles on articles.slug = link.article_slug
join public.events on events.slug = link.event_slug
on conflict do nothing;

insert into public.article_tags (article_id, tag_id)
select articles.id, semantic_tags.id
from (
  values
    ('local-food-guide-malabar-little-bay', 'family-friendly'),
    ('local-food-guide-malabar-little-bay', 'weekend'),
    ('weekend-around-botany', 'remote-work-friendly'),
    ('weekend-around-botany', 'quiet'),
    ('choose-a-local-tradie', 'emergency-help'),
    ('choose-a-local-tradie', 'budget-friendly')
) as link(article_slug, tag_slug)
join public.articles on articles.slug = link.article_slug
join public.semantic_tags on semantic_tags.slug = link.tag_slug
on conflict do nothing;

insert into public.magazine_editions (title, slug, cover_image, month, year, published_at)
values
  ('Neighbourhood Voice May 2026', 'may-2026', '/mag-cover-hero.webp', 5, 2026, '2026-05-01 00:00:00+10'),
  ('Neighbourhood Voice June 2026', 'june-2026', '/mag-june-2026.webp', 6, 2026, null)
on conflict (slug) do update
set
  title = excluded.title,
  cover_image = excluded.cover_image,
  month = excluded.month,
  year = excluded.year,
  published_at = excluded.published_at,
  updated_at = now();

insert into public.ads (title, image_url, target_url, placement, start_date, end_date, click_count, impression_count, is_active)
select
  ad.title,
  ad.image_url,
  ad.target_url,
  ad.placement,
  ad.start_date::timestamptz,
  ad.end_date::timestamptz,
  ad.click_count,
  ad.impression_count,
  ad.is_active
from (
  values
    ('Little Bay Bakehouse Masthead', '/images/ads/bakehouse-banner.jpg', 'https://example.com/little-bay-bakehouse', 'homepage_masthead', '2026-05-01 00:00:00+10', '2026-06-30 23:59:59+10', 18, 640, true),
    ('South Coast Plumbing Category Sponsor', '/images/ads/plumbing-banner.jpg', 'https://example.com/south-coast-plumbing', 'category_tradies', '2026-05-01 00:00:00+10', '2026-06-30 23:59:59+10', 11, 420, true),
    ('Botany Movement Wellness Card', '/images/ads/movement-card.jpg', 'https://example.com/botany-movement-studio', 'category_wellness', '2026-05-15 00:00:00+10', '2026-07-15 23:59:59+10', 7, 220, true)
) as ad(title, image_url, target_url, placement, start_date, end_date, click_count, impression_count, is_active)
where not exists (
  select 1
  from public.ads existing
  where existing.title = ad.title
    and existing.placement = ad.placement
);

insert into public.newsletter_subscriptions (email, suburb_id, interests_json, categories_json, status)
select
  signup.email,
  suburbs.id,
  signup.interests_json::jsonb,
  signup.categories_json::jsonb,
  signup.status::public.newsletter_status
from (
  values
    ('reader.littlebay@example.com', 'little-bay', '["family activities", "markets"]', '["events", "eats"]', 'subscribed'),
    ('reader.maroubra@example.com', 'maroubra', '["surf", "tradies"]', '["tradies", "property"]', 'subscribed'),
    ('reader.botany@example.com', 'botany', '["cafes", "remote work"]', '["eats", "wellness"]', 'subscribed')
) as signup(email, suburb_slug, interests_json, categories_json, status)
join public.suburbs on suburbs.slug = signup.suburb_slug
on conflict (email, suburb_id) do update
set
  interests_json = excluded.interests_json,
  categories_json = excluded.categories_json,
  status = excluded.status,
  updated_at = now();

insert into public.interaction_events (anonymous_id, event_type, entity_type, entity_id, metadata_json, created_at)
select
  event.anonymous_id,
  event.event_type,
  event.entity_type,
  merchants.id,
  event.metadata_json::jsonb,
  event.created_at::timestamptz
from (
  values
    ('anon-local-001', 'merchant_view', 'merchant', 'little-bay-bakehouse', '{"source": "homepage"}', '2026-05-18 09:10:00+10'),
    ('anon-local-002', 'merchant_view', 'merchant', 'south-coast-plumbing', '{"source": "tradies"}', '2026-05-18 10:15:00+10'),
    ('anon-local-003', 'offer_click', 'merchant', 'botany-movement-studio', '{"offer": "two-week-intro"}', '2026-05-18 12:25:00+10')
) as event(anonymous_id, event_type, entity_type, merchant_slug, metadata_json, created_at)
join public.merchants on merchants.slug = event.merchant_slug
where not exists (
  select 1
  from public.interaction_events existing
  where existing.anonymous_id = event.anonymous_id
    and existing.event_type = event.event_type
    and existing.created_at = event.created_at::timestamptz
);

insert into public.search_events (anonymous_id, query, suburb_id, results_count, clicked_result, metadata_json, created_at)
select
  search.anonymous_id,
  search.query,
  suburbs.id,
  search.results_count,
  search.clicked_result::jsonb,
  search.metadata_json::jsonb,
  search.created_at::timestamptz
from (
  values
    ('anon-local-001', 'quiet cafes in little bay', 'little-bay', 4, '{"type": "merchant", "slug": "little-bay-bakehouse"}', '{"filters": ["quiet", "remote-work-friendly"]}', '2026-05-18 09:12:00+10'),
    ('anon-local-002', 'emergency plumber maroubra', 'maroubra', 2, '{"type": "merchant", "slug": "south-coast-plumbing"}', '{"filters": ["emergency-help"]}', '2026-05-18 10:16:00+10'),
    ('anon-local-003', 'pilates botany beginner', 'botany', 3, '{"type": "merchant", "slug": "botany-movement-studio"}', '{"filters": ["wellness-focused"]}', '2026-05-18 12:26:00+10')
) as search(anonymous_id, query, suburb_slug, results_count, clicked_result, metadata_json, created_at)
join public.suburbs on suburbs.slug = search.suburb_slug
where not exists (
  select 1
  from public.search_events existing
  where existing.anonymous_id = search.anonymous_id
    and existing.query = search.query
    and existing.created_at = search.created_at::timestamptz
);

insert into public.import_jobs (import_type, file_name, status, total_rows, valid_rows, invalid_rows, report_json)
select
  job.import_type,
  job.file_name,
  job.status::public.import_status,
  job.total_rows,
  job.valid_rows,
  job.invalid_rows,
  job.report_json::jsonb
from (
  values
    ('merchants', 'dummy-merchants-may-2026.xlsx', 'imported', 4, 3, 1, '{"warnings": ["1 pending merchant needs ABN verification"]}'),
    ('events', 'dummy-events-june-2026.xlsx', 'ready', 3, 3, 0, '{"warnings": []}')
) as job(import_type, file_name, status, total_rows, valid_rows, invalid_rows, report_json)
where not exists (
  select 1
  from public.import_jobs existing
  where existing.file_name = job.file_name
    and existing.import_type = job.import_type
);

insert into public.ai_jobs (job_type, provider, model, entity_type, entity_id, status, input_json, output_json, started_at, finished_at)
select
  'embedding',
  'gemini',
  'gemini-embedding-2',
  'merchant',
  merchants.id,
  'succeeded'::public.ai_job_status,
  jsonb_build_object('text', merchants.name || ' - ' || coalesce(merchants.short_description, '')),
  '{"dimensions": 1536, "stored": false, "note": "Dummy seed job; no vector values inserted."}'::jsonb,
  '2026-05-18 13:00:00+10'::timestamptz,
  '2026-05-18 13:00:02+10'::timestamptz
from public.merchants
where merchants.slug in ('little-bay-bakehouse', 'south-coast-plumbing')
  and not exists (
    select 1
    from public.ai_jobs existing
    where existing.job_type = 'embedding'
      and existing.provider = 'gemini'
      and existing.entity_type = 'merchant'
      and existing.entity_id = merchants.id
  );

insert into public.ai_jobs (job_type, provider, model, entity_type, entity_id, status, input_json, output_json, started_at, finished_at)
select
  'summary',
  'groq',
  'llama-3.3-70b-versatile',
  'article',
  articles.id,
  'succeeded'::public.ai_job_status,
  jsonb_build_object('slug', articles.slug, 'task', 'Generate local SEO excerpt'),
  jsonb_build_object('summary', articles.excerpt),
  '2026-05-18 13:05:00+10'::timestamptz,
  '2026-05-18 13:05:03+10'::timestamptz
from public.articles
where articles.slug = 'local-food-guide-malabar-little-bay'
  and not exists (
    select 1
    from public.ai_jobs existing
    where existing.job_type = 'summary'
      and existing.provider = 'groq'
      and existing.entity_type = 'article'
      and existing.entity_id = articles.id
  );
