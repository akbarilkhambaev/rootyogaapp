-- ─── Root Yoga — Initial Database Schema ───────────────────────────────────
-- Run in Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ─── Profiles ─────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id                      uuid references auth.users on delete cascade primary key,
  email                   text not null,
  full_name               text,
  avatar_url              text,
  subscription_status     text check (subscription_status in ('free', 'monthly', 'annual')) default 'free',
  streak_days             integer not null default 0,
  total_practice_minutes  integer not null default 0,
  created_at              timestamptz not null default now(),
  updated_at              timestamptz not null default now()
);

-- Auto-create profile on sign-up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─── Practices ────────────────────────────────────────────────────────────────
create table if not exists public.practices (
  id                uuid primary key default uuid_generate_v4(),
  title             text not null,
  description       text,
  category          text not null check (category in ('Hatha','Vinyasa','Power','Restorative','Yin','Prenatal','Meditation')),
  level             text not null check (level in ('Foundation','Intermediate','Advanced','All Levels')),
  duration_minutes  integer not null,
  instructor        text not null,
  rating            numeric(3,2) default 0,
  review_count      integer default 0,
  video_url         text,
  thumbnail_url     text not null,
  tags              text[] default '{}',
  is_published      boolean not null default false,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- ─── User Practice Progress ────────────────────────────────────────────────────
create table if not exists public.practice_progress (
  id           uuid primary key default uuid_generate_v4(),
  user_id      uuid references public.profiles on delete cascade not null,
  practice_id  uuid references public.practices on delete cascade not null,
  progress     integer not null default 0 check (progress between 0 and 100),
  completed    boolean not null default false,
  last_watched timestamptz not null default now(),
  created_at   timestamptz not null default now(),
  unique (user_id, practice_id)
);

-- ─── Favorites ────────────────────────────────────────────────────────────────
create table if not exists public.favorites (
  id          uuid primary key default uuid_generate_v4(),
  user_id     uuid references public.profiles on delete cascade not null,
  practice_id uuid references public.practices on delete cascade not null,
  created_at  timestamptz not null default now(),
  unique (user_id, practice_id)
);

-- ─── Recipes ──────────────────────────────────────────────────────────────────
create table if not exists public.recipes (
  id                  uuid primary key default uuid_generate_v4(),
  title               text not null,
  description         text,
  prep_time_minutes   integer not null,
  difficulty          text not null check (difficulty in ('Easy','Medium','Hard')),
  category            text not null check (category in ('Smoothie','Bowl','Salad','Tea','Soup','Snack')),
  image_url           text not null,
  tags                text[] default '{}',
  is_published        boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Subscriptions ────────────────────────────────────────────────────────────
create table if not exists public.subscriptions (
  id                  uuid primary key default uuid_generate_v4(),
  user_id             uuid references public.profiles on delete cascade not null unique,
  plan                text not null check (plan in ('free','monthly','annual')),
  status              text not null check (status in ('active','cancelled','past_due','trialing')),
  current_period_end  timestamptz,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

-- ─── Row Level Security ───────────────────────────────────────────────────────
alter table public.profiles         enable row level security;
alter table public.practice_progress enable row level security;
alter table public.favorites         enable row level security;
alter table public.subscriptions     enable row level security;
alter table public.practices         enable row level security;
alter table public.recipes           enable row level security;

-- Profiles: users can read/update only their own
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Practices: published ones are public; admins manage all
create policy "Published practices are public"
  on public.practices for select using (is_published = true);

-- Recipes: published ones are public
create policy "Published recipes are public"
  on public.recipes for select using (is_published = true);

-- Progress & favorites: scoped to authed user
create policy "Users manage own progress"
  on public.practice_progress for all using (auth.uid() = user_id);
create policy "Users manage own favorites"
  on public.favorites for all using (auth.uid() = user_id);
create policy "Users manage own subscription"
  on public.subscriptions for all using (auth.uid() = user_id);

-- ─── Useful indexes ───────────────────────────────────────────────────────────
create index if not exists practices_category_idx   on public.practices (category);
create index if not exists practices_level_idx      on public.practices (level);
create index if not exists practices_published_idx  on public.practices (is_published);
create index if not exists recipes_category_idx     on public.recipes (category);
create index if not exists progress_user_idx        on public.practice_progress (user_id);
