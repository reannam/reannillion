-- Generated from q1.txt by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 1
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('Raccoon', array['raccoons', 'trash panda', 'trash pandas'], 10, 'Well duh'),
    ('Shoebill', array['shoebills', 'shoebill stork', 'shoebill storks'], 15, 'These actually freak me out but I knew you''d say this...'),
    ('Toucan', array['toucans', 'toucan bird', 'toucan birds'], 85, 'My favourite bird! They''re so pretty!'),
    ('American Woodcock', array['woodcock', 'meep bird', 'American woodcocks', 'woodcocks', 'timberdoodle', 'timberdoodles', 'AmericanWoodcock'], 60, 'A phase in 2024 that led to me hungover in Ulster Museum sending a photo of a taxidermy to everyone that cared.'),
    ('Frog', array['frogs', 'frog bear', 'Build-A-Bear frog'], 30, 'The build a bear I got for my 18th birthday'),
    ('Red panda', array['red pandas', 'red panda bear', 'red panda bears', 'Redpanda'], 30, null),
    ('Brown bears', array['bears', 'bear', 'brown bear', 'grizzly bear', 'grizzly bears', 'Brownbears'], 30, 'If I could hug any animal...'),
    ('Panda', array['pandas'], 30, null),
    ('Lamb', array['lambs', 'sheep', 'baby sheep'], 10, 'My childhood teddy!'),
    ('Llama', array['llamas', 'alpaca', 'alpacas', 'lama', 'lamas'], 60, 'I was very excited when they were added to Minecraft'),
    ('Quokka', array['quokkas', 'quoka'], 85, null),
    ('Porcupine', array['porcupines', 'porcupin', 'porcupins'], 85, null),
    ('Anteater', array['anteaters', 'ant eater', 'ant eaters'], 60, null),
    ('Dog', array['dogs'], 10, null),
    ('Groundhog', array['groundhogs', 'ground hog', 'ground hogs', 'woodchuck', 'woodchucks'], 30, null),
    ('Chow Chow', array['chow', 'chow chows', 'chow chow dog', 'chow chow dogs', 'ChowChow'], 30, null),
    ('St Bernard', array['bernard', 'Saint bernard', 'saint bernards', 'St Bernard dog', 'St Bernards', 'Saint Bernard dog', 'Saint Bernard dogs', 'StBernard'], 60, null),
    ('Gerbil', array['gerbils'], 60, 'I really wanted a pet gerbil for passing the 11+'),
    ('Samoyed', array['samoyeds', 'Samoyed dog', 'Samoyed dogs', 'Sammie', 'Sammies'], 60, null),
    ('Stick insect', array['stick bugs', 'stick bug', 'stick insects', 'walking stick', 'walking sticks', 'Stickinsect'], 60, 'I love watching them dance'),
    ('Nasua', array['nasuas', 'coati', 'coatis', 'coatimundi', 'coatimundis'], 100, null)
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
