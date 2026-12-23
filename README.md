# Reannillion

I got bored over the Christmas break after handing in all my MSc coursework, so I made a me-version of Krillion to annoy my family with. It's seven questions about me, and the less obvious I think your answer is, the more points you get.

Mine is raccoon-themed, which should make a 10-point answer to question one fairly obvious…

[Play Reannillion](https://reannillion.vercel.app)

## My seven questions

1. Name an animal that Reanna has ever called her favourite animal.
2. Name a song in Reanna’s Spotify Wrapped 2026.
3. Name a city Reanna has visited.
4. Name an app on Reanna’s phone.
5. Name a dinner food Reanna enjoys.
6. Name a hobby or phase Reanna has had.
7. Name a toy Reanna had as a child.

I wrote one set of questions because I don't imagine anyone will want to play it twice. The questions and answers live in Supabase, so I can still change them whenever I like.

| Points | How rare was it? |
| ---: | --- |
| 10 | Obvious |
| 15 | Too clever |
| 30 | Uncommon |
| 60 | Rare |
| 85 | Very rare |
| 100 | One in a Reannillion |

At the end you can see what you guessed, how many points you got, and all the answers I would have accepted. A few answers come with fun facts. You can also leave a nickname for the leaderboard.

## Fork it and make it about you

1. Click **Fork** on GitHub, then clone your fork. Give it a name and pick seven questions you’d actually want your friends to answer.
2. Pick a game slug, something like `yourname-2026`. In [the baseline migration](supabase/migrations/202612230001_initial_reannillion.sql), edit the seed section near the bottom. Change the slug, title and intro in `game_days`, then replace my seven prompts. Keep the question positions at 1–7 so the questions and answers line up. If you plan to use [the schema copy](supabase/schema.sql) instead, make the same seed edits there.
3. Create your own Supabase project and follow the [setup below](#supabase-setup). Use the same slug in your seed SQL, `.env.local`, and Vercel’s `GAME_SLUG` setting.
4. Add your own accepted answers and scores in Supabase. I’d start with one obvious answer and a few rarer ones per question, then add aliases for things people are likely to type. If you use the answer generator, replace my source lists and check that the generated SQL uses your slug before running it. If you’re keeping your answers a surprise, leave your source lists and generated answer SQL out of the public fork.
5. Make it look like yours. Search the repo for `Reannillion`, `Reanna` and `raccoon` to find the bits of copy and branding you might want to change. Start with [the game component](components/game.tsx) for on-screen copy and check [the public folder](public/) for assets. If you use demo mode, play through that too so you catch any of my sample content you want to replace.
6. Play a full round locally with `DEMO_MODE=false`. Check that a known answer scores correctly, all seven questions appear, the answer key opens at the end, and your score lands on the leaderboard. Then [deploy your fork](#deploy-to-vercel).

## Run locally

Install Node.js 20.9 or newer, then run:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). If you’re just trying out the interface, set `DEMO_MODE=true` in `.env.local` to play with pretend scores. For a real round, fill in the Supabase settings below, set `DEMO_MODE=false`, and restart the dev server.

## Supabase setup

1. Create a project in [Supabase](https://supabase.com). In **SQL Editor**, run the full [baseline migration](supabase/migrations/202612230001_initial_reannillion.sql). It creates the game, questions, answers and leaderboard tables, then seeds the game and prompts. The baseline already includes fun facts and the 15-point tier.
2. Copy the **Project URL** from **Connect**. Use the plain URL ending in `.supabase.co`, with no `/rest/v1` on the end. The Supabase client adds that path itself.
3. In **Project Settings → API Keys**, copy a secret key beginning `sb_secret_`. Add it to `.env.local` with the rest of your settings:

   ```env
   SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_YOUR_SECRET_VALUE
   GAME_SLUG=reannillion-2026
   DEMO_MODE=false
   ```

   Change `GAME_SLUG` if you used a different one in the seed. Keep the secret in your Git-ignored `.env.local` and Vercel’s server-side environment variables. All database access goes through Next.js server routes, so you can leave RLS enabled with no public policies. The app only needs the secret key.

4. In **Table Editor → answers**, add a row for each accepted answer:

   | Field | What goes in it |
   | --- | --- |
   | `question_id` | The ID of the question this answer belongs to |
   | `canonical_answer` | The answer as you want it shown to players |
   | `aliases` | Optional variants, e.g. `{"red pandas","panda"}` |
   | `rarity_score` | One of `10`, `15`, `30`, `60`, `85` or `100` |
   | `fun_fact` | Optional text shown with the answer, or `NULL` |

### Use the answer lists

If you want to play my version locally, the source lists for my seven questions are in the repo root. Run `npm run generate:answers`, then run [`question-01.sql` through `question-07.sql`](supabase/answers/) in order in the Supabase SQL Editor.

The generator adds aliases for things like abbreviations and common misspellings. You can also add your own with square brackets (`girl dinner [picky bits]`) or use a spaced slash for equivalent answers (`drama / acting`). It stops if two answers would end up sharing the same alias after normalisation.

Each SQL file finds the question by game slug and position, then inserts or updates its answers. You can rerun a file after editing the source list. To remove an answer entirely, delete its row in Supabase as well.

If you’re updating an older database that predates fun facts, the 15-point tier or the leaderboard, run [the fun facts migration](supabase/add-fun-facts-and-too-clever.sql) followed by [the leaderboard migration](supabase/add-leaderboard.sql). A fresh database already has both. The [schema copy](supabase/schema.sql) can be rerun to update seeded question wording in place while keeping existing answers attached.

## Deploy to Vercel

1. Push your changes to GitHub and import the repo as a new project in [Vercel](https://vercel.com). Use the default Next.js build settings.
2. Under **Settings → Environment Variables**, add the same four variables from `.env.local` to **Production**, with `DEMO_MODE=false`. Set `SUPABASE_SECRET_KEY` as sensitive. Add the variables to **Preview** too if you want your branch deployments to use Supabase.
3. Deploy, then play through once on the generated `.vercel.app` URL. If you change an environment variable later, redeploy for it to take effect.
4. To use your own domain, add it under **Settings → Domains** and follow Vercel’s DNS instructions.

Questions, answers and fun facts can be edited in Supabase without a redeploy. Code changes go through GitHub and Vercel.

### If the game says it isn’t published

Check that the row in `game_days` matches your `GAME_SLUG` and has `published` set to `true`. For my original slug, [`supabase/publish-game.sql`](supabase/publish-game.sql) sets and checks that flag.

If the row is already published, check Supabase’s API Gateway logs while loading `/api/game`. I hit a 404 because my request went to `/rest/v1/rest/v1/game_days`. If you see that, check the production URL and the Supabase client setup so `/rest/v1` only gets added once.

### A note on the leaderboard

The interface loads the full answer key and leaderboard after all seven questions. I made the scoreboard for friends and family, so it takes the final score on trust. Someone could submit their own score directly to the API. For a competitive version, I’d move scoring and validation to the server.
