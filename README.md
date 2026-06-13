# AthleteLink

Recruiting platform for international student-athletes. Build a public recruiting
profile, find college matches (Reach / Target / Safety), track coach conversations
in a CRM, and generate coach emails.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Supabase (Auth +
Postgres + RLS) · recharts.

> Routing note: this project is on **Next.js 14**, which uses **`middleware.ts`**.
> (`proxy.ts` is only for Next.js 16+. Do not rename the file here.)

---

## 1. Install & run locally

```bash
npm install
cp .env.example .env.local      # then fill in the values (see step 4)
npm run dev                     # http://localhost:3000
```

## 2. Create a Supabase project

1. Go to https://supabase.com -> New project.
2. When it's ready, open **Project Settings -> API** and copy:
   - **Project URL** -> `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key -> `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 3. Run the SQL

In the Supabase **SQL Editor**:

1. Paste the contents of `supabase/schema.sql` and **Run**.
   (It's re-runnable - it drops and recreates tables, RLS, and the signup trigger.)
2. Paste the contents of `supabase/seed_schools.sql` and **Run** (110 demo schools).

This creates `profiles`, `athletes`, `schools`, `crm_entries`, `generated_emails`
with Row Level Security so each user only sees their own data, plus public read for
published profiles.

## 4. Environment variables (local)

Put these in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ANTHROPIC_API_KEY=            # optional; blank = template emails
```

## 5. Supabase Auth setup (important - this is what fixes login)

**Authentication -> URL Configuration:**
- **Site URL:** `http://localhost:3000` for local, or your Vercel URL in production.
- **Redirect URLs (add all of these):**
  - `http://localhost:3000/auth/callback`
  - `https://YOUR-APP.vercel.app/auth/callback`

**Email/password testing tip:** by default Supabase requires email confirmation.
For fast local testing go to **Authentication -> Providers -> Email** and turn
**"Confirm email" off**, or just click the confirmation link that lands on
`/auth/callback`.

### Google OAuth (optional)
1. **Authentication -> Providers -> Google** -> enable, paste your Google OAuth
   client ID and secret (from Google Cloud Console).
2. In Google Cloud, add the Supabase callback as an authorized redirect URI
   (shown in the Supabase Google provider screen, looks like
   `https://YOUR-PROJECT.supabase.co/auth/v1/callback`).
3. Make sure your app's `/auth/callback` URLs (above) are in Supabase Redirect URLs.

## 6. Deploy to Vercel

1. Push this folder to a GitHub repo.
2. https://vercel.com -> New Project -> import the repo.
3. **Environment Variables** (Project -> Settings -> Environment Variables) - add:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL` = your real Vercel URL (e.g. `https://athletelink.vercel.app`)
   - `ANTHROPIC_API_KEY` (optional)
4. Deploy. Then go back to **Supabase -> Auth -> URL Configuration** and add your
   Vercel URL as the Site URL and add `https://YOUR-APP.vercel.app/auth/callback`
   to Redirect URLs.
5. Share the **production** URL (`https://YOUR-APP.vercel.app`), not localhost.

### "My friend gets a 404 from the link" - likely causes
- You shared a **`localhost:3000`** link (only works on your machine).
- You shared a **Vercel preview/branch** URL that has since been torn down - share
  the **Production** URL from the Vercel dashboard.
- The **deploy failed** (check the Vercel build logs) so the route isn't live.
- A `/player/<slug>` link where the profile is **not public** or the slug is wrong
  -> that correctly 404s. Toggle "Profile is public" on the Profile page.
- Supabase **Site URL / Redirect URLs** still point at localhost, so login bounces.

---

## What was broken before, and what was fixed

| Area | Was | Now |
| --- | --- | --- |
| `/auth/callback` | **Missing** -> OAuth/magic-link couldn't exchange the code, causing the login loop | Added route that calls `exchangeCodeForSession` |
| `/signup` | Didn't exist (404) | Email/password + Google signup page |
| Login | Magic-link only | Email/password + Google, with errors & loading |
| Logout | No button anywhere | Logout in sidebar + Settings |
| Profile/CRM/Dashboard/Emails | Demo data only (nothing saved) | Wired to Supabase with RLS; persists across refresh |
| Public profile | Showed demo data | Server-fetches real published profile, 404s if missing/private |
| CRM | Add/move local only, no edit/delete | Add, edit, delete, drag-to-move - all persisted |
| Protected routes | `/settings` unprotected; authed users could open `/login` | Fixed in `middleware.ts` |
| DB | No `profiles` table / signup trigger | Added; CRM/emails FK to `auth.users` so inserts work before a profile exists |

## Manual test checklist

- [ ] **Signup:** create an account at `/signup` (confirm email if required).
- [ ] **Login:** log in at `/login`; lands on `/dashboard`.
- [ ] **Refresh while logged in:** stays logged in.
- [ ] **Protected route logged out:** open `/dashboard` in a private window -> redirects to `/login`.
- [ ] **Profile save:** fill `/profile`, Save -> reload -> values persist; set a slug; check "public".
- [ ] **Public profile:** open `/player/<slug>` in a logged-out window -> loads; unpublish -> 404.
- [ ] **PDF resume:** "Download PDF resume" opens the print dialog.
- [ ] **College match:** `/matches` returns Reach/Target/Safety, filters work, no crash.
- [ ] **CRM:** add a school, drag between columns, edit, delete; reload -> persists.
- [ ] **Email generator:** pick type + school + coach -> draft appears, Copy works.
- [ ] **Dashboard stats:** reflect your real CRM entries; empty state shows when none.
- [ ] **Logout:** click Log out -> back to `/login`; protected routes blocked again.
- [ ] **Another browser:** log in from a second browser -> your data loads.
- [ ] **Production:** repeat login + a profile save on the deployed Vercel URL.

## Known limitations (MVP)

- The 110 schools used by the match engine are bundled in `src/data/schools.ts`
  (the `schools` DB table + seed exist for future server-side use). Match runs
  client-side and is deterministic.
- School records don't yet store per-sport availability or a separate
  competitiveness score; athletic fit is derived from NCAA division.
- App routes use `/matches` (plural) consistently.
- AI emails require `ANTHROPIC_API_KEY`; without it the template generator is used.
- "Schools by division" dashboard chart is omitted because division isn't stored
  on CRM rows in this MVP.
