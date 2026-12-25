-- Run this whole file once in Supabase: SQL Editor > New query > Run.
-- It is safe to run again.

-- 1. Who is the admin. RLS is on with no policies, so the API cannot read or change it.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;

-- Allow only one admin row.
create unique index if not exists admins_only_one on public.admins ((true));

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

-- 2. Projects table
create table if not exists public.projects (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text not null,
  image_url   text,
  tech_tags   text[] not null default '{}',
  live_url    text,
  github_url  text,
  featured    boolean not null default false,
  created_at  timestamptz not null default now()
);

create index if not exists projects_created_at_idx on public.projects (created_at desc);

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

-- 3. Row Level Security: everyone reads, only the admin writes
alter table public.projects enable row level security;

drop policy if exists "Anyone can read projects" on public.projects;
create policy "Anyone can read projects" on public.projects
  for select to anon, authenticated using (true);

drop policy if exists "Admin can insert projects" on public.projects;
create policy "Admin can insert projects" on public.projects
  for insert to authenticated with check ((select public.is_admin()));

drop policy if exists "Admin can update projects" on public.projects;
create policy "Admin can update projects" on public.projects
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

drop policy if exists "Admin can delete projects" on public.projects;
create policy "Admin can delete projects" on public.projects
  for delete to authenticated using ((select public.is_admin()));

-- 4. Storage: public bucket, admin-only uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('project-images', 'project-images', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Public buckets serve files by URL without a select policy.
-- This one lets the admin look files up so they can be deleted.
drop policy if exists "Admin can view project images" on storage.objects;
create policy "Admin can view project images" on storage.objects
  for select to authenticated
  using (bucket_id = 'project-images' and (select public.is_admin()));

drop policy if exists "Admin can upload project images" on storage.objects;
create policy "Admin can upload project images" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'project-images' and (select public.is_admin()));

drop policy if exists "Admin can update project images" on storage.objects;
create policy "Admin can update project images" on storage.objects
  for update to authenticated
  using (bucket_id = 'project-images' and (select public.is_admin()))
  with check (bucket_id = 'project-images' and (select public.is_admin()));

drop policy if exists "Admin can delete project images" on storage.objects;
create policy "Admin can delete project images" on storage.objects
  for delete to authenticated
  using (bucket_id = 'project-images' and (select public.is_admin()));
