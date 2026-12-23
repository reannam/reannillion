-- Run this in the Supabase SQL Editor for an existing Reannillion database.
-- It is safe to rerun.

create table if not exists public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  game_day_id uuid not null references public.game_days(id) on delete cascade,
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  score smallint not null check (score between 0 and 700),
  created_at timestamptz not null default now()
);

create index if not exists leaderboard_entries_game_score_idx
  on public.leaderboard_entries (game_day_id, score desc, created_at asc);

alter table public.leaderboard_entries enable row level security;

-- Deliberately no public policy: the server-only leaderboard route uses the
-- Supabase secret key, matching the private questions/answers architecture.
