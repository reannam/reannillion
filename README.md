# Reannillion

I'm bored after submitting all my MSc coursework over the Christmas break, so I created a me version of Krillion to annoy my family with. The questions are hard-coded for one run only, since I don't imagine anyone playing this more than once...

I made it raccoon themed instead of the Krillion deep dive, which should make question one's 10 point answer obvious...

## The seven questions

1. Name an animal that Reanna has ever called her favourite animal.
2. Name a song in Reanna’s Spotify Wrapped 2026.
3. Name a city Reanna has visited.
4. Name an app on Reanna's phone.
5. Name a dinner food Reanna enjoys.
6. Name a hobby or phase Reanna has had.
7. Name a toy Reanna had as a child.

All questions can be edited in Supabase :)

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in its values. `.env.local` is ignored by Git, so it is the correct local home for the Supabase secret.
4. If Supabase is not ready yet, set `DEMO_MODE=true` to test the complete interface with pretend scores. Switch it back to `false` when testing the real answer database.
5. Run `npm run dev`, then open `http://localhost:3000`.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com) and wait for it to finish provisioning.
2. Open **SQL Editor → New query**, paste in all of `supabase/migrations/202612230001_initial_reannillion.sql`, and run it. This is the complete baseline for a fresh project: it creates the game, seven questions, private answers, optional fun facts, and leaderboard. Forkers can edit the seeded game details and questions near the bottom of that file first. `supabase/schema.sql` mirrors the same baseline and is safe to rerun: it updates question wording in place, so existing answer rows stay attached.
3. Open the project's **Connect** dialog and copy the **Project URL**. Put it in `.env.local` as `SUPABASE_URL`.
4. Open **Project Settings → API Keys → Publishable and secret API keys**. If the project does not have the new keys yet, choose **Create new API keys**. Reveal/copy the default secret key beginning `sb_secret_` and put it in `.env.local` as `SUPABASE_SECRET_KEY`.
5. You do **not** need the publishable key or a `NEXT_PUBLIC_SUPABASE_*` variable for this game. All database access happens in server-only Next.js routes.
6. Never commit, screenshot, message, or expose `SUPABASE_SECRET_KEY`. It bypasses row-level security. It belongs only in `.env.local` and Vercel's encrypted environment variables. If it leaks, rotate it in Supabase and replace it in Vercel.
7. Your completed local file should look like this:

   ```env
   SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   SUPABASE_SECRET_KEY=sb_secret_YOUR_SECRET_VALUE
   GAME_SLUG=reannillion-2026
   DEMO_MODE=false
   ```

8. Open **Table Editor → answers**. For each accepted answer, add:
   - `question_id`: choose the corresponding question;
   - `canonical_answer`: the version shown after it is accepted;
   - `aliases`: optional spellings/nicknames as a Postgres array, for example `{"red pandas","panda"}`;
   - `rarity_score`: exactly `10`, `15`, `30`, `60`, `85`, or `100`;
   - `fun_fact`: optional text shown beneath the accepted answer. Leave it `NULL` for no fact.

### Load Reanna's answer lists

The source lists for questions 1–7 live in the repository root. Run:

```bash
npm run generate:answers
```

This rebuilds the rerunnable SQL files in `supabase/answers/`. The generator also adds conservative aliases for common misspellings, abbreviations, alternative names, contractions, and app-title variants. Square brackets in grouped source files add aliases (for example `girl dinner [picky bits]`), and a spaced slash adds equivalent wording (for example `drama / acting`). Its collision check stops generation if one normalized alias would point to two different answers. In Supabase **SQL Editor**, run the files in order:

1. `supabase/answers/question-01.sql`
2. `supabase/answers/question-02.sql`
3. `supabase/answers/question-03.sql`
4. `supabase/answers/question-04.sql`
5. `supabase/answers/question-05.sql`
6. `supabase/answers/question-06.sql`
7. `supabase/answers/question-07.sql`

Each file finds its question using both the game slug and `questions.position`, then upserts the answers. It is safe to run a generated file again after editing a source list. Answers not present in the newer source list are not deleted automatically.

For a Supabase project created before fun facts, the 15-point tier, or the leaderboard were added, run `supabase/add-fun-facts-and-too-clever.sql` followed by `supabase/add-leaderboard.sql`. A fresh project using the baseline migration already includes both, so it should not run those upgrade files.

If `/api/game` says the game is not published, run `supabase/publish-game.sql`. Its final query should return `reannillion-2026` with `published` set to `true`.

### Post-game answer key and leaderboard

The correct-answer bank and leaderboard are not requested or rendered until a player finishes all seven questions. On the results screen, each question shows what the player entered and the points earned; opening it reveals every canonical accepted answer, its score, and any fun fact. Players can then leave a nickname of up to 24 characters with their final score.

This is intentionally a lightweight, trust-based leaderboard for friends and family. The browser submits the final score, so someone calling the API directly could invent one. If this becomes a public competitive game, add server-signed run sessions before treating scores as tamper-proof.

There is no token to put in the browser, in `components/game.tsx`, or in the `public` folder.

The scoring bands are:

| Score | Result |
|---:|---|
| 10 | Obvious |
| 15 | Too clever |
| 30 | Uncommon |
| 60 | Rare |
| 85 | Very rare |
| 100 | One in a Reannillion |

## Deploy to Vercel

1. Create a GitHub repository and push this folder to it.
2. Sign in to [vercel.com](https://vercel.com), choose **Add New → Project**, and import that repository.
3. Vercel should detect **Next.js** automatically. Leave the build command as `next build` and output settings at their defaults.
4. Before deploying, open **Project → Settings → Environment Variables** and add:

   | Name | Value | Vercel type |
   |---|---|---|
   | `SUPABASE_URL` | your Supabase project URL | Config |
   | `SUPABASE_SECRET_KEY` | the `sb_secret_...` key | Secret |
   | `GAME_SLUG` | `reannillion-2026` | Config |
   | `DEMO_MODE` | `false` | Config |

5. Apply all four variables to **Production**. Apply them to **Preview** too if you want Git branches and pull requests to have working previews. Development is optional if you use `.env.local`.
6. Deploy. If you add or change an environment variable after a deployment, redeploy—the old deployment keeps its old environment values.
7. Open the generated `*.vercel.app` URL and play through once in a private browser window.
8. Optional: in **Settings → Domains**, add a custom domain such as `reannillion.com` and follow Vercel’s DNS instructions.

If you change questions or answers, edit Supabase—no redeploy is needed. If you change code, push to the repository and Vercel will deploy automatically.

## Before sending the link

- Add multiple aliases for likely spelling differences.
- Make sure every question has at least three accepted answers.
- Test one accepted answer, one alias, one unknown answer, and one timeout.
- Check the share button on the phone he will use.
