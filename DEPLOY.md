# Deploy RA Ecosun to Render (Free Tier)

This guide takes you from `raecosun.com` idea → **live on the internet for $0** in about 30 minutes.

---

## Stack recap
- **Backend**: FastAPI on Render Web Service (free)
- **Frontend**: React static site on Render (free)
- **Database**: MongoDB Atlas free cluster (M0, 512 MB)
- **Email**: Resend free tier (3,000 emails/month)

---

## Step 1 — Push code to GitHub
1. In the Emergent chat, click **"Save to GitHub"** at the top-right.
2. Approve the GitHub app and create a new repo, e.g. `raecosun`.
3. Wait for the commit to land — verify the repo has `/app/backend`, `/app/frontend`, and `/app/render.yaml`.

> Note: Render reads the `render.yaml` at the repo root. If Emergent commits your project under `/app`, either move files up or point Render's blueprint at the `app/` subfolder (Render allows this).

---

## Step 2 — Create a free MongoDB Atlas cluster
1. Sign up at **https://cloud.mongodb.com** (free forever tier).
2. **Create → M0 (free)** → choose the closest region (Frankfurt/AWS is a good pick for KSA).
3. **Database Access** → Add DB User → username `raecosun`, generate a strong password. **Copy it.**
4. **Network Access** → Add IP → `0.0.0.0/0` (allow from anywhere — needed for Render).
5. **Databases → Connect → Drivers → Copy** the SRV connection string, e.g.
   ```
   mongodb+srv://raecosun:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
6. Replace `<password>` with the real password. Keep this string safe — you'll paste it into Render.

---

## Step 3 — Get a Resend API key
1. Sign up at **https://resend.com** (free tier: 3,000 emails/month).
2. **API Keys → Create API Key** → name it "RA Ecosun Production" → copy the `re_xxxxxx` key.
3. **Domains** (optional but recommended for professional-looking emails):
   - Add `raecosun.com`, add the SPF/DKIM/DMARC records Resend gives you at your DNS provider.
   - Once verified, set `RESEND_FROM_EMAIL=noreply@raecosun.com` in Render.
   - **Skip this step for now** — the app defaults to `onboarding@resend.dev` which works instantly.

---

## Step 4 — Deploy the Render Blueprint
1. Sign up at **https://render.com** with your GitHub account.
2. **New +** → **Blueprint**.
3. Pick the `raecosun` GitHub repo.
4. Render will detect the `render.yaml` and show two services:
   - `raecosun-api` (Python web service)
   - `raecosun-web` (Static site)
5. It will ask for the **`sync: false`** secrets. Paste:
   - `MONGO_URL` → your Atlas SRV string from Step 2
   - `RESEND_API_KEY` → your Resend key from Step 3
6. Click **Apply**. Render will build both services in parallel (~5–8 minutes).

---

## Step 5 — Wire the frontend to the backend
Once both services are live, Render automatically injects the backend URL into the frontend as `REACT_APP_BACKEND_URL` (see `render.yaml`, `fromService` block). If for any reason it doesn't:
1. Go to `raecosun-web` → **Environment** → add `REACT_APP_BACKEND_URL` = `https://raecosun-api.onrender.com`.
2. **Manual Deploy → Clear build cache & deploy** to rebuild the frontend with the correct URL.

Also lock down CORS on the backend:
1. Go to `raecosun-api` → **Environment** → set `CORS_ORIGINS` = `https://raecosun-web.onrender.com` (and later your custom domain, comma-separated).
2. The service redeploys automatically.

---

## Step 6 — Smoke test
- Visit `https://raecosun-web.onrender.com` → hero should load
- Submit the contact form → check your inbox for the auto-reply and Raees's inbox for the owner notification
- Log in at `/admin/login` with the `ADMIN_PASSWORD` Render generated for you (find it in `raecosun-api` → Environment → reveal value)
- Save that password somewhere safe

---

## Step 7 — Connect raecosun.com (free)
1. On Render, go to `raecosun-web` → **Settings → Custom Domains → Add Custom Domain**.
2. Enter `raecosun.com` and `www.raecosun.com`.
3. Render shows you two DNS records:
   - `A` record for the apex (`@`)
   - `CNAME` for `www` pointing at `raecosun-web.onrender.com`
4. Log in to your DNS provider (GoDaddy / Namecheap / Cloudflare etc.), add those records, delete conflicting old A records.
5. Render auto-issues a free Let's Encrypt SSL certificate once DNS resolves (5–30 min).

---

## Free tier caveats — read this
- **Cold starts**: after **15 minutes of inactivity**, the backend spins down. The first request after that takes **30–60 seconds** to wake up. For a low-traffic marketing site this is usually fine, but any visitor hitting the site during a cold period will feel it. **Fix: upgrade to Render Starter ($7/mo)** or ping the backend every 10 min with a free cron service like **cron-job.org**.
- **Bandwidth**: 100 GB/month on the free static site — plenty for a marketing site.
- **Build minutes**: 500 build minutes/month — plenty.
- **MongoDB Atlas M0**: 512 MB storage, shared CPU — fine for thousands of inquiries.

---

## Updating the site later
Push a commit to your GitHub `main` branch → Render auto-deploys both services in ~3–5 minutes. No manual step.

---

## Rollback
On Render, each service has a **Deploys** tab with a "Rollback to this deploy" button next to any previous successful build.

---

## When you outgrow free
- Backend cold starts too annoying → **Render Starter $7/mo** removes the sleep behavior
- Traffic spikes → scale the plan
- Need more DB → Atlas M10 (~$60/mo) for dedicated resources

For a company like RA Ecosun, my honest recommendation: run free for the first 2–3 months to prove it out, then move the backend to Starter ($7/mo) once you have real inbound traffic.
