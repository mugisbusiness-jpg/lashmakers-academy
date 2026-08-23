-- Lashmakers Academy MVP
-- Run this in the Supabase SQL editor, then set DEMO_MODE=false.

create extension if not exists pgcrypto;

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  plan text not null default 'guest' check (plan in ('guest','essential','pro','elite')),
  subscription_status text not null default 'none' check (subscription_status in ('active','trialing','past_due','canceled','none')),
  stripe_customer_id text,
  stripe_subscription_id text,
  created_at timestamptz not null default now()
);

create table if not exists public.access_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null default 'Invite',
  active boolean not null default true,
  member_id uuid references public.members(id) on delete set null,
  plan text not null default 'guest' check (plan in ('guest','essential','pro','elite')),
  max_uses int not null default 1 check (max_uses > 0),
  uses_count int not null default 0 check (uses_count >= 0),
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  description text not null default '',
  cover_url text,
  duration_minutes int not null default 30,
  required_plan text not null default 'essential' check (required_plan in ('guest','essential','pro','elite')),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text not null default '',
  position int not null default 1,
  duration_minutes int not null default 5,
  video_url text,
  preview boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  member_id uuid not null references public.members(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (member_id, lesson_id)
);

create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  room_name text not null unique,
  starts_at timestamptz not null,
  duration_minutes int not null default 60,
  required_plan text not null default 'pro' check (required_plan in ('guest','essential','pro','elite')),
  status text not null default 'scheduled' check (status in ('scheduled','live','ended')),
  mode text not null default 'classroom' check (mode in ('classroom','broadcast')),
  instructor text not null default 'Instructor',
  created_at timestamptz not null default now()
);

create table if not exists public.integration_secrets (
  integration text not null,
  key text not null,
  encrypted_value text not null,
  updated_at timestamptz not null default now(),
  primary key (integration,key)
);

-- Backend only: service-role accesses tables. Keep browser access denied.
alter table public.members enable row level security;
alter table public.access_codes enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.live_sessions enable row level security;
alter table public.integration_secrets enable row level security;
