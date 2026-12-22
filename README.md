# Reannillion

I'm bored after submitting all my MSc coursework over the Christmas break, so I created a me version of Krillion to annoy my family with. The questions are hard-coded for one run only, since I don't imagine anyone playing this more than once...

I made it raccoon themed instead of the Krillion deep dive, which should make question one's 10 point answer obvious...

## The seven questions

1. Name an animal that Reanna has ever called her favourite animal.
2. Name a song in Reanna’s Spotify Wrapped 2026.
3. Name a city Reanna has visited.
4. Name an app on Reanna's phone.
5. Name a food Reanna enjoys.
6. Name a hobby or phase Reanna has had.
7. Name a toy Reanna had as a child.

All questions can be edited in Supabase :)

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in its values. If Supabase is not ready yet, set `DEMO_MODE=true` to test the complete interface with pretend scores; switch it back to `false` before deployment.
4. Run `npm run dev`, then open `http://localhost:3000`.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com) and wait for it to finish provisioning.
2. Open **SQL Editor**, create a new query, paste in all of `supabase/schema.sql`, and run it. This creates the game, its seven questions, and the private answers table.
3. Open **Project Settings → API** (in some Supabase layouts this is **Connect → App Frameworks**). Copy:
   - the project URL into `SUPABASE_URL`;
   - the `service_role` secret into `SUPABASE_SERVICE_ROLE_KEY`.
4. Never prefix the service-role variable with `NEXT_PUBLIC_`, commit it, or paste it into client code. It bypasses row-level security and belongs only in `.env.local` and Vercel’s encrypted environment variables.
5. Open **Table Editor → answers**. For each accepted answer, add:
   - `question_id`: choose the corresponding question;
   - `canonical_answer`: the version shown after it is accepted;
   - `aliases`: optional spellings/nicknames as a Postgres array, for example `{"red pandas","panda"}`;
   - `rarity_score`: exactly `10`, `30`, `60`, `85`, or `100`.

The scoring bands are:

| Score | Result |
|---:|---|
| 10 | Obvious |
| 30 | Uncommon |
| 60 | Rare |
| 85 | Very rare |
| 100 | One in a Reannillion |

## Deploy to Vercel

1. Create a GitHub repository and push this folder to it.
2. Sign in to [vercel.com](https://vercel.com), choose **Add New → Project**, and import that repository.
3. Vercel should detect **Next.js** automatically. Leave the build command as `next build` and output settings at their defaults.
4. Before deploying, open **Environment Variables** and add `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and `GAME_SLUG`. Apply them to Production (and Preview if you want preview deployments to work). Do not enable `DEMO_MODE` on Vercel.
5. Deploy. When the build completes, open the generated `*.vercel.app` URL and play through once in a private browser window.
6. Optional: in **Settings → Domains**, add a custom domain such as `reannillion.com` and follow Vercel’s DNS instructions.

If you change questions or answers, edit Supabase—no redeploy is needed. If you change code, push to the repository and Vercel will deploy automatically.

## Before sending the link

- Add multiple aliases for likely spelling differences.
- Make sure every question has at least three accepted answers.
- Test one accepted answer, one alias, one unknown answer, and one timeout.
- Check the share button on the phone he will use.
