-- ============================================================
-- AthleteLink — Database Schema (Supabase / PostgreSQL)
-- Run this in the Supabase SQL Editor, then run seed_schools.sql.
-- Safe to re-run: it drops and recreates everything.
-- ============================================================

-- ---------- Clean slate (re-runnable) ----------
drop trigger if exists on_auth_user_created on auth.users;
drop table if exists public.generated_emails cascade;
drop table if exists public.crm_entries cascade;
drop table if exists public.schools cascade;
drop table if exists public.athletes cascade;
drop table if exists public.profiles cascade;
drop function if exists public.handle_new_user() cascade;
drop function if exists public.touch_updated_at() cascade;
drop type if exists public.ncaa_division cascade;
drop type if exists public.selectivity_tier cascade;
drop type if exists public.crm_status cascade;
drop type if exists public.email_kind cascade;

-- ---------- Enums ----------
create type public.ncaa_division as enum ('D1','D2','D3','NAIA');
create type public.selectivity_tier as enum
  ('elite','highly_selective','selective','moderate','accessible');
create type public.crm_status as enum
  ('not_contacted','email_sent','followed_up','coach_replied',
   'interested','offer_received','committed');
create type public.email_kind as enum ('intro','follow_up','camp_inquiry');

-- ---------- updated_at trigger function ----------
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

-- ---------- profiles (1:1 with auth.users, created on signup) ----------
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text,
  full_name   text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);
create trigger profiles_touch before update on public.profiles
  for each row execute function public.touch_updated_at();

-- ---------- Athlete recruiting profiles (1:1 with auth.users) ----------
create table public.athletes (
  id              uuid primary key references auth.users(id) on delete cascade,
  slug            text unique not null,          -- /player/<slug>
  full_name       text not null,
  grad_year       int,
  country         text,
  sport           text,
  position        text,
  height_cm       numeric(5,1),
  weight_kg       numeric(5,1),
  gpa             numeric(3,2),
  sat             int,
  act             int,
  det             int,                           -- Duolingo English Test
  bio             text,
  metrics         jsonb default '[]'::jsonb,     -- [{label, value}]
  awards          text[] default '{}',
  academic_honors text[] default '{}',
  email           text,
  phone           text,
  video_links     jsonb default '[]'::jsonb,     -- [{title, url}]
  social_links    jsonb default '[]'::jsonb,     -- [{platform, url}]
  is_public       boolean default false,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);
create index athletes_slug_idx on public.athletes (slug);
create trigger athletes_touch before update on public.athletes
  for each row execute function public.touch_updated_at();

-- ---------- Schools (shared reference data) ----------
create table public.schools (
  id              bigint generated always as identity primary key,
  slug            text unique not null,
  name            text not null,
  division        public.ncaa_division not null,
  state           text not null,
  city            text,
  acceptance_rate numeric(5,2),        -- percent
  tuition_intl    int,                 -- USD / year
  avg_gpa         numeric(3,2),
  avg_sat         int,
  selectivity     public.selectivity_tier not null,
  majors          text[] default '{}'
);
create index schools_division_idx on public.schools (division);
create index schools_state_idx on public.schools (state);

-- ---------- Recruiting CRM ----------
create table public.crm_entries (
  id              uuid primary key default gen_random_uuid(),
  athlete_id      uuid not null references auth.users(id) on delete cascade,
  school_id       bigint references public.schools(id),
  school_name     text not null,       -- denormalized so custom schools work too
  coach_name      text,
  coach_email     text,
  status          public.crm_status not null default 'not_contacted',
  email_sent_at   date,
  follow_up_at    date,
  notes           text,
  sort_order      int default 0,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);
create index crm_athlete_idx on public.crm_entries (athlete_id, status);
create trigger crm_touch before update on public.crm_entries
  for each row execute function public.touch_updated_at();

-- ---------- Generated emails (history) ----------
create table public.generated_emails (
  id          uuid primary key default gen_random_uuid(),
  athlete_id  uuid not null references auth.users(id) on delete cascade,
  crm_id      uuid references public.crm_entries(id) on delete set null,
  kind        public.email_kind not null,
  subject     text,
  body        text,
  created_at  timestamptz default now()
);
create index emails_athlete_idx on public.generated_emails (athlete_id);

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.athletes enable row level security;
alter table public.schools enable row level security;
alter table public.crm_entries enable row level security;
alter table public.generated_emails enable row level security;

-- profiles: owner only
create policy "profiles_owner_all" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- athletes: owner full access; anyone can read published profiles
create policy "athletes_owner_all" on public.athletes
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "athletes_public_read" on public.athletes
  for select using (is_public = true);

-- schools: readable by everyone (reference data)
create policy "schools_read_all" on public.schools
  for select using (true);

-- crm: owner only
create policy "crm_owner_all" on public.crm_entries
  for all using (auth.uid() = athlete_id) with check (auth.uid() = athlete_id);

-- emails: owner only
create policy "emails_owner_all" on public.generated_emails
  for all using (auth.uid() = athlete_id) with check (auth.uid() = athlete_id);

-- ---------- Create a profile row automatically on signup ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name')
  )
  on conflict (id) do nothing;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
