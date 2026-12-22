# Supabase setup (guestbook)
1. Create a free project at supabase.com.
2. SQL Editor > New query > paste `schema.sql` > Run.
3. Project Settings > API: copy the **Project URL** and the **anon / publishable** key (never the service_role key).
4. Local: `cp .env.example .env.local`, fill `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, restart `npm run dev`.
5. Deploy: GitHub repo > Settings > Secrets and variables > Actions > add the same two names as repository secrets.
6. Moderate: Table Editor > `guestbook_signatures` > tick `approved` on rows you want public. Unapproved rows are invisible to visitors.

Protection: RLS lets anonymous users read approved rows only; all writes go through `submit_signature` (PNG format and size checks, 3 signatures per IP-hash per hour, 200 pending per day). The browser also enforces a 60-second cooldown. Rate limits are best-effort, not a CAPTCHA; add Cloudflare Turnstile later if spam appears.
Until the variables are set, the site shows a clearly labelled preview mode that saves only to the visitor's own browser.
