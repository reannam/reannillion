-- Generated from q6-answers by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 6
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
    ('emo phase', array['emo', 'being emo', 'emophase'], 10, null),
    ('raccoon loving', array['loving raccoons', 'raccoon phase', 'raccoon obsession', 'raccoonloving'], 10, null),
    ('gaming', array['video games', 'video gaming', 'playing video games'], 10, null),
    ('art', array['arts and crafts'], 10, null),
    ('painting', array[]::text[], 10, null),
    ('reading', array[]::text[], 10, null),
    ('gym', array['working out', 'going to the gym'], 10, null),
    ('piano', array['playing piano'], 10, null),
    ('guitar', array['playing guitar'], 10, null),
    ('keyboard', array['playing keyboard', 'keyboardist'], 10, 'I was supposed to join a band as a keyboardist once upon a time'),
    ('yoga', array['doing yoga'], 10, null),
    ('crotchet', array['crochet', 'crocheting'], 30, null),
    ('just dance', array['JustDance'], 30, 'I know the rasputin dance off by heart'),
    ('sims', array[]::text[], 30, null),
    ('minecraft', array[]::text[], 30, null),
    ('fortnite', array[]::text[], 30, null),
    ('drawing', array[]::text[], 30, null),
    ('colouring', array[]::text[], 30, null),
    ('learning spanish', array['duolingo', 'Spanish learning', 'learning a language', 'learningspanish'], 30, null),
    ('coding', array['programming', 'software development'], 30, null),
    ('cooking', array['cookery'], 30, null),
    ('baking', array[]::text[], 30, null),
    ('choir', array['singing in choir', 'school choir'], 30, 'I was in the school choir'),
    ('sudoku', array[]::text[], 30, null),
    ('ukulele', array['uke'], 30, null),
    ('tin whistle', array['penny whistle', 'tinwhistle'], 30, null),
    ('recorder', array[]::text[], 30, null),
    ('triangle (instrument)', array['playing triangle', 'triangleinstrument'], 30, null),
    ('tarot', array[]::text[], 30, null),
    ('birth chart reading', array['birth charts', 'astrology', 'astrology charts', 'birthchartreading'], 30, 'it''s interesting?'),
    ('meditation', array[]::text[], 30, null),
    ('matcha making', array['matchamaking'], 30, null),
    ('clay modelling', array['clay modeling', 'clay sculpting', 'claymodelling'], 30, null),
    ('wattpad', array['Wattpad writing', 'writing on Wattpad'], 60, null),
    ('gaelic football', array['Gaelic', 'GAA', 'playing Gaelic football', 'gaelicfootball'], 60, null),
    ('animal crossing', array['ACNH', 'Animal Crossing New Horizons', 'animalcrossing'], 60, null),
    ('photography', array['taking photos'], 60, null),
    ('watercolour painting', array['watercolor painting', 'watercolours', 'watercolors', 'watercolourpainting'], 60, 'this started all the way back in primary school'),
    ('vinyl collecting', array['collecting vinyl', 'record collecting', 'collecting records', 'vinylcollecting'], 60, null),
    ('embroidery', array['embroidering', 'needlework'], 60, null),
    ('camogie', array['playing camogie'], 60, 'I used to play with my dad every week'),
    ('vibe coding', array['AI coding', 'coding with AI', 'vibecoding'], 60, null),
    ('jigsaw puzzles', array['jigsaws', 'doing jigsaws', 'jigsaw puzzle', 'jigsawpuzzles'], 60, 'I built a huge one during lockdown with my mum'),
    ('stargazing', array['star gazing', 'astronomy'], 60, 'I love the moon so much'),
    ('pub quizzes', array['pub quiz', 'quiz nights', 'trivia nights', 'pubquizzes'], 60, 'my beloved'),
    ('creative writing', array['writing stories', 'story writing', 'creativewriting'], 60, 'my mum loved to tell people about a story I wrote about a head in a jar...?'),
    ('origami', array['paper folding'], 60, 'I tried it a few times as a child'),
    ('loom bands', array['rainbow loom', 'loom band making', 'loombands'], 60, null),
    ('banjo', array['playing banjo'], 60, null),
    ('african drumming', array['African drums', 'africandrumming'], 60, null),
    ('harmonica', array['playing harmonica'], 60, null),
    ('LinkedIn games', array['LinkedIn puzzles', 'LinkedIn game', 'LinkedIngames'], 60, 'if that counts??'),
    ('pottery making', array['pottery', 'ceramics', 'making pottery', 'potterymaking'], 60, 'I made my lamb teddy out of clay and fired it in a kiln!'),
    ('St Brigid''s cross making', array['Saint Brigid''s cross making', 'making St Brigid''s crosses', 'St Brigids crosses', 'StBrigidscrossmaking'], 60, 'I used to do this when I was bored when we went to get turf'),
    ('clown face painting', array['clown makeup', 'clown make-up', 'clownfacepainting'], 85, null),
    ('balloon modelling', array['balloon modeling', 'balloon animals', 'balloon twisting', 'balloonmodelling'], 85, null),
    ('baroque music', array['baroquemusic'], 85, null),
    ('writing love letters', array['love letters', 'love letter writing', 'writingloveletters'], 85, null),
    ('collecting hard rock pins', array['Hard Rock Cafe pins', 'Hard Rock pin collecting', 'collectinghardrockpins'], 85, null),
    ('women in stem volunteering', array['women in STEM', 'STEM volunteering', 'womeninstemvolunteering'], 85, null),
    ('leetcode', array['LeetCode problems', 'coding challenges'], 85, 'ew'),
    ('ethical hacking', array['cyber security', 'cybersecurity', 'hacking', 'ethicalhacking'], 85, 'I really wanted to do cyber security once upon a time'),
    ('minecraft pixel art', array['pixel art in Minecraft', 'minecraftpixelart'], 85, null),
    ('terrarium building', array['terrariums', 'making terrariums', 'terrariumbuilding'], 85, 'I did this once ever'),
    ('drama', array['acting'], 85, 'I did this for like one month as a child'),
    ('public speaking', array['speeches', 'giving speeches', 'publicspeaking'], 85, 'me?? I did this as a child'),
    ('charcuterie boards', array['charcuterie', 'making charcuterie boards', 'charcuterieboards'], 85, 'I''m pretty good at this actually, but it''s really expensive'),
    ('painting table top figures', array['painting tabletop figures', 'miniature painting', 'painting miniatures', 'paintingtabletopfigures'], 85, 'I did this one time'),
    ('pool', array['playing pool', 'billiards'], 85, 'I''m pretty damn good'),
    ('retro video games', array['retro gaming', 'old video games', 'retrovideogames'], 85, null),
    ('juggling', array[]::text[], 85, 'i was really bored during lockdown'),
    ('weird instruments', array['unusual instruments', 'strange instruments', 'weirdinstruments'], 85, 'my favourite is the calliope'),
    ('OSINT', array['open source intelligence'], 85, 'I''m a bit of a psycho'),
    ('Pen pals', array['pen pal', 'penpal', 'penpals', 'letter writing'], 85, 'I had one in school, she ghosted me though.'),
    ('Learning pi', array['memorising pi', 'memorizing pi', 'learning digits of pi', 'Learningpi'], 85, 'they had us do weird shit in school'),
    ('thaumatrope making', array['thaumatrope', 'thaumatropes', 'making a thaumatrope', 'thaumatropemaking'], 100, 'I made this once when I was deep in the emo phase. I don''t even know why')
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
