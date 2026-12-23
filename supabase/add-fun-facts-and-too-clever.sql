-- Run this once in the Supabase SQL Editor for an existing Reannillion database.
-- It is safe to rerun.

alter table public.answers
  add column if not exists fun_fact text;

alter table public.answers
  drop constraint if exists answers_rarity_score_check;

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

alter table public.answers
  add constraint answers_rarity_score_check
  check (rarity_score in (10, 15, 30, 60, 85, 100));

-- Example: add or update question 1 answers, with fun_fact nullable.
with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 1
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('Raccoon', array['raccoons', 'trash panda'], 10, 'The obvious answer—but still the correct one.'),
    ('Red panda', array['red pandas'], 15, 'Too clever. You knew exactly what sort of answer Reanna would accept.'),
    ('Otter', array['otters', 'sea otter'], 60, null),
    ('Capybara', array['capybaras'], 85, 'Reanna once went through a serious capybara phase.'),
    ('Pangolin', array['pangolins'], 100, null)
)
insert into public.answers (
  question_id,
  canonical_answer,
  aliases,
  rarity_score,
  fun_fact
)
select
  target_question.id,
  answer_seed.canonical_answer,
  answer_seed.aliases,
  answer_seed.rarity_score,
  answer_seed.fun_fact
from target_question
cross join answer_seed
on conflict (question_id, canonical_answer)
do update set
  aliases = excluded.aliases,
  rarity_score = excluded.rarity_score,
  fun_fact = excluded.fun_fact;
