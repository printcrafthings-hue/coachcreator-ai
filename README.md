# CoachCreator AI — Cloud Workspace V0.3.1

Web app source: `index.html`. Project: Supabase `ylggsheksptukmznkwoy`.

## Architecture
- Static responsive website (GitHub Pages) with email/password login using Supabase Auth.
- Database: `brands`, `assessments`, `content_items`, `agent_jobs`. Each uses row-level security (RLS) scoped by `user_id`.
- Content generation: Supabase Edge Function `coachcreator-ai` calls Groq with server-only `GROQ_API_KEY`.
- Frontend contains only public Supabase project URL and publishable key. **Never add Groq keys, passwords, service_role or secret keys to this repository.**

## To enable hosting
1. Repository Settings > Pages.
2. In **Build and deployment**, choose **GitHub Actions**.
3. GitHub Actions workflow `.github/workflows/deploy-pages.yml` deploys on pushes to `main`.
4. Public Pages website, if successfully published: https://printcrafthings-hue.github.io/coachcreator-ai/
5. If deployment fails, inspect the **Actions** tab. An attempted automatic Pages enablement returned `Resource not accessible by integration`; the repository owner must first enable Pages in Settings.

## Manual acceptance tests after Pages is live
1. Open the published URL in Chrome and log in using the **Supabase Auth user** created for this project.
2. **Brands**: add a distinct brand name, choose color palette, click **Save brand**; refresh the page and confirm persistence.
3. **Assessment**: complete radio/checkbox choices and save. Refresh and confirm answers persisted.
4. **AI Strategy**: select Generate. Confirm text appears and a `completed` job is recorded. **If it fails**, inspect Supabase Functions logs and the `GROQ_API_KEY` secret.
5. Approve the strategy, then generate a draft in **Content Studio**.
6. Open **Review Center**, approve/revise the draft, then export a CSV.
7. Log out: ensure private brand data cannot be viewed while logged out.
8. Test narrow-screen menu on iPhone/Android.

## Limitations at this milestone
- Actual logged-in end-to-end Groq and database flows have not yet been verified.
- No Drive sync, rendering, automatic posting, automated job queues, or enforced AI-cost budget.
- Repo is public at the time of installation; business data is secured with Auth/RLS, but source code is public.
- Frontend needs a network connection and external ES module CDN.
- Supabase security advisor reported leaked-password protection disabled; review Auth password settings.

## Troubleshooting
- Function endpoint: `https://ylggsheksptukmznkwoy.supabase.co/functions/v1/coachcreator-ai`
- Requires a signed-in user's access token; **do not place your JWT in a public issue or chat**.
- Missing secret, function execution failures, and Groq quota can be reviewed in Supabase Functions logs.
