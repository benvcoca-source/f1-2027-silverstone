# F1 2027 — Silverstone Trip Site

A single-page site to share the trip plan with the group. Plain HTML/CSS/JS —
no build step, no dependencies to install.

## Files
```
index.html      the whole page
styles.css       design system + layout
script.js        countdown timers, itinerary tabs, mobile nav
assets/          your 4 car/helmet images
```

## Before you publish — update the two target dates
Open `script.js`, find the `TARGETS` block at the top, and update these once
Silverstone confirms the real dates (both are currently best-guess estimates,
labelled as such on the page):

```js
raceDay: new Date("2027-07-04T15:00:00+01:00"),
ticketsOnSale: new Date("2026-09-11T10:00:00+01:00"),
```

## Publish it on GitHub Pages (free, ~5 minutes)

1. **Create the repo**
   - Go to github.com → click the **+** in the top right → **New repository**
   - Name it something like `f1-2027-silverstone`
   - Set it to **Public** (GitHub Pages on a free account needs a public repo)
   - Don't add a README/gitignore here — you already have one
   - Click **Create repository**

2. **Upload the files**
   - On the new repo's page, click **uploading an existing file**
   - Drag in `index.html`, `styles.css`, `script.js`, `README.md`, and the whole `assets` folder
   - Scroll down, click **Commit changes**

3. **Turn on GitHub Pages**
   - In the repo, go to **Settings** → **Pages** (left sidebar)
   - Under **Build and deployment → Source**, choose **Deploy from a branch**
   - Under **Branch**, choose `main` and folder `/ (root)` → **Save**
   - Wait ~1 minute, refresh the page — GitHub will show you the live URL
     (something like `https://yourusername.github.io/f1-2027-silverstone/`)

4. **Share that URL** with the group. Any time you edit a file directly on
   GitHub (or re-upload it), the live site updates automatically within a
   minute or two — no redeploy step needed.

## Making small edits later
Everything is plain text — you can edit `index.html` directly on GitHub
(click the pencil icon on the file) for small copy changes, no local setup
needed. For anything bigger, come back here and I can regenerate the files.
