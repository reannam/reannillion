-- Generated from q3-answers.txt by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 3
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('Belfast', array['Belfast City'], 10, 'duh'),
    ('Dublin', array['Dublin City'], 10, null),
    ('Derry', array['Londonderry', 'Derry Londonderry'], 30, null),
    ('London', array['London City'], 30, null),
    ('Gdansk', array[]::text[], 60, null),
    ('Berlin', array[]::text[], 30, null),
    ('Krakow', array['Cracow'], 30, null),
    ('Los Angeles', array['Hollywood', 'LA', 'L.A.', 'City of Angels', 'LosAngeles'], 30, null),
    ('San Diego', array['SanDiego'], 60, null),
    ('Madrid', array[]::text[], 85, null),
    ('Barcelona', array[]::text[], 85, null),
    ('Edinburgh', array['Edinborough', 'Edinburg'], 30, null),
    ('Prague', array['Praha'], 30, null),
    ('Cork', array[]::text[], 60, null),
    ('Vienna', array['Wien'], 30, null),
    ('Florence', array['Firenze'], 30, null),
    ('Pisa', array[]::text[], 60, null),
    ('Williams', array[]::text[], 85, null),
    ('Yosemite', array['fish town', 'Yosemite Village', 'Yosemite National Park'], 60, null),
    ('San francisco', array['SF', 'San Fran', 'Frisco', 'Sanfrancisco'], 60, null),
    ('Orlando', array[]::text[], 60, null),
    ('Gdynia', array[]::text[], 100, null),
    ('Manchester', array[]::text[], 30, null),
    ('Sheffield', array[]::text[], 30, null),
    ('Amsterdam', array[]::text[], 30, null),
    ('Rotterdam', array[]::text[], 60, null),
    ('Wroclaw', array['Wrocław', 'Breslau'], 85, null),
    ('Charlotte', array[]::text[], 85, 'I''ve been at the airport...'),
    ('Philadelphia', array['Philly'], 85, 'I''ve been at the airport...'),
    ('Seattle', array[]::text[], 85, 'I''ve been at the airport...'),
    ('Manteca', array[]::text[], 85, 'I was in the Bass Pro shop here'),
    ('Monterey', array[]::text[], 60, null),
    ('Thousand Oaks', array['ThousandOaks'], 85, 'Shopping only...'),
    ('Burbank', array[]::text[], 60, 'Where I stayed to see LA'),
    ('Grand canyon', array['Grand Canyon Village', 'Grand Canyon National Park', 'Grandcanyon'], 60, 'If that counts as a city'),
    ('Las Vegas', array['Vegas', 'LasVegas'], 30, 'least favourite on the list'),
    ('Leeds', array[]::text[], 85, 'I''ve been at the airport...'),
    ('Galway', array[]::text[], 30, 'I think I''ve been here?'),
    ('Armagh', array[]::text[], 10, null),
    ('Lisburn', array[]::text[], 30, 'did you know this was a city?'),
    ('Newry', array[]::text[], 10, null)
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
