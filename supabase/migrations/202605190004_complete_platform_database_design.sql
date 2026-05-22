-- Neighbourhood Voice complete platform database design.
-- This migration is intentionally idempotent so it can be applied after the
-- earlier split migrations or used as the foundation for a fresh project.

create schema if not exists extensions;

create extension if not exists pgcrypto with schema extensions;
create extension if not exists pg_trgm with schema extensions;
create extension if not exists unaccent with schema extensions;
create extension if not exists vector with schema extensions;

do $$
begin
  create type public.user_role as enum ('guest', 'user', 'merchant', 'organizer', 'admin');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.approval_status as enum ('pending', 'approved', 'rejected', 'archived');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.newsletter_status as enum ('subscribed', 'unsubscribed', 'bounced');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.import_status as enum ('uploaded', 'validating', 'ready', 'imported', 'failed');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.ai_job_status as enum ('queued', 'running', 'succeeded', 'failed');
exception
  when duplicate_object then null;
end $$;

create table if not exists public.categories (
  id uuid primary key default extensions.gen_random_uuid(),
  slug text not null unique,
  name text not null,
  group_name text not null check (group_name in ('Services', 'Discovery')),
  blurb text,
  tagline text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.suburbs (
  id uuid primary key default extensions.gen_random_uuid(),
  name text not null,
  slug text not null unique,
  state text not null default 'NSW',
  postcode text,
  hero_image text,
  population integer,
  median_age numeric(5, 2),
  family_score numeric(5, 2) check (family_score is null or family_score between 0 and 100),
  wellness_score numeric(5, 2) check (wellness_score is null or wellness_score between 0 and 100),
  nightlife_score numeric(5, 2) check (nightlife_score is null or nightlife_score between 0 and 100),
  safety_score numeric(5, 2) check (safety_score is null or safety_score between 0 and 100),
  local_vibe text,
  demographics_json jsonb not null default '{}'::jsonb,
  top_interests_json jsonb not null default '[]'::jsonb,
  facebook_groups_json jsonb not null default '[]'::jsonb,
  schools_json jsonb not null default '[]'::jsonb,
  hotspots_json jsonb not null default '[]'::jsonb,
  -- Gemini embedding output is configured to 1536 dimensions in the app env.
  embedding vector(1536),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  avatar_url text,
  role public.user_role not null default 'user',
  suburb_id uuid references public.suburbs(id) on delete set null,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.semantic_tags (
  id uuid primary key default extensions.gen_random_uuid(),
  name text not null,
  slug text not null unique,
  type text not null,
  category text,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.merchants (
  id uuid primary key default extensions.gen_random_uuid(),
  owner_user_id uuid references public.users(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  short_description text,
  category_id uuid references public.categories(id) on delete set null,
  suburb_id uuid references public.suburbs(id) on delete set null,
  verified boolean not null default false,
  featured boolean not null default false,
  trust_score numeric(5, 2) not null default 0 check (trust_score between 0 and 100),
  logo_url text,
  hero_image_url text,
  gallery_json jsonb not null default '[]'::jsonb,
  website_url text,
  instagram_url text,
  facebook_url text,
  phone text,
  email text,
  address text,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  semantic_summary text,
  embedding vector(1536),
  approval_status public.approval_status not null default 'pending',
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.merchant_tags (
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  tag_id uuid not null references public.semantic_tags(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (merchant_id, tag_id)
);

create table if not exists public.organizers (
  id uuid primary key default extensions.gen_random_uuid(),
  owner_user_id uuid references public.users(id) on delete set null,
  name text not null,
  slug text not null unique,
  description text,
  website_url text,
  email text,
  phone text,
  approval_status public.approval_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default extensions.gen_random_uuid(),
  organizer_id uuid references public.organizers(id) on delete set null,
  parent_event_id uuid references public.events(id) on delete set null,
  title text not null,
  slug text not null unique,
  description text,
  event_type text,
  suburb_id uuid references public.suburbs(id) on delete set null,
  merchant_id uuid references public.merchants(id) on delete set null,
  start_date timestamptz,
  end_date timestamptz,
  featured_image text,
  gallery_json jsonb not null default '[]'::jsonb,
  ticket_url text,
  is_featured boolean not null default false,
  approval_status public.approval_status not null default 'pending',
  embedding vector(1536),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.offers (
  id uuid primary key default extensions.gen_random_uuid(),
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  title text not null,
  slug text not null unique,
  description text,
  coupon_code text,
  start_date timestamptz,
  expiry_date timestamptz,
  featured_image text,
  offer_type text,
  is_featured boolean not null default false,
  click_count integer not null default 0 check (click_count >= 0),
  claim_count integer not null default 0 check (claim_count >= 0),
  embedding vector(1536),
  approval_status public.approval_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default extensions.gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text,
  featured_image text,
  suburb_id uuid references public.suburbs(id) on delete set null,
  author_id uuid references public.users(id) on delete set null,
  article_type text,
  seo_title text,
  seo_description text,
  embedding vector(1536),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.article_merchants (
  article_id uuid not null references public.articles(id) on delete cascade,
  merchant_id uuid not null references public.merchants(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (article_id, merchant_id)
);

create table if not exists public.article_events (
  article_id uuid not null references public.articles(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (article_id, event_id)
);

create table if not exists public.article_tags (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.semantic_tags(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (article_id, tag_id)
);

create table if not exists public.magazine_editions (
  id uuid primary key default extensions.gen_random_uuid(),
  title text not null,
  slug text not null unique,
  cover_image text,
  month integer not null check (month between 1 and 12),
  year integer not null check (year between 2000 and 2100),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ads (
  id uuid primary key default extensions.gen_random_uuid(),
  title text not null,
  image_url text,
  target_url text,
  placement text not null,
  start_date timestamptz,
  end_date timestamptz,
  click_count integer not null default 0 check (click_count >= 0),
  impression_count integer not null default 0 check (impression_count >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscriptions (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  email text not null,
  suburb_id uuid references public.suburbs(id) on delete set null,
  interests_json jsonb not null default '[]'::jsonb,
  categories_json jsonb not null default '[]'::jsonb,
  status public.newsletter_status not null default 'subscribed',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (email, suburb_id)
);

create table if not exists public.interaction_events (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  anonymous_id text,
  event_type text not null,
  entity_type text,
  entity_id uuid,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.search_events (
  id uuid primary key default extensions.gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  anonymous_id text,
  query text not null,
  suburb_id uuid references public.suburbs(id) on delete set null,
  results_count integer not null default 0 check (results_count >= 0),
  clicked_result jsonb,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.import_jobs (
  id uuid primary key default extensions.gen_random_uuid(),
  uploaded_by uuid references public.users(id) on delete set null,
  import_type text not null check (import_type in ('merchants', 'suburbs', 'articles', 'events', 'offers', 'semantic_tags')),
  file_name text not null,
  status public.import_status not null default 'uploaded',
  total_rows integer not null default 0 check (total_rows >= 0),
  valid_rows integer not null default 0 check (valid_rows >= 0),
  invalid_rows integer not null default 0 check (invalid_rows >= 0),
  report_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.import_job_rows (
  id uuid primary key default extensions.gen_random_uuid(),
  import_job_id uuid not null references public.import_jobs(id) on delete cascade,
  row_number integer not null,
  raw_json jsonb not null default '{}'::jsonb,
  normalized_json jsonb not null default '{}'::jsonb,
  errors_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  unique (import_job_id, row_number)
);

create table if not exists public.audit_logs (
  id uuid primary key default extensions.gen_random_uuid(),
  actor_user_id uuid references public.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_jobs (
  id uuid primary key default extensions.gen_random_uuid(),
  job_type text not null check (job_type in ('embedding', 'enrichment', 'summary', 'recommendation', 'classification')),
  provider text not null check (provider in ('gemini', 'groq')),
  model text not null,
  entity_type text,
  entity_id uuid,
  status public.ai_job_status not null default 'queued',
  input_json jsonb not null default '{}'::jsonb,
  output_json jsonb not null default '{}'::jsonb,
  error_message text,
  started_at timestamptz,
  finished_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update
  set
    email = excluded.email,
    full_name = coalesce(public.users.full_name, excluded.full_name),
    avatar_url = coalesce(excluded.avatar_url, public.users.avatar_url),
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

drop trigger if exists set_categories_updated_at on public.categories;
create trigger set_categories_updated_at before update on public.categories for each row execute function public.set_updated_at();

drop trigger if exists set_suburbs_updated_at on public.suburbs;
create trigger set_suburbs_updated_at before update on public.suburbs for each row execute function public.set_updated_at();

drop trigger if exists set_users_updated_at on public.users;
create trigger set_users_updated_at before update on public.users for each row execute function public.set_updated_at();

drop trigger if exists set_semantic_tags_updated_at on public.semantic_tags;
create trigger set_semantic_tags_updated_at before update on public.semantic_tags for each row execute function public.set_updated_at();

drop trigger if exists set_merchants_updated_at on public.merchants;
create trigger set_merchants_updated_at before update on public.merchants for each row execute function public.set_updated_at();

drop trigger if exists set_organizers_updated_at on public.organizers;
create trigger set_organizers_updated_at before update on public.organizers for each row execute function public.set_updated_at();

drop trigger if exists set_events_updated_at on public.events;
create trigger set_events_updated_at before update on public.events for each row execute function public.set_updated_at();

drop trigger if exists set_offers_updated_at on public.offers;
create trigger set_offers_updated_at before update on public.offers for each row execute function public.set_updated_at();

drop trigger if exists set_articles_updated_at on public.articles;
create trigger set_articles_updated_at before update on public.articles for each row execute function public.set_updated_at();

drop trigger if exists set_magazine_editions_updated_at on public.magazine_editions;
create trigger set_magazine_editions_updated_at before update on public.magazine_editions for each row execute function public.set_updated_at();

drop trigger if exists set_ads_updated_at on public.ads;
create trigger set_ads_updated_at before update on public.ads for each row execute function public.set_updated_at();

drop trigger if exists set_newsletter_subscriptions_updated_at on public.newsletter_subscriptions;
create trigger set_newsletter_subscriptions_updated_at before update on public.newsletter_subscriptions for each row execute function public.set_updated_at();

drop trigger if exists set_import_jobs_updated_at on public.import_jobs;
create trigger set_import_jobs_updated_at before update on public.import_jobs for each row execute function public.set_updated_at();

drop trigger if exists set_ai_jobs_updated_at on public.ai_jobs;
create trigger set_ai_jobs_updated_at before update on public.ai_jobs for each row execute function public.set_updated_at();

create index if not exists categories_group_idx on public.categories (group_name, sort_order);
create index if not exists suburbs_state_postcode_idx on public.suburbs (state, postcode);
create index if not exists suburbs_demographics_gin_idx on public.suburbs using gin (demographics_json);
create index if not exists suburbs_embedding_hnsw_idx on public.suburbs using hnsw (embedding vector_cosine_ops) where embedding is not null;

create index if not exists users_role_idx on public.users (role);
create index if not exists users_suburb_idx on public.users (suburb_id);

create index if not exists semantic_tags_type_category_idx on public.semantic_tags (type, category);
create index if not exists semantic_tags_slug_trgm_idx on public.semantic_tags using gin (slug gin_trgm_ops);

create index if not exists merchants_owner_idx on public.merchants (owner_user_id);
create index if not exists merchants_category_idx on public.merchants (category_id);
create index if not exists merchants_suburb_idx on public.merchants (suburb_id);
create index if not exists merchants_status_featured_idx on public.merchants (approval_status, featured);
create index if not exists merchants_embedding_hnsw_idx on public.merchants using hnsw (embedding vector_cosine_ops) where embedding is not null;
create index if not exists merchants_search_idx on public.merchants using gin (
  to_tsvector('english', coalesce(name, '') || ' ' || coalesce(description, '') || ' ' || coalesce(short_description, ''))
);

create index if not exists events_organizer_idx on public.events (organizer_id);
create index if not exists events_suburb_start_idx on public.events (suburb_id, start_date);
create index if not exists events_status_featured_idx on public.events (approval_status, is_featured);
create index if not exists events_embedding_hnsw_idx on public.events using hnsw (embedding vector_cosine_ops) where embedding is not null;
create index if not exists events_search_idx on public.events using gin (
  to_tsvector('english', coalesce(title, '') || ' ' || coalesce(description, '') || ' ' || coalesce(event_type, ''))
);

create index if not exists offers_merchant_idx on public.offers (merchant_id);
create index if not exists offers_dates_idx on public.offers (start_date, expiry_date);
create index if not exists offers_status_featured_idx on public.offers (approval_status, is_featured);
create index if not exists offers_embedding_hnsw_idx on public.offers using hnsw (embedding vector_cosine_ops) where embedding is not null;

create index if not exists articles_suburb_idx on public.articles (suburb_id);
create index if not exists articles_author_idx on public.articles (author_id);
create index if not exists articles_published_idx on public.articles (published_at desc);
create index if not exists articles_embedding_hnsw_idx on public.articles using hnsw (embedding vector_cosine_ops) where embedding is not null;
create index if not exists articles_search_idx on public.articles using gin (
  to_tsvector('english', coalesce(title, '') || ' ' || coalesce(excerpt, '') || ' ' || coalesce(content, ''))
);

create index if not exists ads_active_placement_idx on public.ads (is_active, placement, start_date, end_date);
create index if not exists newsletter_email_idx on public.newsletter_subscriptions (email);
create index if not exists interaction_events_user_created_idx on public.interaction_events (user_id, created_at desc);
create index if not exists interaction_events_entity_idx on public.interaction_events (entity_type, entity_id);
create index if not exists search_events_query_trgm_idx on public.search_events using gin (query gin_trgm_ops);
create index if not exists import_jobs_status_idx on public.import_jobs (status, import_type);
create index if not exists audit_logs_actor_created_idx on public.audit_logs (actor_user_id, created_at desc);
create index if not exists ai_jobs_status_idx on public.ai_jobs (status, job_type, created_at desc);
create index if not exists ai_jobs_entity_idx on public.ai_jobs (entity_type, entity_id);

-- Authorization helpers and RLS policies.

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.current_user_owns_merchant(target_merchant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.merchants
    where id = target_merchant_id
      and owner_user_id = auth.uid()
  );
$$;

create or replace function public.current_user_owns_organizer(target_organizer_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.organizers
    where id = target_organizer_id
      and owner_user_id = auth.uid()
  );
$$;

alter table public.categories enable row level security;
alter table public.suburbs enable row level security;
alter table public.users enable row level security;
alter table public.semantic_tags enable row level security;
alter table public.merchants enable row level security;
alter table public.merchant_tags enable row level security;
alter table public.organizers enable row level security;
alter table public.events enable row level security;
alter table public.offers enable row level security;
alter table public.articles enable row level security;
alter table public.article_merchants enable row level security;
alter table public.article_events enable row level security;
alter table public.article_tags enable row level security;
alter table public.magazine_editions enable row level security;
alter table public.ads enable row level security;
alter table public.newsletter_subscriptions enable row level security;
alter table public.interaction_events enable row level security;
alter table public.search_events enable row level security;
alter table public.import_jobs enable row level security;
alter table public.import_job_rows enable row level security;
alter table public.audit_logs enable row level security;
alter table public.ai_jobs enable row level security;

grant usage on schema public to anon, authenticated, service_role;
grant execute on function public.is_admin() to anon, authenticated, service_role;
grant execute on function public.current_user_owns_merchant(uuid) to authenticated, service_role;
grant execute on function public.current_user_owns_organizer(uuid) to authenticated, service_role;

grant select on public.categories, public.suburbs, public.semantic_tags, public.merchants, public.merchant_tags, public.organizers, public.events, public.offers, public.articles, public.article_merchants, public.article_events, public.article_tags, public.magazine_editions, public.ads to anon, authenticated;
grant insert on public.newsletter_subscriptions, public.interaction_events, public.search_events to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant all on all tables in schema public to service_role;

drop policy if exists categories_public_read on public.categories;
drop policy if exists categories_admin_write on public.categories;
drop policy if exists suburbs_public_read on public.suburbs;
drop policy if exists suburbs_admin_write on public.suburbs;
drop policy if exists users_select_self_or_admin on public.users;
drop policy if exists users_insert_self_or_admin on public.users;
drop policy if exists users_update_self_or_admin on public.users;
drop policy if exists users_delete_admin on public.users;
drop policy if exists semantic_tags_public_read on public.semantic_tags;
drop policy if exists semantic_tags_admin_write on public.semantic_tags;
drop policy if exists merchants_public_approved_read on public.merchants;
drop policy if exists merchants_insert_owner_or_admin on public.merchants;
drop policy if exists merchants_update_owner_or_admin on public.merchants;
drop policy if exists merchants_delete_admin on public.merchants;
drop policy if exists merchant_tags_read_visible_merchants on public.merchant_tags;
drop policy if exists merchant_tags_owner_or_admin_write on public.merchant_tags;
drop policy if exists organizers_public_approved_read on public.organizers;
drop policy if exists organizers_insert_owner_or_admin on public.organizers;
drop policy if exists organizers_update_owner_or_admin on public.organizers;
drop policy if exists organizers_delete_admin on public.organizers;
drop policy if exists events_public_approved_read on public.events;
drop policy if exists events_insert_owner_or_admin on public.events;
drop policy if exists events_update_owner_or_admin on public.events;
drop policy if exists events_delete_admin on public.events;
drop policy if exists offers_public_active_read on public.offers;
drop policy if exists offers_insert_merchant_owner_or_admin on public.offers;
drop policy if exists offers_update_merchant_owner_or_admin on public.offers;
drop policy if exists offers_delete_admin on public.offers;
drop policy if exists articles_public_published_read on public.articles;
drop policy if exists articles_admin_write on public.articles;
drop policy if exists article_merchants_read_published_article on public.article_merchants;
drop policy if exists article_merchants_admin_write on public.article_merchants;
drop policy if exists article_events_read_published_article on public.article_events;
drop policy if exists article_events_admin_write on public.article_events;
drop policy if exists article_tags_read_published_article on public.article_tags;
drop policy if exists article_tags_admin_write on public.article_tags;
drop policy if exists magazine_editions_public_published_read on public.magazine_editions;
drop policy if exists magazine_editions_admin_write on public.magazine_editions;
drop policy if exists ads_public_active_read on public.ads;
drop policy if exists ads_admin_write on public.ads;
drop policy if exists newsletter_insert_anyone on public.newsletter_subscriptions;
drop policy if exists newsletter_select_owner_or_admin on public.newsletter_subscriptions;
drop policy if exists newsletter_update_owner_or_admin on public.newsletter_subscriptions;
drop policy if exists newsletter_delete_admin on public.newsletter_subscriptions;
drop policy if exists interaction_events_insert_anyone on public.interaction_events;
drop policy if exists interaction_events_select_admin on public.interaction_events;
drop policy if exists interaction_events_update_admin on public.interaction_events;
drop policy if exists interaction_events_delete_admin on public.interaction_events;
drop policy if exists search_events_insert_anyone on public.search_events;
drop policy if exists search_events_select_admin on public.search_events;
drop policy if exists search_events_update_admin on public.search_events;
drop policy if exists search_events_delete_admin on public.search_events;
drop policy if exists import_jobs_admin_all on public.import_jobs;
drop policy if exists import_job_rows_admin_all on public.import_job_rows;
drop policy if exists audit_logs_admin_all on public.audit_logs;
drop policy if exists ai_jobs_admin_all on public.ai_jobs;

create policy categories_public_read on public.categories
for select using (true);

create policy categories_admin_write on public.categories
for all using (public.is_admin()) with check (public.is_admin());

create policy suburbs_public_read on public.suburbs
for select using (true);

create policy suburbs_admin_write on public.suburbs
for all using (public.is_admin()) with check (public.is_admin());

create policy users_select_self_or_admin on public.users
for select using (id = auth.uid() or public.is_admin());

create policy users_insert_self_or_admin on public.users
for insert with check (id = auth.uid() or public.is_admin());

create policy users_update_self_or_admin on public.users
for update using (id = auth.uid() or public.is_admin())
with check (id = auth.uid() or public.is_admin());

create policy users_delete_admin on public.users
for delete using (public.is_admin());

create policy semantic_tags_public_read on public.semantic_tags
for select using (true);

create policy semantic_tags_admin_write on public.semantic_tags
for all using (public.is_admin()) with check (public.is_admin());

create policy merchants_public_approved_read on public.merchants
for select using (
  approval_status = 'approved'
  or owner_user_id = auth.uid()
  or public.is_admin()
);

create policy merchants_insert_owner_or_admin on public.merchants
for insert with check (owner_user_id = auth.uid() or public.is_admin());

create policy merchants_update_owner_or_admin on public.merchants
for update using (owner_user_id = auth.uid() or public.is_admin())
with check (owner_user_id = auth.uid() or public.is_admin());

create policy merchants_delete_admin on public.merchants
for delete using (public.is_admin());

create policy merchant_tags_read_visible_merchants on public.merchant_tags
for select using (
  public.is_admin()
  or exists (
    select 1
    from public.merchants m
    where m.id = merchant_tags.merchant_id
      and (m.approval_status = 'approved' or m.owner_user_id = auth.uid())
  )
);

create policy merchant_tags_owner_or_admin_write on public.merchant_tags
for all using (
  public.is_admin() or public.current_user_owns_merchant(merchant_id)
) with check (
  public.is_admin() or public.current_user_owns_merchant(merchant_id)
);

create policy organizers_public_approved_read on public.organizers
for select using (
  approval_status = 'approved'
  or owner_user_id = auth.uid()
  or public.is_admin()
);

create policy organizers_insert_owner_or_admin on public.organizers
for insert with check (owner_user_id = auth.uid() or public.is_admin());

create policy organizers_update_owner_or_admin on public.organizers
for update using (owner_user_id = auth.uid() or public.is_admin())
with check (owner_user_id = auth.uid() or public.is_admin());

create policy organizers_delete_admin on public.organizers
for delete using (public.is_admin());

create policy events_public_approved_read on public.events
for select using (
  approval_status = 'approved'
  or public.is_admin()
  or public.current_user_owns_organizer(organizer_id)
  or public.current_user_owns_merchant(merchant_id)
);

create policy events_insert_owner_or_admin on public.events
for insert with check (
  public.is_admin()
  or public.current_user_owns_organizer(organizer_id)
  or public.current_user_owns_merchant(merchant_id)
);

create policy events_update_owner_or_admin on public.events
for update using (
  public.is_admin()
  or public.current_user_owns_organizer(organizer_id)
  or public.current_user_owns_merchant(merchant_id)
) with check (
  public.is_admin()
  or public.current_user_owns_organizer(organizer_id)
  or public.current_user_owns_merchant(merchant_id)
);

create policy events_delete_admin on public.events
for delete using (public.is_admin());

create policy offers_public_active_read on public.offers
for select using (
  (
    approval_status = 'approved'
    and (start_date is null or start_date <= now())
    and (expiry_date is null or expiry_date >= now())
  )
  or public.is_admin()
  or public.current_user_owns_merchant(merchant_id)
);

create policy offers_insert_merchant_owner_or_admin on public.offers
for insert with check (public.is_admin() or public.current_user_owns_merchant(merchant_id));

create policy offers_update_merchant_owner_or_admin on public.offers
for update using (public.is_admin() or public.current_user_owns_merchant(merchant_id))
with check (public.is_admin() or public.current_user_owns_merchant(merchant_id));

create policy offers_delete_admin on public.offers
for delete using (public.is_admin());

create policy articles_public_published_read on public.articles
for select using (
  (published_at is not null and published_at <= now())
  or public.is_admin()
  or author_id = auth.uid()
);

create policy articles_admin_write on public.articles
for all using (public.is_admin()) with check (public.is_admin());

create policy article_merchants_read_published_article on public.article_merchants
for select using (
  public.is_admin()
  or exists (
    select 1
    from public.articles a
    where a.id = article_merchants.article_id
      and a.published_at is not null
      and a.published_at <= now()
  )
);

create policy article_merchants_admin_write on public.article_merchants
for all using (public.is_admin()) with check (public.is_admin());

create policy article_events_read_published_article on public.article_events
for select using (
  public.is_admin()
  or exists (
    select 1
    from public.articles a
    where a.id = article_events.article_id
      and a.published_at is not null
      and a.published_at <= now()
  )
);

create policy article_events_admin_write on public.article_events
for all using (public.is_admin()) with check (public.is_admin());

create policy article_tags_read_published_article on public.article_tags
for select using (
  public.is_admin()
  or exists (
    select 1
    from public.articles a
    where a.id = article_tags.article_id
      and a.published_at is not null
      and a.published_at <= now()
  )
);

create policy article_tags_admin_write on public.article_tags
for all using (public.is_admin()) with check (public.is_admin());

create policy magazine_editions_public_published_read on public.magazine_editions
for select using (published_at is not null and published_at <= now() or public.is_admin());

create policy magazine_editions_admin_write on public.magazine_editions
for all using (public.is_admin()) with check (public.is_admin());

create policy ads_public_active_read on public.ads
for select using (
  (
    is_active
    and (start_date is null or start_date <= now())
    and (end_date is null or end_date >= now())
  )
  or public.is_admin()
);

create policy ads_admin_write on public.ads
for all using (public.is_admin()) with check (public.is_admin());

create policy newsletter_insert_anyone on public.newsletter_subscriptions
for insert with check (status = 'subscribed');

create policy newsletter_select_owner_or_admin on public.newsletter_subscriptions
for select using (user_id = auth.uid() or public.is_admin());

create policy newsletter_update_owner_or_admin on public.newsletter_subscriptions
for update using (user_id = auth.uid() or public.is_admin())
with check (user_id = auth.uid() or public.is_admin());

create policy newsletter_delete_admin on public.newsletter_subscriptions
for delete using (public.is_admin());

create policy interaction_events_insert_anyone on public.interaction_events
for insert with check (user_id is null or user_id = auth.uid() or public.is_admin());

create policy interaction_events_select_admin on public.interaction_events
for select using (public.is_admin());

create policy interaction_events_update_admin on public.interaction_events
for update using (public.is_admin()) with check (public.is_admin());

create policy interaction_events_delete_admin on public.interaction_events
for delete using (public.is_admin());

create policy search_events_insert_anyone on public.search_events
for insert with check (user_id is null or user_id = auth.uid() or public.is_admin());

create policy search_events_select_admin on public.search_events
for select using (public.is_admin());

create policy search_events_update_admin on public.search_events
for update using (public.is_admin()) with check (public.is_admin());

create policy search_events_delete_admin on public.search_events
for delete using (public.is_admin());

create policy import_jobs_admin_all on public.import_jobs
for all using (public.is_admin()) with check (public.is_admin());

create policy import_job_rows_admin_all on public.import_job_rows
for all using (public.is_admin()) with check (public.is_admin());

create policy audit_logs_admin_all on public.audit_logs
for all using (public.is_admin()) with check (public.is_admin());

create policy ai_jobs_admin_all on public.ai_jobs
for all using (public.is_admin()) with check (public.is_admin());
