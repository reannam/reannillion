-- Reannillion baseline schema.
-- Forkers can change the slug, title, intro, play date, and question seed below
-- before running this file in a fresh Supabase project.

create extension if not exists "pgcrypto";

create table if not exists public.game_days (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  intro text not null,
  play_date date,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  game_day_id uuid not null references public.game_days(id) on delete cascade,
  position smallint not null check (position between 1 and 7),
  prompt text not null,
  category text,
  unique (game_day_id, position)
);

create table if not exists public.answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references public.questions(id) on delete cascade,
  canonical_answer text not null,
  aliases text[] not null default '{}',
  rarity_score smallint not null check (rarity_score in (10, 15, 30, 60, 85, 100)),
  fun_fact text,
  unique (question_id, canonical_answer)
);

create table if not exists public.leaderboard_entries (
  id uuid primary key default gen_random_uuid(),
  game_day_id uuid not null references public.game_days(id) on delete cascade,
  nickname text not null check (char_length(trim(nickname)) between 1 and 24),
  score smallint not null check (score between 0 and 700),
  created_at timestamptz not null default now()
);

create index if not exists leaderboard_entries_game_score_idx
  on public.leaderboard_entries (game_day_id, score desc, created_at asc);

alter table public.answers
  add column if not exists fun_fact text;

alter table public.game_days enable row level security;
alter table public.questions enable row level security;
alter table public.answers enable row level security;
alter table public.leaderboard_entries enable row level security;

-- Keep every answer on one of Reannillion's six exact rarity levels. This
-- also upgrades databases created with an older free-form 1–100 score.
update public.answers
set rarity_score = case
  when rarity_score <= 12 then 10
  when rarity_score <= 22 then 15
  when rarity_score <= 45 then 30
  when rarity_score <= 72 then 60
  when rarity_score <= 92 then 85
  else 100
end
where rarity_score not in (10, 15, 30, 60, 85, 100);

alter table public.answers drop constraint if exists answers_rarity_score_check;
alter table public.answers
  add constraint answers_rarity_score_check
  check (rarity_score in (10, 15, 30, 60, 85, 100));

-- There are deliberately no public policies. The service-role key is used only
-- by server-side API routes, so accepted answers never ship to the browser.

insert into public.game_days (slug, title, intro, play_date, published)
values (
  'reannillion-2026',
  'Reannillion',
  'Seven questions about Reanna. The rarer your answer, the better the raccoon snack haul.',
  '2026-12-22',
  true
)
on conflict (slug) do update set
  title = excluded.title,
  intro = excluded.intro,
  play_date = excluded.play_date,
  published = excluded.published;

with selected_game as (
  select id from public.game_days where slug = 'reannillion-2026'
)
insert into public.questions (game_day_id, position, prompt, category)
select selected_game.id, question.position, question.prompt, question.category
from selected_game
cross join (values
  (1, 'What is an animal that Reanna has ever called her favourite animal?', 'Creature feature'),
  (2, 'Name a song in Reanna’s Spotify Wrapped 2026.', 'Soundtrack'),
  (3, 'Name a city Reanna has visited.', 'Coordinates'),
  (4, 'Name an app on Reanna''s phone.', 'Pocket apps'),
  (5, 'Name a dinner food Reanna enjoys.', 'Snack stash'),
  (6, 'Name a hobby or phase Reanna has had.', 'Reanna lore'),
  (7, 'Name a toy Reanna had as a child.', 'Toy box')
) as question(position, prompt, category)
on conflict (game_day_id, position) do update set
  prompt = excluded.prompt,
  category = excluded.category;

-- Add your accepted answers in the Supabase Table Editor, or use this pattern:
--
-- insert into public.answers (question_id, canonical_answer, aliases, rarity_score, fun_fact)
-- select q.id, 'Red panda', array['red pandas', 'panda'], 85,
--   'Reanna once made this her lock-screen wallpaper.'
-- from public.questions q
-- join public.game_days g on g.id = q.game_day_id
-- where g.slug = 'reannillion-2026' and q.position = 1;
