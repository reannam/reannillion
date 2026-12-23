import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const allowedScores = new Set([10, 15, 30, 60, 85, 100]);

const extraAliases = {
  1: {
    "Raccoon": ["trash panda", "trash pandas"],
    "Shoebill": ["shoebill stork", "shoebill storks"],
    "Toucan": ["toucan bird", "toucan birds"],
    "American Woodcock": ["American woodcocks", "woodcocks", "timberdoodle", "timberdoodles"],
    "Frog": ["frog bear", "Build-A-Bear frog", "Build a Bear frog"],
    "Red panda": ["red panda bear", "red panda bears"],
    "Brown bears": ["brown bear", "grizzly bear", "grizzly bears"],
    "Lamb": ["baby sheep"],
    "Llama": ["lama", "lamas"],
    "Porcupine": ["porcupin", "porcupins"],
    "Anteater": ["ant eater", "ant eaters"],
    "Groundhog": ["ground hog", "ground hogs", "woodchuck", "woodchucks"],
    "Chow Chow": ["chow chow dog", "chow chow dogs"],
    "St Bernard": ["St Bernard dog", "St Bernards", "Saint Bernard dog", "Saint Bernard dogs"],
    "Samoyed": ["Samoyed dog", "Samoyed dogs", "Sammie", "Sammies"],
    "Stick insect": ["stick insects", "walking stick", "walking sticks"],
    "Nasua": ["coati", "coatis", "coatimundi", "coatimundis"],
  },
  2: {
    "12 to 12": ["12:12", "twelve to twelve"],
    "Tangled in the great escape": ["Tangled in the Great Escape"],
    "Something's wrong": ["Something is wrong"],
    "Lover, You shoul've come over": ["Lover you should've come over", "Lover you should have come over"],
    "Stateside + Zara Larsson": ["Stateside", "Stateside feat Zara Larsson", "Stateside featuring Zara Larsson"],
    "Don't blame me": ["Do not blame me"],
    "Freakin' out": ["Freaking out"],
    "2all": ["2 all", "to all"],
    "It's not always gonna be like this": ["It is not always gonna be like this", "It's not always going to be like this"],
    "Freakin' out on the interstate": ["Freaking out on the interstate"],
    "She's so handsome": ["She is so handsome"],
    "I'd rather die than be famous": ["I would rather die than be famous"],
    "I'm low on gas and you need a jacket": ["I am low on gas and you need a jacket"],
    "No one noticed (extended spanish)": ["No one noticed", "No one noticed extended", "No one noticed Spanish version", "No one noticed extended Spanish version"],
    "Is everybody going crazy?": ["Is everyone going crazy"],
    "She's my collar": ["She is my collar"],
    "Hold on till may": ["Hold on until May"],
    "Here's the thing": ["Here is the thing"],
    "If you can't hang": ["If you cannot hang"],
    "It won't always be like this": ["It will not always be like this"],
    "How can I make it ok?": ["How can I make it okay"],
    "Jackie and wilson": ["Jackie & Wilson"],
    "It's only love": ["It is only love"],
    "Super graphic ultra modern girl": ["Super graphic ultramodern girl"],
    "We will not be lovers": ["We won't be lovers"],
  },
  3: {
    "Belfast": ["Belfast City"],
    "Dublin": ["Dublin City"],
    "Derry": ["Londonderry", "Derry Londonderry"],
    "London": ["London City"],
    "Gdansk": ["Gdańsk"],
    "Krakow": ["Kraków", "Cracow"],
    "Los Angeles": ["L.A.", "City of Angels"],
    "Edinburgh": ["Edinborough", "Edinburg"],
    "Prague": ["Praha"],
    "Vienna": ["Wien"],
    "Florence": ["Firenze"],
    "Yosemite": ["Yosemite Village", "Yosemite National Park"],
    "San francisco": ["SF", "San Fran", "Frisco"],
    "Wroclaw": ["Wrocław", "Breslau"],
    "Philadelphia": ["Philly"],
    "Grand canyon": ["Grand Canyon Village", "Grand Canyon National Park"],
    "Las Vegas": ["Vegas"],
  },
  4: {
    "Snapchat": ["Snap"],
    "whatsapp": ["Whats App", "What's App"],
    "Youtube": ["You Tube", "YT"],
    "facebook": ["FB"],
    "instagram": ["Insta", "IG"],
    "Linkedin": ["Linked In"],
    "messages": ["iMessage", "iMessages", "Apple Messages"],
    "phone": ["Phone app", "Calls"],
    "tiktok": ["Tik Tok"],
    "photos": ["Apple Photos"],
    "maps": ["Apple Maps"],
    "app store": ["Apple App Store"],
    "settings": ["System Settings"],
    "Facetime": ["Face Time"],
    "Life360": ["Life 360"],
    "find my": ["Find My iPhone", "Find My Friends"],
    "docs": ["Google Docs"],
    "drive": ["Google Drive"],
    "word": ["Microsoft Word", "MS Word"],
    "music": ["Apple Music"],
    "canvas": ["Canvas Student"],
    "banking app": ["Bank app", "Mobile banking"],
    "wallet": ["Apple Wallet"],
    "fitness": ["Apple Fitness", "Fitness Plus"],
    "health": ["Apple Health"],
    "uber eats": ["UberEats"],
    "student beans": ["StudentBeans"],
    "unidays": ["Uni Days"],
    "XBOX": ["Xbox app"],
    "chatgpt": ["Chat GPT", "OpenAI ChatGPT"],
    "outlook": ["Microsoft Outlook", "MS Outlook"],
    "sheets": ["Google Sheets"],
    "teams": ["Microsoft Teams", "MS Teams"],
    "google photos": ["GPhotos"],
    "easyjet": ["Easy Jet"],
    "booking.com": ["Booking"],
    "codecadamy go": ["Codecademy Go", "Codecademy"],
    "google translate": ["Google Translator"],
    "bob & berts": ["Bob and Berts", "Bob and Bert's", "Bob & Bert's"],
    "caffe nero": ["Caffè Nero", "Cafe Nero"],
    "joe and the juice": ["Joe & the Juice"],
    "toogoodtogo": ["Too Good To Go", "TGTG"],
    "wetherspoon": ["Wetherspoons", "Spoons"],
    "good food": ["BBC Good Food"],
    "lidl plus": ["Lidl+"],
    "Alchemy 2": ["Little Alchemy 2"],
    "happy color": ["Happy Colour"],
    "love nikki": ["Love Nikki Dress Up Queen"],
    "offline games": ["Offline Games No Wifi", "No Wifi Games"],
    "authenticator": ["Authenticator app"],
    "lens": ["Google Lens"],
    "timetree": ["Time Tree"],
    "dazz cam": ["DazzCam"],
    "tfl go": ["TfL Go", "Transport for London Go"],
    "trainline": ["The Trainline"],
    "translinkmlink": ["Translink", "Translink NI"],
    "leetcode": ["Leet Code"],
    "mimo": ["Mimo coding"],
    "picture this": ["PictureThis", "Picture This Plant Identifier"],
    "theory 4 in 1": ["Driving Theory 4 in 1", "Theory Test 4 in 1"],
    "pollenpal": ["Pollen Pal"],
    "sleepwatch": ["Sleep Watch"],
    "acnh guide": ["Animal Crossing New Horizons guide", "Animal Crossing guide"],
    "make me a cocktail": ["Make a Cocktail"],
    "space nk": ["SpaceNK"],
    "one 4 all": ["One4all", "One for All"],
    "vans family": ["The Vans Family"],
    "discogs": ["Discogs app"],
  },
  5: {
    "pasta": ["pastas"],
    "tacos": ["taco"],
    "chips": ["chip shop chips"],
    "pizza": ["pizzas"],
    "chicken burger": ["chicken burgers"],
    "stir fry": ["stir-fry", "stirfry"],
    "spaghetti bolognese": ["spag bol", "spaghetti bolognaise", "bolognese"],
    "arrabiata": ["arrabbiata", "pasta arrabbiata", "pasta arrabiata"],
    "katsu": ["katsu curry", "chicken katsu", "chicken katsu curry"],
    "chicken tikka": ["tikka", "chicken tikka masala"],
    "chow mein": ["chowmein"],
    "salt and pepper chicken": ["salt n pepper chicken", "salt and chilli chicken", "salt and chili chicken"],
    "egg fried rice": ["fried rice"],
    "mac and cheese": ["macaroni cheese", "macaroni and cheese", "mac n cheese"],
    "pasta bake": ["baked pasta"],
    "fajitas": ["fajita"],
    "toasties": ["toastie", "toasted sandwich", "toasted sandwiches"],
    "wraps": ["wrap"],
    "pesto pasta": ["pasta pesto"],
    "onigiri": ["rice ball", "rice balls", "Japanese rice ball", "Japanese rice balls"],
    "quesadillas": ["quesadilla"],
    "ramen": ["ramen noodles"],
    "pho": ["Vietnamese noodle soup"],
    "butter chicken": ["murgh makhani"],
    "chicken korma": ["korma"],
    "gyoza": ["gyozas", "Japanese dumplings"],
    "taco chicken pasta": ["chicken taco pasta", "taco pasta"],
    "chicken kievs": ["chicken kiev", "chicken kyiv", "chicken kyivs"],
    "tortelloni": ["tortellini"],
    "seafood linguine": ["seafood pasta"],
    "pad thai": ["padthai"],
    "chilli con carne": ["chili con carne", "chilli", "chili"],
    "chop suey": ["chopsuey"],
    "udon noodles": ["udon"],
    "chicken biryani": ["biryani"],
    "girl dinner": ["picky tea", "picky plate"],
    "enchiladas": ["enchilada"],
  },
  6: {
    "emo phase": ["emo", "being emo"],
    "raccoon loving": ["loving raccoons", "raccoon phase", "raccoon obsession"],
    "gaming": ["video games", "video gaming", "playing video games"],
    "art": ["arts and crafts"],
    "gym": ["working out", "going to the gym"],
    "piano": ["playing piano"],
    "guitar": ["playing guitar"],
    "keyboard": ["playing keyboard", "keyboardist"],
    "yoga": ["doing yoga"],
    "crotchet": ["crochet", "crocheting"],
    "just dance": ["JustDance"],
    "sims": ["The Sims"],
    "learning spanish": ["learning Spanish", "Spanish learning", "learning a language"],
    "coding": ["programming", "software development"],
    "cooking": ["cookery"],
    "choir": ["singing in choir", "school choir"],
    "ukulele": ["uke"],
    "tin whistle": ["penny whistle"],
    "triangle (instrument)": ["triangle instrument", "playing triangle"],
    "birth chart reading": ["birth charts", "astrology", "astrology charts"],
    "clay modelling": ["clay modeling", "clay sculpting"],
    "wattpad": ["Wattpad writing", "writing on Wattpad"],
    "gaelic football": ["Gaelic", "GAA", "playing Gaelic football"],
    "animal crossing": ["ACNH", "Animal Crossing New Horizons"],
    "photography": ["taking photos"],
    "watercolour painting": ["watercolor painting", "watercolours", "watercolors"],
    "vinyl collecting": ["collecting vinyl", "record collecting", "collecting records"],
    "embroidery": ["embroidering", "needlework"],
    "camogie": ["playing camogie"],
    "vibe coding": ["AI coding", "coding with AI"],
    "jigsaw puzzles": ["jigsaws", "doing jigsaws", "jigsaw puzzle"],
    "stargazing": ["star gazing", "astronomy"],
    "pub quizzes": ["pub quiz", "quiz nights", "trivia nights"],
    "creative writing": ["writing stories", "story writing"],
    "origami": ["paper folding"],
    "loom bands": ["rainbow loom", "loom band making"],
    "banjo": ["playing banjo"],
    "african drumming": ["African drums"],
    "harmonica": ["playing harmonica"],
    "LinkedIn games": ["LinkedIn puzzles", "LinkedIn game"],
    "pottery making": ["pottery", "ceramics", "making pottery"],
    "St Brigid's cross making": ["Saint Brigid's cross making", "making St Brigid's crosses", "St Brigids crosses"],
    "clown face painting": ["clown makeup", "clown make-up"],
    "balloon modelling": ["balloon modeling", "balloon animals", "balloon twisting"],
    "writing love letters": ["love letters", "love letter writing"],
    "collecting hard rock pins": ["Hard Rock Cafe pins", "Hard Rock pin collecting"],
    "women in stem volunteering": ["women in STEM", "STEM volunteering"],
    "leetcode": ["LeetCode problems", "coding challenges"],
    "ethical hacking": ["cyber security", "cybersecurity", "hacking"],
    "minecraft pixel art": ["pixel art in Minecraft"],
    "terrarium building": ["terrariums", "making terrariums"],
    "public speaking": ["speeches", "giving speeches"],
    "charcuterie boards": ["charcuterie", "making charcuterie boards"],
    "painting table top figures": ["painting tabletop figures", "miniature painting", "painting miniatures"],
    "pool": ["playing pool", "billiards"],
    "retro video games": ["retro gaming", "old video games"],
    "weird instruments": ["unusual instruments", "strange instruments"],
    "OSINT": ["open source intelligence", "open-source intelligence"],
    "Pen pals": ["pen pal", "penpal", "penpals", "letter writing"],
    "Learning pi": ["memorising pi", "memorizing pi", "learning digits of pi"],
    "thaumatrope making": ["thaumatrope", "thaumatropes", "making a thaumatrope"],
  },
  7: {
    "lego": ["legos", "Lego bricks"],
    "barbie": ["barbies", "Barbie dolls"],
    "play dough": ["Play-Doh", "Play Doh", "playdough"],
    "dolls": ["doll"],
    "teddies": ["teddy", "teddy bear", "teddy bears", "stuffed animals"],
    "hula hoop": ["hula hoops", "hulahoop"],
    "skipping rope": ["jump rope", "skipping ropes"],
    "bike": ["bicycle", "bikes"],
    "scooter": ["scooters"],
    "toy kitchen": ["play kitchen", "kids kitchen"],
    "baby doll": ["baby dolls"],
    "dolls house": ["doll house", "dollhouse", "doll houses"],
    "ds": ["Nintendo DS", "NDS"],
    "bratz": ["Bratz dolls", "Bratz doll"],
    "loom bands": ["rainbow loom", "loom band"],
    "xbox one": ["Xbox 1", "Xbox"],
    "aquabeads": ["Aqua Beads", "Aquabead"],
    "hama beads": ["Hama bead", "Perler beads"],
    "aqua doodle": ["Aquadoodle", "AquaDoodle"],
    "beanie boos": ["Beanie Boo", "Beanie Boos toys"],
    "my little pony": ["MLP", "My Little Ponies"],
    "toy iron": ["play iron"],
    "guess who": ["Guess Who game"],
    "slap bands": ["slap band", "slap bracelets", "slap bracelet"],
    "build a bear": ["Build-A-Bear", "Build a Bear teddy"],
    "dress up": ["dressing up", "dress-up clothes"],
    "rubix cube": ["Rubik's Cube", "Rubiks Cube", "Rubik Cube"],
    "toy tea set": ["play tea set", "tea set"],
    "wii": ["Nintendo Wii"],
    "lamb": ["lamb teddy", "lamb soft toy", "toy lamb"],
    "puppy in my pocket": ["Puppies in My Pocket", "Puppy in My Pocket toys"],
    "polly pocket": ["Polly Pockets", "Polly Pocket toys"],
    "silly bandz": ["Silly Bands", "Silly Band", "SillyBandz"],
    "zhu zhu pets": ["ZhuZhu Pets", "Zuzu Pets", "Zhu Zhu hamster"],
    "furby": ["Furbies", "Furbys"],
    "skylanders": ["Skylander figures", "Skylanders figures"],
    "bop it": ["BopIt"],
    "tsum tsum": ["Tsum Tsums", "Disney Tsum Tsum"],
    "fliker": ["Flicker", "Yvolution Fliker"],
    "psp": ["PlayStation Portable", "Sony PSP"],
    "dsi": ["Nintendo DSi", "DSi console"],
    "spirograph": ["Spirograph set"],
    "lava lamp": ["lava lamps"],
    "buckaroo": ["Buckaroo game"],
    "kerplunk": ["Ker Plunk", "Kerplunk game"],
    "candy floss maker": ["cotton candy maker", "candyfloss maker"],
    "littlest pet shop": ["LPS", "Littlest Pet Shop toys"],
    "pixel chix": ["Pixel Chicks", "PixelChix"],
    "toy post office": ["play post office"],
    "sticker maker": ["sticker machine"],
    "moshi monsters figurines": ["Moshi Monsters figures", "Moshi Monsters toys", "moshlings", "Moshi figures"],
  },
};

function sqlString(value) {
  return `'${value.replaceAll("'", "''")}'`;
}

function sqlArray(values) {
  if (values.length === 0) return "array[]::text[]";
  return `array[${values.map(sqlString).join(", ")}]`;
}

function normalizeForMatch(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("en-GB")
    .replace(/['’]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(a|an|the)\s+/, "");
}

function addUsefulAliases(questionPosition, answers) {
  const additions = extraAliases[questionPosition] ?? {};

  const enriched = answers.map((answer) => {
    const aliases = new Set([...(answer.aliases ?? []), ...(additions[answer.canonical] ?? [])]);

    if ([1, 3, 4, 5, 6, 7].includes(questionPosition) && /[\s.&'()-]/.test(answer.canonical)) {
      aliases.add(answer.canonical.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, ""));
    }

    const canonicalNormalized = normalizeForMatch(answer.canonical);
    const seenNormalized = new Set([canonicalNormalized]);
    const uniqueAliases = [];
    for (const alias of aliases) {
      const normalized = normalizeForMatch(alias);
      if (!alias || seenNormalized.has(normalized)) continue;
      seenNormalized.add(normalized);
      uniqueAliases.push(alias);
    }

    return {
      ...answer,
      aliases: uniqueAliases,
    };
  });

  const claimed = new Map();
  for (const answer of enriched) {
    for (const value of [answer.canonical, ...answer.aliases]) {
      const normalized = normalizeForMatch(value);
      const previous = claimed.get(normalized);
      if (previous && previous !== answer.canonical) {
        throw new Error(`Alias collision in question ${questionPosition}: "${value}" matches both "${previous}" and "${answer.canonical}"`);
      }
      claimed.set(normalized, answer.canonical);
    }
  }

  return enriched;
}

function parseQ1(source) {
  return source
    .split(/\r?\n/)
    .filter((line) => /^\s*\('/.test(line))
    .map((line) => {
      const canonical = line.match(/^\s*\('([^']*)'/)?.[1];
      const remainder = line.match(/array\[(.*?)\],\s*(10|15|30|60|85|100)(?:,\s*'(.*)')?\),?\s*$/);
      if (!canonical || !remainder) throw new Error(`Could not parse q1 line: ${line}`);
      const aliases = [...remainder[1].matchAll(/'([^']*)'/g)].map((match) => match[1]);
      return { canonical, aliases, score: Number(remainder[2]), fact: remainder[3] ?? null };
    });
}

function parseCommaList(source, { bracketAliases = false } = {}) {
  return source
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^(.*),\s*(10|15|30|60|85|100)(?:,\s*(.*))?$/);
      if (!match) throw new Error(`Could not parse answer line: ${line}`);
      let canonical = match[1].trim();
      let aliases = [];
      if (bracketAliases) {
        const aliasMatch = canonical.match(/^(.*?)\s*\[(.*)]$/);
        if (aliasMatch) {
          canonical = aliasMatch[1].trim();
          aliases = aliasMatch[2].split(",").map((alias) => alias.trim()).filter(Boolean);
        }
      }
      return { canonical, aliases, score: Number(match[2]), fact: match[3]?.trim() || null };
    });
}

function parseGroupedList(source, { bracketAliases = false, slashAliases = false } = {}) {
  const answers = [];
  let score = null;
  let expectingScore = false;

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line === "---") {
      expectingScore = true;
      continue;
    }
    if (expectingScore) {
      score = Number(line);
      if (!allowedScores.has(score)) throw new Error(`Invalid score heading: ${line}`);
      expectingScore = false;
      continue;
    }
    if (score === null) throw new Error(`Answer appears before a score heading: ${line}`);

    const commaIndex = line.indexOf(",");
    let canonical = (commaIndex === -1 ? line : line.slice(0, commaIndex)).trim();
    const fact = commaIndex === -1 ? null : line.slice(commaIndex + 1).trim() || null;
    const aliases = [];

    if (bracketAliases) {
      const aliasMatch = canonical.match(/^(.*?)\s*\[(.*)]$/);
      if (aliasMatch) {
        canonical = aliasMatch[1].trim();
        aliases.push(...aliasMatch[2].split(",").map((alias) => alias.trim()).filter(Boolean));
      }
    }

    if (slashAliases && canonical.includes(" / ")) {
      const [first, ...rest] = canonical.split(" / ").map((value) => value.trim()).filter(Boolean);
      canonical = first;
      aliases.push(...rest);
    }

    answers.push({ canonical, aliases, score, fact });
  }

  return answers;
}

function renderSeed(questionPosition, sourceName, answers) {
  const rows = answers.map((answer) =>
    `    (${sqlString(answer.canonical)}, ${sqlArray(answer.aliases)}, ${answer.score}, ${answer.fact ? sqlString(answer.fact) : "null"})`,
  );

  return `-- Generated from ${sourceName} by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun \`npm run generate:answers\` to regenerate.
-- Safe to rerun: matching canonical answers are updated in place.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = ${questionPosition}
),
answer_seed (canonical_answer, aliases, rarity_score, fun_fact) as (
  values
${rows.join(",\n")}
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
`;
}

function renderJsonSeed(questionPosition, sourceName, answers) {
  const dollarTag = "$reannillion_answers$";
  const payload = JSON.stringify(
    answers.map((answer) => ({
      canonicalAnswer: answer.canonical,
      aliases: answer.aliases,
      score: answer.score,
      funFact: answer.fact,
    })),
    null,
    2,
  );

  if (payload.includes(dollarTag)) throw new Error(`Answer data cannot contain ${dollarTag}`);

  return `-- Generated from ${sourceName} by scripts/generate-answer-seeds.mjs.
-- Edit the source text file and rerun \`npm run generate:answers\` to regenerate.
-- Safe to rerun. JSON-backed to keep apostrophes and punctuation out of SQL syntax.

with target_question as (
  select q.id
  from public.questions q
  join public.game_days g on g.id = q.game_day_id
  where g.slug = 'reannillion-2026'
    and q.position = ${questionPosition}
),
answer_items as (
  select value as item
  from jsonb_array_elements(
    ${dollarTag}
${payload}
${dollarTag}::jsonb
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
`;
}

const definitions = [
  { position: 1, source: "q1.txt", parse: parseQ1 },
  { position: 2, source: "q2-answers.txt", parse: parseCommaList },
  { position: 3, source: "q3-answers.txt", parse: (source) => parseCommaList(source, { bracketAliases: true }) },
  { position: 4, source: "q4-answers", parse: parseGroupedList },
  { position: 5, source: "q5-answers", parse: (source) => parseGroupedList(source, { bracketAliases: true }) },
  { position: 6, source: "q6-answers", parse: (source) => parseGroupedList(source, { slashAliases: true }) },
  { position: 7, source: "q7-answers", parse: parseGroupedList },
];

const outputDirectory = resolve(root, "supabase", "answers");
mkdirSync(outputDirectory, { recursive: true });

for (const definition of definitions) {
  const source = readFileSync(resolve(root, definition.source), "utf8");
  const answers = addUsefulAliases(definition.position, definition.parse(source));
  const filename = `question-${String(definition.position).padStart(2, "0")}.sql`;
  writeFileSync(
    resolve(outputDirectory, filename),
    definition.position === 2
      ? renderJsonSeed(definition.position, definition.source, answers)
      : renderSeed(definition.position, definition.source, answers),
    "utf8",
  );
  const aliasCount = answers.reduce((total, answer) => total + answer.aliases.length, 0);
  console.log(`${filename}: ${answers.length} answers, ${aliasCount} aliases`);
}
