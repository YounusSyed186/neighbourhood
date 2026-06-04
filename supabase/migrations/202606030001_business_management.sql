create table if not exists public.suburbs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  state text not null,
  postcode text,
  latitude numeric(10,8),
  longitude numeric(11,8),
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,
  color text,
  sort_order integer not null default 999,
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_subcategories (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.business_categories(id) on delete cascade,
  slug text not null unique,
  name text not null,
  description text,
  sort_order integer not null default 999,
  is_active boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  business_name text not null,
  category_id uuid not null references public.business_categories(id) on delete restrict,
  subcategory_id uuid references public.business_subcategories(id) on delete set null,
  suburb_id uuid references public.suburbs(id) on delete set null,
  contact_name text,
  mobile text,
  email text,
  website_url text,
  facebook_url text,
  instagram_url text,
  linkedin_url text,
  address_line_1 text,
  address_line_2 text,
  description text,
  logo_url text,
  cover_image_url text,
  tags text[] not null default '{}',
  sponsor boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.business_event_mappings (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  sort_order integer not null default 999,
  created_by uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (business_id, event_id)
);

alter table public.events
add column if not exists suburb_id uuid references public.suburbs(id) on delete set null;

alter table public.events
alter column entered_by set default 'NVAdmin';

update public.events
set entered_by = 'NVAdmin'
where entered_by is null or btrim(entered_by) = '';

insert into public.suburbs (slug, name, state)
select distinct
  regexp_replace(lower(btrim(events.suburb)), '[^a-z0-9]+', '-', 'g') as slug,
  btrim(events.suburb) as name,
  'NSW' as state
from public.events
where events.suburb is not null
  and btrim(events.suburb) <> ''
on conflict (slug) do nothing;

update public.events
set suburb_id = suburbs.id
from public.suburbs suburbs
where public.events.suburb_id is null
  and public.events.suburb is not null
  and btrim(public.events.suburb) <> ''
  and suburbs.slug = regexp_replace(lower(btrim(public.events.suburb)), '[^a-z0-9]+', '-', 'g');

create index if not exists suburbs_active_name_idx on public.suburbs (is_active, name);
create index if not exists suburbs_slug_idx on public.suburbs (slug);
create index if not exists business_categories_sort_idx on public.business_categories (is_active, sort_order, name);
create index if not exists business_subcategories_category_sort_idx on public.business_subcategories (category_id, is_active, sort_order, name);
create index if not exists businesses_category_idx on public.businesses (category_id);
create index if not exists businesses_subcategory_idx on public.businesses (subcategory_id);
create index if not exists businesses_suburb_idx on public.businesses (suburb_id);
create index if not exists businesses_status_name_idx on public.businesses (status, business_name);
create index if not exists businesses_tags_idx on public.businesses using gin (tags);
create index if not exists business_event_mappings_business_sort_idx on public.business_event_mappings (business_id, sort_order);
create index if not exists business_event_mappings_event_sort_idx on public.business_event_mappings (event_id, sort_order);
create index if not exists events_suburb_id_idx on public.events (suburb_id);

drop trigger if exists suburbs_set_updated_at on public.suburbs;
create trigger suburbs_set_updated_at
before update on public.suburbs
for each row execute function public.set_updated_at();

drop trigger if exists business_categories_set_updated_at on public.business_categories;
create trigger business_categories_set_updated_at
before update on public.business_categories
for each row execute function public.set_updated_at();

drop trigger if exists business_subcategories_set_updated_at on public.business_subcategories;
create trigger business_subcategories_set_updated_at
before update on public.business_subcategories
for each row execute function public.set_updated_at();

drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at
before update on public.businesses
for each row execute function public.set_updated_at();

alter table public.suburbs enable row level security;
alter table public.business_categories enable row level security;
alter table public.business_subcategories enable row level security;
alter table public.businesses enable row level security;
alter table public.business_event_mappings enable row level security;

drop policy if exists "Public can read active suburbs" on public.suburbs;
create policy "Public can read active suburbs"
on public.suburbs for select
using (is_active = true);

drop policy if exists "Admins can write suburbs" on public.suburbs;
create policy "Admins can write suburbs"
on public.suburbs for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read active business categories" on public.business_categories;
create policy "Public can read active business categories"
on public.business_categories for select
using (is_active = true);

drop policy if exists "Admins can write business categories" on public.business_categories;
create policy "Admins can write business categories"
on public.business_categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read active business subcategories" on public.business_subcategories;
create policy "Public can read active business subcategories"
on public.business_subcategories for select
using (
  is_active = true
  and exists (
    select 1 from public.business_categories category
    where category.id = business_subcategories.category_id
      and category.is_active = true
  )
);

drop policy if exists "Admins can write business subcategories" on public.business_subcategories;
create policy "Admins can write business subcategories"
on public.business_subcategories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read published businesses" on public.businesses;
create policy "Public can read published businesses"
on public.businesses for select
using (status = 'published');

drop policy if exists "Admins can write businesses" on public.businesses;
create policy "Admins can write businesses"
on public.businesses for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Public can read mappings for published business events" on public.business_event_mappings;
create policy "Public can read mappings for published business events"
on public.business_event_mappings for select
using (
  exists (
    select 1 from public.businesses business
    where business.id = business_event_mappings.business_id
      and business.status = 'published'
  )
  and exists (
    select 1 from public.events event
    where event.id = business_event_mappings.event_id
      and event.status = 'published'
  )
);

drop policy if exists "Admins can write business event mappings" on public.business_event_mappings;
create policy "Admins can write business event mappings"
on public.business_event_mappings for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
