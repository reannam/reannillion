-- Generated from q5-answers by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 5
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('pasta', array['pastas'], 10, null),
    ('sushi', array[]::text[], 10, null),
    ('tacos', array['taco'], 10, null),
    ('chips', array['chip shop chips'], 10, null),
    ('pizza', array['pizzas'], 10, null),
    ('chicken burger', array['chicken burgers', 'chickenburger'], 10, null),
    ('paella', array[]::text[], 30, null),
    ('stir fry', array['stirfry'], 30, null),
    ('spaghetti bolognese', array['spag bol', 'spaghetti bolognaise', 'bolognese', 'spaghettibolognese'], 30, null),
    ('arrabiata', array['arrabbiata', 'pasta arrabbiata', 'pasta arrabiata'], 30, null),
    ('katsu', array['katsu curry', 'chicken katsu', 'chicken katsu curry'], 30, null),
    ('chicken tikka', array['tikka', 'chicken tikka masala', 'chickentikka'], 30, null),
    ('chow mein', array['chowmein'], 30, null),
    ('salt and pepper chicken', array['salt n pepper chicken', 'salt and chilli chicken', 'salt and chili chicken', 'saltandpepperchicken'], 30, null),
    ('egg fried rice', array['fried rice', 'eggfriedrice'], 30, null),
    ('mac and cheese', array['macaroni cheese', 'macaroni and cheese', 'mac n cheese', 'macandcheese'], 30, null),
    ('pasta bake', array['baked pasta', 'pastabake'], 30, null),
    ('garlic bread', array['garlicbread'], 30, null),
    ('fajitas', array['fajita'], 30, null),
    ('toasties', array['toastie', 'toasted sandwich', 'toasted sandwiches'], 30, null),
    ('wraps', array['wrap'], 30, null),
    ('pesto pasta', array['pasta pesto', 'pestopasta'], 30, null),
    ('onigiri', array['rice ball', 'rice balls', 'Japanese rice ball', 'Japanese rice balls'], 60, null),
    ('quesadillas', array['quesadilla'], 60, null),
    ('ramen', array['ramen noodles'], 60, null),
    ('pho', array['Vietnamese noodle soup'], 60, null),
    ('butter chicken', array['murgh makhani', 'butterchicken'], 60, null),
    ('chicken korma', array['korma', 'chickenkorma'], 60, null),
    ('gyoza', array['gyozas', 'Japanese dumplings'], 60, null),
    ('taco chicken pasta', array['chicken taco pasta', 'taco pasta', 'tacochickenpasta'], 60, 'my favourite homemade meal!'),
    ('chicken kievs', array['chicken kiev', 'chicken kyiv', 'chicken kyivs', 'chickenkievs'], 60, null),
    ('tortelloni', array['tortellini'], 60, null),
    ('gnocchi', array[]::text[], 60, null),
    ('tapas', array[]::text[], 60, null),
    ('seafood linguine', array['seafood pasta', 'seafoodlinguine'], 85, null),
    ('pad thai', array['padthai'], 85, null),
    ('chilli con carne', array['chili con carne', 'chilli', 'chili', 'chilliconcarne'], 85, null),
    ('chop suey', array['chopsuey'], 85, null),
    ('udon noodles', array['udon', 'udonnoodles'], 85, null),
    ('chicken biryani', array['biryani', 'chickenbiryani'], 85, null),
    ('tuscan chicken', array['tuscanchicken'], 85, null),
    ('girl dinner', array['picky bits', 'picky tea', 'picky plate', 'girldinner'], 85, null),
    ('enchiladas', array['enchilada'], 100, 'my favourite!')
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
