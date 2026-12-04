# Deploying Attested

**Setup:** domain at Namecheap → DNS and hosting on Cloudflare (free plan) → code and CI on GitHub.

```
GitHub repo ──push──▶ Cloudflare Pages builds & deploys ──▶ https://attested.study
     │                     (main = production, other branches = preview links)
     └── GitHub Actions: CI on every PR · monthly data rebuild that opens a PR
```

Everything is static: `npm run build` runs Vite, then `scripts/prerender.mjs`, which writes a ready-made page for every chapter (`/mark/1`), passage (`/gp/11`, `/gp/11/luke`) and the explainer (`/how-it-works`), plus `sitemap.xml` and `robots.txt`. There's no server or database. Cloudflare Pages serves `/mark/1` from `mark/1/index.html`, sends any other path to the app, and `public/_redirects` maps `/GP` to `/gp`. Old links like `#mark-1-2` still work: the app moves them to the new paths.

---

## One-time setup

### 1. Put the code on GitHub

```bash
cd attested
git init -b main
git add .
git commit -m "Attested: the New Testament"
# create an empty repo on github.com (e.g. attested-study), then:
git remote add origin git@github.com:<you>/attested-study.git
git push -u origin main
```

A public repo is recommended: the data is derived from CC BY-SA sources, and publishing it satisfies the share-alike requirement.

### 2. Move DNS to Cloudflare (the domain stays registered at Namecheap)

1. Create a free Cloudflare account → **Add a domain** → `attested.study` → Free plan.
2. Cloudflare shows **two nameservers** (like `xxx.ns.cloudflare.com`). Copy them.
3. Namecheap → **Domain List** → `attested.study` → **Manage** → **Nameservers** → **Custom DNS** → paste both → save.
4. Wait for Cloudflare to email that the domain is **active**. This is often minutes, but can take up to a day.

While you're in Namecheap: turn on **auto-renew** and **two-factor authentication**.

### 3. Create the Cloudflare Pages project

Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → choose the repo.

| Setting | Value |
|---|---|
| Production branch | `main` |
| Framework preset | Vite (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

Save and deploy. You'll get a `*.pages.dev` address; check it works.

### 4. Connect the domain

Pages project → **Custom domains** → **Set up a custom domain** → `attested.study`. Because DNS is already on Cloudflare, it creates the record and the HTTPS certificate for you. Optionally also add `www.attested.study`, then add a redirect rule (**Rules → Redirect Rules**) sending `www` to the bare domain.

### 5. Optional extras

- **Analytics:** Pages project → **Metrics** → enable **Web Analytics**. It's free and cookie-free.
- **Branch protection:** GitHub → Settings → Branches → protect `main` and require the **CI** check to pass before merging.

---

## Getting found in search (free)

1. **Google Search Console** (search.google.com/search-console): add the *domain* property `attested.study`. It gives you a TXT record; add it in Cloudflare DNS. Then go to **Sitemaps** and submit `https://attested.study/sitemap.xml`.
2. **Bing Webmaster Tools** (bing.com/webmasters): sign in and choose **Import from Google Search Console**. That also covers DuckDuckGo and Yahoo, which use Bing.
3. Check a page's link preview with any preview checker (paste `https://attested.study/mark/1`); it should show the title, description and `public/og.png`.
4. Share it where people would genuinely want it (r/AcademicBiblical, textual-criticism forums, NT scholars and podcasts). Links from those sites matter more than anything above.

## The suggestions form

Make a Google Form (forms.google.com) with three questions: *What would you suggest?* (paragraph, required), *Which page or verse?* (short answer), *Email, if you'd like a reply* (short answer). In **Settings**, leave "Collect email addresses" off. Then **Send → link icon → Shorten URL**, copy the `forms.gle/...` link into `SUGGEST_URL` in `src/config.js`, and push. The explainer's "Suggest something" section starts linking to it.

## Day to day

| You want to… | Do this |
|---|---|
| Change the app | Work on a branch, push, open a PR. CI runs; Cloudflare posts a preview link. Merge → live. |
| Update the data from CNTR/BSB | GitHub → **Actions** → **Rebuild data** → **Run workflow**. Review the PR it opens (and its preview link), then merge. It also runs on the 1st of every month. |
| Roll back | Cloudflare Pages → **Deployments** → pick an earlier one → **Rollback**. |
| Run locally | `npm install` then `npm run dev` |

## What's in the repo for this

| File | Purpose |
|---|---|
| `.github/workflows/ci.yml` | Lint, build and data check on every PR and push to `main` |
| `.github/workflows/rebuild-data.yml` | Clones the sources, runs the pipeline, opens a PR if the data changed |
| `pipeline/build_all.sh` | Runs `pipeline/build.py` for every chapter |
| `scripts/check-data.mjs` | Fails the build if any data file is malformed |
| `public/_headers` | Caching: hashed assets cached for good, data revalidated hourly |
| `.nvmrc` | Node version (22) used by CI |

## Rebuilding data on your own machine

```bash
mkdir -p sources && cd sources
git clone --depth 1 https://github.com/Center-for-New-Testament-Restoration/transcriptions
git clone --depth 1 https://github.com/Center-for-New-Testament-Restoration/SR
git clone --depth 1 https://github.com/BSB-publishing/bsb-data
cd ..
ATTESTED_SOURCES=$PWD/sources pipeline/build_all.sh
node scripts/check-data.mjs
```

`sources/` is in `.gitignore`.

## License reminders

- Keep the credit to **Alan Bunning and the Center for New Testament Restoration** on the How it works page. It's required by CC BY-SA 4.0.
- The derived data in `public/data` must stay under CC BY-SA 4.0. `LICENSE-DATA.md` says so; keep it.
- BSB text is public domain; no requirements.
