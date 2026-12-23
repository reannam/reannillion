-- Generated from q2-answers.txt by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun `npm run generate:answers` to regenerate.
-- Safe to rerun. JSON-backed to keep apostrophes and punctuation out of SQL syntax.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = 2
),
answer_items as (
  select value as item
  from jsonb_array_elements(
    $reannillion_answers$
[
  {
    "canonicalAnswer": "12 to 12",
    "aliases": [
      "12:12",
      "twelve to twelve"
    ],
    "score": 10,
    "funFact": "this was number 1!"
  },
  {
    "canonicalAnswer": "Car Lights",
    "aliases": [],
    "score": 30,
    "funFact": "niche"
  },
  {
    "canonicalAnswer": "Tangled in the great escape",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Opening night",
    "aliases": [],
    "score": 30,
    "funFact": "I listened to this on repeat for weeks"
  },
  {
    "canonicalAnswer": "So far so fake",
    "aliases": [],
    "score": 10,
    "funFact": "number 5 and huge on tiktok"
  },
  {
    "canonicalAnswer": "California Rain",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Girl like me",
    "aliases": [],
    "score": 10,
    "funFact": null
  },
  {
    "canonicalAnswer": "Something's wrong",
    "aliases": [
      "Something is wrong"
    ],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Lover, You shoul've come over",
    "aliases": [
      "Lover you should've come over",
      "Lover you should have come over"
    ],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Lipstick on the glass",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Right time",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "The rope",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Gold medal ribbon",
    "aliases": [],
    "score": 30,
    "funFact": "my favourite pierce the veil song"
  },
  {
    "canonicalAnswer": "English love affair",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Honey sweet",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Stateside + Zara Larsson",
    "aliases": [
      "Stateside",
      "Stateside feat Zara Larsson",
      "Stateside featuring Zara Larsson"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Don't blame me",
    "aliases": [
      "Do not blame me"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Kilby girl",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Freakin' out",
    "aliases": [
      "Freaking out"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Pushing it down and praying",
    "aliases": [],
    "score": 60,
    "funFact": "in my feels apparently"
  },
  {
    "canonicalAnswer": "Purple rain",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "In the modern world",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "I love you",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Headlock",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "2all",
    "aliases": [
      "2 all",
      "to all"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "I want",
    "aliases": [],
    "score": 85,
    "funFact": "One Direction in 2026???"
  },
  {
    "canonicalAnswer": "Take it or leave it",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Marianne",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Nothing in my way",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Social Cues",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "It's not always gonna be like this",
    "aliases": [
      "It is not always gonna be like this",
      "It's not always going to be like this"
    ],
    "score": 100,
    "funFact": "I am obsessed with this song"
  },
  {
    "canonicalAnswer": "Freakin' out on the interstate",
    "aliases": [
      "Freaking out on the interstate"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "She's so handsome",
    "aliases": [
      "She is so handsome"
    ],
    "score": 85,
    "funFact": "clearly I love youtuber music"
  },
  {
    "canonicalAnswer": "My moon my man",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Hypersonic missiles",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Parachute",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Arizona",
    "aliases": [],
    "score": 60,
    "funFact": "my favourite Wunderhorse song"
  },
  {
    "canonicalAnswer": "I'd rather die than be famous",
    "aliases": [
      "I would rather die than be famous"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Sorry",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Ruby",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Sorry - acoustic",
    "aliases": [],
    "score": 85,
    "funFact": "I loved this song so much both versions are on there"
  },
  {
    "canonicalAnswer": "Butterflies",
    "aliases": [],
    "score": 60,
    "funFact": "can you tell I saw Wunderhorse this year"
  },
  {
    "canonicalAnswer": "Hell above",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Milkshakes",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Leader of the pack",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Plasticine",
    "aliases": [],
    "score": 85,
    "funFact": "I really want to see James Marriott"
  },
  {
    "canonicalAnswer": "Food poisoning",
    "aliases": [],
    "score": 85,
    "funFact": "ironic for 2026..."
  },
  {
    "canonicalAnswer": "Song for isabelle",
    "aliases": [],
    "score": 60,
    "funFact": "I was feeling very down about my boyfriend moving away"
  },
  {
    "canonicalAnswer": "Bags",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Roman holiday",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Teal",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "I'm low on gas and you need a jacket",
    "aliases": [
      "I am low on gas and you need a jacket"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "No one noticed (extended spanish)",
    "aliases": [
      "No one noticed",
      "No one noticed extended",
      "No one noticed Spanish version",
      "No one noticed extended Spanish version"
    ],
    "score": 85,
    "funFact": "Hablo un poco espanol"
  },
  {
    "canonicalAnswer": "Is everybody going crazy?",
    "aliases": [
      "Is everyone going crazy"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "She's my collar",
    "aliases": [
      "She is my collar"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Charlemagne",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Liquorice",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Romanticise this",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Romeo and juliet",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Knee socks",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "True believer",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Piano hands",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Dracula",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Hold on till may",
    "aliases": [
      "Hold on until May"
    ],
    "score": 60,
    "funFact": "this is in my wrapped every damn year"
  },
  {
    "canonicalAnswer": "Amsterdam",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Turn off the lights",
    "aliases": [],
    "score": 85,
    "funFact": "Panic at the disco always have to make a feature"
  },
  {
    "canonicalAnswer": "Leaving for America",
    "aliases": [],
    "score": 85,
    "funFact": "I really really didn't want my boyfriend to move away ..."
  },
  {
    "canonicalAnswer": "Jigsaw falling into place",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "When the sun hits",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Drag path",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "When it breaks",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Negative self talk",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "affection",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Mirtazapine",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Purple",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Maps",
    "aliases": [],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Man on the moon",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "A kiss",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Hannah",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Decode",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Is this real?",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Jackie down the line",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Going postal at the party",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Padam padam",
    "aliases": [],
    "score": 60,
    "funFact": "Kylie Minogue?????"
  },
  {
    "canonicalAnswer": "Take a bite",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Here's the thing",
    "aliases": [
      "Here is the thing"
    ],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "If you can't hang",
    "aliases": [
      "If you cannot hang"
    ],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "It won't always be like this",
    "aliases": [
      "It will not always be like this"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "How can I make it ok?",
    "aliases": [
      "How can I make it okay"
    ],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Jackie and wilson",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "It's only love",
    "aliases": [
      "It is only love"
    ],
    "score": 85,
    "funFact": null
  },
  {
    "canonicalAnswer": "Props & mayhem",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Conversation",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Vienna",
    "aliases": [],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Pass the nirvana",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Super graphic ultra modern girl",
    "aliases": [
      "Super graphic ultramodern girl"
    ],
    "score": 30,
    "funFact": null
  },
  {
    "canonicalAnswer": "Girl behind the glass",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "Tonight",
    "aliases": [],
    "score": 60,
    "funFact": "I still can't believe this opens with a panic at the disco sample"
  },
  {
    "canonicalAnswer": "Oxygen",
    "aliases": [],
    "score": 60,
    "funFact": null
  },
  {
    "canonicalAnswer": "We will not be lovers",
    "aliases": [
      "We won't be lovers"
    ],
    "score": 60,
    "funFact": "Ouch"
  }
]
$reannillion_answers$::jsonb
  )
),
answer_seed as (
  select
    item ->> 'canonicalAnswer' as canonical_answer,
    array(select jsonb_array_elements_text(item -> 'aliases')) as aliases,
    (item ->> 'score')::smallint as rarity_score,
    item ->> 'funFact' as fun_fact
  from answer_items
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
