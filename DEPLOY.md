# Deploying: GitHub + Cloudflare Pages

## 1. Firebase (guestbook) – do this first
1. console.firebase.google.com → Add project → Build → Firestore Database → Create (production mode).
2. Firestore → Rules → paste the contents of `firestore.rules` → Publish.
3. Project settings → General → Your apps → Web (</>) → register → copy the config into `firebase-config.js`.
4. After the site is live: Authentication → Settings → Authorized domains → add your `*.pages.dev` domain (and custom domain).

## 2. GitHub
1. github.com → New repository (e.g. `barson-farewell`) → no README.
2. In this folder:
   git init && git add . && git commit -m "Farewell site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/barson-farewell.git
   git push -u origin main
   (Or on github.com use "uploading an existing file" and drag the folder contents in.)

## 3. Cloudflare Pages
1. dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
2. Framework preset: None. Build command: (leave empty). Build output directory: `/`
3. Save and Deploy → you get https://barson-farewell.pages.dev. Every `git push` redeploys.

## 4. Optional
- Music: add `music/song.mp3` (only music you have rights to).
- GitHub Pages instead: repo Settings → Pages → Deploy from branch `main` / root.
