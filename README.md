# Window Warriors & Home Services — Website

A static site (no build step, no server required) for Window Warriors & Home Services, Houston TX.

```
index.html      Main page
css/style.css   Styles
js/main.js      Nav, animations, gallery lightbox, FAQ, quote form
assets/         Logo + optimized photos used on the site
Media/          Raw source photos (not deployed — see .gitignore)
```

## Preview locally

Just open `index.html` in a browser — no build step needed. Or run a tiny local server so relative paths behave exactly like they will in production:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy — pick one

### Option A: Netlify Drop (fastest, no account needed to try it)

1. Go to **https://app.netlify.com/drop**
2. Drag the whole `Window Warriors Website` folder (except `Media/`, which isn't needed) into the browser window
3. You'll get a live `*.netlify.app` URL instantly

To keep the site (and later attach your domain), create a free Netlify account when prompted — the drop-deployed site can be claimed into your account afterward.

### Option B: Netlify, connected to GitHub (best for ongoing edits)

1. Push this folder to a GitHub repository (see **Push to GitHub** below)
2. At **https://app.netlify.com**, click **Add new site → Import an existing project**
3. Pick the repo. Build settings are already configured in `netlify.toml` (publish directory `.`, no build command needed)
4. Deploy — every future `git push` auto-deploys

### Option C: GitHub Pages (free, no third-party account beyond GitHub)

1. Push this folder to a GitHub repository (see **Push to GitHub** below)
2. In the repo on GitHub: **Settings → Pages**
3. Under **Source**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`
4. Save — GitHub gives you a `https://<username>.github.io/<repo>/` URL within a minute or two

### Option D: Vercel

1. Push this folder to a GitHub repository (see **Push to GitHub** below)
2. At **https://vercel.com/new**, import the repo
3. Framework preset: **Other** (it's static — no build command, no output directory needed)
4. Deploy

## Push to GitHub

```bash
cd "Window Warriors Website"
gh repo create window-warriors-website --public --source=. --remote=origin --push
```

(If you don't have the `gh` CLI, create an empty repo at github.com/new instead, then:)

```bash
git remote add origin https://github.com/<your-username>/window-warriors-website.git
git branch -M main
git push -u origin main
```

## Connecting your real domain (windowwarriorservices.com)

Once deployed on Netlify, Vercel, or GitHub Pages, each platform gives you a **Custom domain** section in its dashboard:

1. Add `windowwarriorservices.com` (and `www.windowwarriorservices.com`) as a custom domain on the host
2. The host will show you DNS records to add (usually an `A` record or `CNAME`)
3. Log into your domain registrar (wherever the domain is currently registered/managed) and add those records
4. DNS changes can take anywhere from a few minutes to 24–48 hours to propagate

This step has to happen in your registrar's dashboard with your own login, so it isn't something that can be scripted from here — but each host's custom-domain flow walks you through it screen by screen.
