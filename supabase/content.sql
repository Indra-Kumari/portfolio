-- Lets the dashboard edit profile, experience, skills and contact details.
-- Run after schema.sql: SQL Editor > New query > Run. Safe to run again.
create table if not exists public.site_content (
  id         int primary key default 1 check (id = 1),
  data       jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

grant select on public.site_content to anon, authenticated;
grant insert, update on public.site_content to authenticated;

alter table public.site_content enable row level security;

drop policy if exists "Anyone can read site content" on public.site_content;
create policy "Anyone can read site content" on public.site_content
  for select to anon, authenticated using (true);

drop policy if exists "Admin can add site content" on public.site_content;
create policy "Admin can add site content" on public.site_content
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Admin can change site content" on public.site_content;
create policy "Admin can change site content" on public.site_content
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
