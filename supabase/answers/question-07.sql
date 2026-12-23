-- Generated from q7-answers by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 7
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('lego', array['legos', 'Lego bricks'], 10, null),
    ('barbie', array['barbies', 'Barbie dolls'], 10, null),
    ('play dough', array['Play-Doh', 'playdough'], 10, null),
    ('dolls', array['doll'], 10, null),
    ('teddies', array['teddy', 'teddy bear', 'teddy bears', 'stuffed animals'], 10, null),
    ('hula hoop', array['hula hoops', 'hulahoop'], 10, null),
    ('skipping rope', array['jump rope', 'skipping ropes', 'skippingrope'], 10, null),
    ('bike', array['bicycle', 'bikes'], 10, null),
    ('scooter', array['scooters'], 10, null),
    ('toy kitchen', array['play kitchen', 'kids kitchen', 'toykitchen'], 10, null),
    ('baby doll', array['baby dolls', 'babydoll'], 10, null),
    ('dolls house', array['doll house', 'dollhouse', 'doll houses', 'dollshouse'], 10, null),
    ('ds', array['Nintendo DS', 'NDS'], 30, null),
    ('bratz', array['Bratz dolls', 'Bratz doll'], 30, null),
    ('loom bands', array['rainbow loom', 'loom band', 'loombands'], 30, null),
    ('xbox one', array['Xbox 1', 'Xbox', 'xboxone'], 30, 'I''ve had the same one since I was 9!'),
    ('aquabeads', array['Aqua Beads', 'Aquabead'], 30, null),
    ('hama beads', array['Hama bead', 'Perler beads', 'hamabeads'], 30, null),
    ('aqua doodle', array['Aquadoodle'], 30, null),
    ('beanie boos', array['Beanie Boo', 'Beanie Boos toys', 'beanieboos'], 30, null),
    ('my little pony', array['MLP', 'My Little Ponies', 'mylittlepony'], 30, null),
    ('toy iron', array['play iron', 'toyiron'], 30, null),
    ('guess who', array['Guess Who game', 'guesswho'], 30, null),
    ('slap bands', array['slap band', 'slap bracelets', 'slap bracelet', 'slapbands'], 30, null),
    ('build a bear', array['Build a Bear teddy', 'buildabear'], 30, null),
    ('dress up', array['dressing up', 'dress-up clothes', 'dressup'], 30, null),
    ('rubix cube', array['Rubik''s Cube', 'Rubik Cube', 'rubixcube'], 30, 'I''ve never solved it though'),
    ('toy tea set', array['play tea set', 'tea set', 'toyteaset'], 30, 'unsurprisingly'),
    ('easel', array[]::text[], 30, null),
    ('wii', array['Nintendo Wii'], 30, null),
    ('lamb', array['lamb teddy', 'lamb soft toy', 'toy lamb'], 30, null),
    ('puppy in my pocket', array['Puppies in My Pocket', 'Puppy in My Pocket toys', 'puppyinmypocket'], 60, null),
    ('polly pocket', array['Polly Pockets', 'Polly Pocket toys', 'pollypocket'], 60, null),
    ('silly bandz', array['Silly Bands', 'Silly Band', 'SillyBandz'], 60, null),
    ('zhu zhu pets', array['ZhuZhu Pets', 'Zuzu Pets', 'Zhu Zhu hamster', 'zhuzhupets'], 60, null),
    ('furby', array['Furbies', 'Furbys'], 60, null),
    ('skylanders', array['Skylander figures', 'Skylanders figures'], 60, null),
    ('bop it', array['BopIt'], 60, null),
    ('tsum tsum', array['Tsum Tsums', 'Disney Tsum Tsum', 'tsumtsum'], 60, null),
    ('fliker', array['Flicker', 'Yvolution Fliker'], 60, null),
    ('psp', array['PlayStation Portable', 'Sony PSP'], 60, null),
    ('dsi', array['Nintendo DSi', 'DSi console'], 60, null),
    ('spirograph', array['Spirograph set'], 60, null),
    ('lava lamp', array['lava lamps', 'lavalamp'], 60, null),
    ('buckaroo', array['Buckaroo game'], 60, null),
    ('kerplunk', array['Ker Plunk', 'Kerplunk game'], 60, null),
    ('candy floss maker', array['cotton candy maker', 'candyfloss maker', 'candyflossmaker'], 60, null),
    ('littlest pet shop', array['LPS', 'Littlest Pet Shop toys', 'littlestpetshop'], 85, null),
    ('harumika', array[]::text[], 85, null),
    ('pixel chix', array['Pixel Chicks', 'PixelChix'], 85, null),
    ('toy post office', array['play post office', 'toypostoffice'], 85, 'random?'),
    ('sticker maker', array['sticker machine', 'stickermaker'], 85, null),
    ('moshi monsters figurines', array['Moshi Monsters figures', 'Moshi Monsters toys', 'moshlings', 'Moshi figures', 'moshimonstersfigurines'], 100, null)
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
