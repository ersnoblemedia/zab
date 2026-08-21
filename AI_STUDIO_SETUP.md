# Running this app in Google AI Studio (Build mode)

This is a full Next.js 14 (App Router) app with a Postgres database (via
Prisma), NextAuth, and a few external services. As of mid-2026, AI Studio's
**Build** mode supports Next.js and a Node.js server-side runtime, but it
only accepts a project two ways: a text prompt, or **Import from GitHub**.
There's no direct zip upload — so the path is: push this repo to GitHub,
then import it.

## 1. Push this repo to GitHub

```bash
cd zabbot-app
git init
git add .
git commit -m "Initial import"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(`.env`, `.env.local`, and `node_modules` are already excluded via
`.gitignore` — no secrets are in this repo.)

## 2. Import into AI Studio

1. Go to **ai.studio/build**.
2. Click the **+** (Add files) icon in the prompt box → **Import from GitHub**.
3. Select the repository you just pushed.
4. AI Studio will transform it into its runtime-compatible format and open
   it in Build mode.

## 3. Provision a Postgres database

This app uses Prisma against Postgres. Fastest option: create a free
project at [neon.tech](https://neon.tech) (already a dependency via
`@neondatabase/serverless`) and copy its connection string.

## 4. Add secrets

In AI Studio, open **Settings > Secrets** and add every key listed in
`.env.example`:

| Key | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string (Neon or other) |
| `NEXTAUTH_SECRET` | Session encryption — generate with `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Your deployed app URL (or preview URL while iterating) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth sign-in |
| `NEXT_PUBLIC_APP_URL` | Public base URL used client-side |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Image uploads |
| `SENDGRID_API_KEY` / `EMAIL_FROM` | Transactional email |
| `OPENAI_API_KEY` | Powers the AI Hub / mascot features (Ore, Owe, Para) |

`GEMINI_API_KEY` is not required unless you swap the AI Hub over to the
Gemini API instead of OpenAI — AI Studio will add it automatically only if
you wire in Gemini calls.

## 5. Run migrations once, against your new database

AI Studio's agent can run terminal commands for you — ask it to run, or run
locally against the same `DATABASE_URL`:

```bash
npx prisma migrate deploy
npx prisma db seed   # optional: loads prisma/seed.ts sample data
```

## 6. Package manager note

This repo uses `pnpm` (`packageManager: pnpm@10.33.0` in `package.json`,
plus `pnpm-workspace.yaml`). AI Studio's runtime typically installs with
npm. If the import step re-resolves dependencies with npm, that's fine —
`package.json` scripts don't depend on pnpm specifically. If you hit an
install error referencing `pnpm-workspace.yaml` or `onlyBuiltDependencies`,
just delete that file and `pnpm-lock.yaml` post-import and let AI Studio
regenerate a lockfile with npm.

## 7. Structure reminder (for prompting the AI Studio agent)

- Landing page: `app/app/page.tsx` + `app/components/landing/*`
- Dashboard: `app/app/dashboard/page.tsx` + `app/components/dashboard/*`
- Auth: `app/lib/auth.ts`, `app/middleware.ts` (protects `/dashboard/*`)
- API routes: `app/app/api/*`
- Prisma schema: `prisma/schema.prisma`, migrations in `prisma/migrations`

When prompting the AI Studio agent for changes, refer to these paths
directly (e.g. "update `app/components/dashboard/JourneyPath.tsx`") — it
gets more reliable edits than vague descriptions.
