# Deploy RA Ecosun to Netlify (Everything on Netlify — Free)

Both the React frontend **and** the FastAPI backend now run on Netlify — the backend was refactored into a **Netlify Function** at `/netlify/functions/api.mjs` so the whole app lives on a single Netlify site.

## Stack
- **Frontend**: React static site (Netlify CDN)
- **Backend**: Netlify Function (Node.js serverless, at `/api/*`)
- **Database**: MongoDB Atlas Free tier (M0, 512 MB)
- **Email**: Resend Free tier (3,000 emails/mo)

Cost: **$0**

---

## 1. Push code to GitHub
1. In Emergent, click **"Save to GitHub"** (top-right).
2. Verify the repo has at the root:
   - `netlify.toml`
   - `netlify/functions/api.mjs`
   - `package.json`
   - `frontend/` folder
3. If Emergent commits under an `app/` subfolder, either move files up OR in Netlify **Site settings → Build & deploy → Build settings** set **Base directory** = `app` so Netlify treats that as the project root.

## 2. Create MongoDB Atlas free cluster
- **https://cloud.mongodb.com** → free M0 cluster
- **Database Access**: create user + strong password
- **Network Access**: add `0.0.0.0/0` (allow anywhere, needed for Netlify functions)
- **Connect → Drivers → Node.js** → copy the SRV string
- Replace `<password>` with the real password. Save this.

## 3. Get a Resend API key
- **https://resend.com** → sign up
- **API Keys → Create API Key** → copy `re_xxxxx`
- (Optional) verify **raecosun.com** as a sending domain later; for now the app uses `onboarding@resend.dev`

## 4. Connect the repo to Netlify
- **https://app.netlify.com** → **Add new site → Import an existing project → GitHub**
- Pick your `raecosun` repo
- Netlify reads `netlify.toml` — no manual build settings needed
- Click **Deploy** — the first build will fail because env vars are missing. That's expected.

## 5. Set environment variables (Site settings → Environment variables)
Paste these five:

| Key | Value |
|---|---|
| `MONGO_URL` | your Atlas SRV connection string from step 2 |
| `DB_NAME` | `raecosun` |
| `RESEND_API_KEY` | your Resend key `re_...` |
| `RESEND_FROM_EMAIL` | `onboarding@resend.dev` *(or `noreply@raecosun.com` once you verify the domain in Resend)* |
| `ADMIN_PASSWORD` | pick a strong password (this replaces the default `raecosun2026`) |

Optional overrides (defaults are fine):
- `OWNER_EMAIL` — where inquiry notifications go. Default: `raees.h@raecosun.com`
- `EMAIL_FROM_NAME` — sender name. Default: `RA Ecosun Company`
- `ADMIN_TOKEN` — bearer token for admin API. Default: `ra-ecosun-admin-secret-2026` (change this if `ADMIN_PASSWORD` was changed too)

## 6. Trigger a redeploy
- **Deploys tab → Trigger deploy → Clear cache and deploy**
- Wait ~3–5 minutes
- Netlify will show the live URL, e.g. `raecosuncompany.netlify.app`

## 7. Smoke test
1. Open the live URL — hero loads
2. Scroll to Contact, submit the form → toast "Inquiry sent"
3. Check `raees.h@raecosun.com` for the owner email
4. Check the submitted address for the auto-reply
5. Go to `/admin/login` — enter your `ADMIN_PASSWORD` — you should see the inquiry
6. Toggle **AR** in nav — RTL layout works
7. Open `/projects/p1` — case study renders
8. Open `/brochure` — bilingual brochure with **Download PDF** button

## 8. Connect raecosun.com (free)
- Netlify → **Domain management → Add a domain** → `raecosun.com`
- Netlify shows DNS records
- At your DNS provider add:
  - `A` record for `@` → Netlify's load balancer IP (shown in the panel)
  - `CNAME` for `www` → `raecosuncompany.netlify.app`
- Netlify auto-issues Let's Encrypt SSL after DNS resolves (5–30 min)

## Free tier caveats
- **Functions**: 125,000 invocations/mo, 100 hours runtime/mo — plenty for a marketing site
- **Cold starts**: ~1–2s on first hit after idle (much better than Render's 30–60s)
- **Bandwidth**: 100 GB/mo — plenty

## When something goes wrong
- Open **Netlify → Functions → api** → click a recent invocation → see the log
- Common issues:
  - `MONGO_URL env var is not set` → you didn't set it, or you didn't redeploy after setting it
  - `Resend failed 403` → wrong or missing `RESEND_API_KEY`
  - `Resend failed 422 "from" is not verified` → set `RESEND_FROM_EMAIL=onboarding@resend.dev` until you verify your domain
  - Contact form works but no emails → check the Function log for `[Resend]` lines

## Updating the site later
Push to `main` on GitHub → Netlify auto-deploys in ~2–3 min. That's it.
