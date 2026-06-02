create extension if not exists "pgcrypto";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'admin' check (role in ('admin', 'editor')),
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users users
    where users.id = auth.uid()
      and users.role = 'admin'
      and users.is_active = true
  );
$$;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    'editor'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, public.users.full_name),
        updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_auth_user();

create table public.event_categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  icon text,
  color text,
  sort_order integer not null default 999,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  event_category_id uuid references public.event_categories(id) on delete set null,
  slug text not null unique,
  name text not null,
  description text,
  suburb text,
  venue_name text,
  venue_address text,
  start_at timestamptz,
  end_at timestamptz,
  entered_by text,
  source text,
  tags text[] not null default '{}',
  website_url text,
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint events_end_after_start check (end_at is null or start_at is null or end_at >= start_at)
);

create table public.event_groups (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  cover_image_url text,
  starts_at timestamptz,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint event_groups_end_after_start check (ends_at is null or starts_at is null or ends_at >= starts_at)
);

create table public.event_mappings (
  id uuid primary key default gen_random_uuid(),
  event_group_id uuid not null references public.event_groups(id) on delete cascade,
  event_id uuid not null references public.events(id) on delete cascade,
  sort_order integer not null default 999,
  created_at timestamptz not null default now(),
  unique (event_group_id, event_id)
);

create index users_email_idx on public.users (lower(email));
create index users_active_role_idx on public.users (is_active, role);
create index event_categories_sort_idx on public.event_categories (is_active, sort_order, name);
create index events_category_idx on public.events (event_category_id);
create index events_status_start_idx on public.events (status, start_at);
create index events_suburb_idx on public.events (suburb);
create index events_tags_idx on public.events using gin (tags);
create index event_groups_status_start_idx on public.event_groups (status, starts_at);
create index event_mappings_group_sort_idx on public.event_mappings (event_group_id, sort_order);
create index event_mappings_event_idx on public.event_mappings (event_id);

create trigger users_set_updated_at
before update on public.users
for each row execute function public.set_updated_at();

create trigger event_categories_set_updated_at
before update on public.event_categories
for each row execute function public.set_updated_at();

create trigger events_set_updated_at
before update on public.events
for each row execute function public.set_updated_at();

create trigger event_groups_set_updated_at
before update on public.event_groups
for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.event_categories enable row level security;
alter table public.events enable row level security;
alter table public.event_groups enable row level security;
alter table public.event_mappings enable row level security;

create policy "Admins can read users"
on public.users for select
to authenticated
using (public.is_admin() or id = auth.uid());

create policy "Admins can insert users"
on public.users for insert
to authenticated
with check (public.is_admin());

create policy "Admins can update users"
on public.users for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Admins can delete users"
on public.users for delete
to authenticated
using (public.is_admin());

create policy "Public can read active categories"
on public.event_categories for select
using (is_active = true);

create policy "Admins can write categories"
on public.event_categories for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public can read published events"
on public.events for select
using (status = 'published');

create policy "Admins can write events"
on public.events for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public can read published groups"
on public.event_groups for select
using (status = 'published');

create policy "Admins can write groups"
on public.event_groups for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

create policy "Public can read mappings for published records"
on public.event_mappings for select
using (
  exists (
    select 1 from public.event_groups g
    where g.id = event_mappings.event_group_id and g.status = 'published'
  )
  and exists (
    select 1 from public.events e
    where e.id = event_mappings.event_id and e.status = 'published'
  )
);

create policy "Admins can write mappings"
on public.event_mappings for all
to authenticated
using (public.is_admin())
with check (public.is_admin());
