/*
# Editable site content, image slots, promo/news, and admin accounts

1. New Tables
- `site_content` — editable text per site section. `key` (text PK), `value` (text), `updated_at`.
- `site_images` — image slots admins can upload/replace. `slot` (text PK), `image_url` (text), `updated_at`.
- `promos` — promo & news entries. `id` (uuid PK), `title`, `body`, `image_url`, `promo_date`, `active`, timestamps.
- `admins` — which signed-in user may edit the site. `user_id` (uuid PK, default auth.uid()), `created_at`.
2. Functions
- `public.is_admin()` — security definer; true when the caller's admin row exists (via admins table check through auth.uid()).
- `public.has_admin()` — security definer; true when any admin account exists (used to offer first-time admin setup).
- `public.try_claim_admin()` — security definer; inserts the caller as the first admin only when no admin exists; otherwise reports whether the caller already is admin.
3. Storage
- Public bucket `site-media` for uploaded images.
- Public read on that bucket; upload/update/delete restricted to admins.
4. Security
- RLS enabled on all four tables.
- anon + authenticated can READ site_content, site_images, promos (public website data).
- Only admins (rows in `admins`) can INSERT/UPDATE/DELETE content, images, and promos.
- admins rows readable only by the admin themself.
- Grants scoped to the verbs each role actually uses.
*/

create extension if not exists pgcrypto;

create table if not exists public.site_content (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.site_images (
  slot text primary key,
  image_url text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.promos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null default '',
  image_url text not null default '',
  promo_date date,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admins (
  user_id uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.site_content enable row level security;
alter table public.site_images enable row level security;
alter table public.promos enable row level security;
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select auth.uid() is not null and exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

create or replace function public.has_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins);
$$;

create or replace function public.try_claim_admin()
returns boolean
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  admin_count int;
begin
  if auth.uid() is null then
    return false;
  end if;

  select count(*) into admin_count from public.admins;

  if admin_count = 0 then
    insert into public.admins (user_id) values (auth.uid())
    on conflict (user_id) do nothing;
    return true;
  end if;

  return exists (select 1 from public.admins where user_id = auth.uid());
end;
$$;

revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.has_admin() from public, anon;
revoke execute on function public.try_claim_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.has_admin() to anon, authenticated;
grant execute on function public.try_claim_admin() to authenticated;

-- site_content policies
drop policy if exists "Public read site content" on public.site_content;
create policy "Public read site content"
on public.site_content for select
to anon, authenticated
using (true);

drop policy if exists "Admin insert site content" on public.site_content;
create policy "Admin insert site content"
on public.site_content for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Admin update site content" on public.site_content;
create policy "Admin update site content"
on public.site_content for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admin delete site content" on public.site_content;
create policy "Admin delete site content"
on public.site_content for delete
to authenticated
using (public.is_admin());

-- site_images policies
drop policy if exists "Public read site images" on public.site_images;
create policy "Public read site images"
on public.site_images for select
to anon, authenticated
using (true);

drop policy if exists "Admin insert site images" on public.site_images;
create policy "Admin insert site images"
on public.site_images for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Admin update site images" on public.site_images;
create policy "Admin update site images"
on public.site_images for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admin delete site images" on public.site_images;
create policy "Admin delete site images"
on public.site_images for delete
to authenticated
using (public.is_admin());

-- promos policies
drop policy if exists "Public read promos" on public.promos;
create policy "Public read promos"
on public.promos for select
to anon, authenticated
using (true);

drop policy if exists "Admin insert promos" on public.promos;
create policy "Admin insert promos"
on public.promos for insert
to authenticated
with check (public.is_admin());

drop policy if exists "Admin update promos" on public.promos;
create policy "Admin update promos"
on public.promos for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

drop policy if exists "Admin delete promos" on public.promos;
create policy "Admin delete promos"
on public.promos for delete
to authenticated
using (public.is_admin());

-- admins policies
drop policy if exists "Admin reads own admin row" on public.admins;
create policy "Admin reads own admin row"
on public.admins for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "First user claims admin" on public.admins;
create policy "First user claims admin"
on public.admins for insert
to authenticated
with check (public.try_claim_admin());

grant select on public.site_content, public.site_images, public.promos to anon, authenticated;
grant insert, update, delete on public.site_content, public.site_images, public.promos to authenticated;
grant select on public.admins to authenticated;
grant insert on public.admins to authenticated;

-- Public storage bucket for uploaded images
insert into storage.buckets (id, name, public)
values ('site-media', 'site-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read site media" on storage.objects;
create policy "Public read site media"
on storage.objects for select
using (bucket_id = 'site-media');

drop policy if exists "Admin upload site media" on storage.objects;
create policy "Admin upload site media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admin update site media" on storage.objects;
create policy "Admin update site media"
on storage.objects for update
to authenticated
using (bucket_id = 'site-media' and public.is_admin());

drop policy if exists "Admin delete site media" on storage.objects;
create policy "Admin delete site media"
on storage.objects for delete
to authenticated
using (bucket_id = 'site-media' and public.is_admin());
