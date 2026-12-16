# UnmappedOn

**Leave The Map Behind.**

UnmappedOn is a real group-travel brand run by one host from **Bhopal, India**. This repo is the marketing website: home page, trip detail pages, WhatsApp booking, and contact links.

**Instagram:** [instagram.com/unmapped.on](https://www.instagram.com/unmapped.on)

---

## What the site does

- Home page with trips, how it works, coming soon, memories, blogs, FAQ, about, and contact
- One page per trip under `trips/` (Kutch, Manali, Bhutan) with itinerary and WhatsApp booking
- Direct **call**, **WhatsApp**, and **Instagram** links
- No backend — static HTML, CSS, and JavaScript

---

## Project structure

```
UnmappedOn/
├── index.html              # Home page
├── css/style.css           # Design system and all styles
├── js/
│   ├── main.js             # Home page (trips, memories, scroll, Lenis)
│   └── trip.js             # Trip detail pages (nav, policies)
├── data/
│   ├── trips.json          # Trip cards and detail content
│   └── memories.json       # Memories gallery items
├── trips/                  # Generated trip pages
│   ├── kutch.html
│   ├── manali.html
│   └── bhutan.html
├── scripts/build-trips.mjs # Builds trips/*.html from trips.json
├── images/                 # Trip photos (+ optional host.jpg)
├── video/
│   ├── hero.mp4            # Hero background video
│   └── hero-poster.jpg     # Poster while video loads
└── .cursor/rules/          # Brand and coding rules for Cursor
```

---

## How to run it locally

You do **not** need a build step to preview the site.

1. Open this folder in Cursor or VS Code.
2. Use **Live Server** (or any static server) on the project root.
3. Open `index.html` — usually `http://127.0.0.1:5500`.

Root-relative paths on trip pages (`/css/…`, `/trips/…`) work when the site is served from the project root (Live Server, Netlify, GitHub Pages). Opening files via `file://` will break those links.

---

## How to update content

### Trips — `data/trips.json`

Each trip needs: `name`, `slug`, `where`, `type` (`india` or `intl`), `upcoming`, `date`, `days`, `price`, `blurb`, `image`, `start`, `level`, `plan`, `included`, `excluded`.

- **Edit a trip:** change fields in `data/trips.json`, save.
- **Add a trip:** copy an object, set a unique `slug`, add `images/{slug}.jpg`, then rebuild trip pages (below).
- **Remove a trip:** delete its object from the JSON and delete `trips/{slug}.html` if it exists.

After changing trip content that appears on detail pages, regenerate:

```bash
node scripts/build-trips.mjs
```

Run this whenever you add or edit a trip’s detail content so `trips/*.html` stays in sync. The home page reads `trips.json` directly, so card text updates without rebuilding — but the dedicated trip pages do not.

### Memories — `data/memories.json`

Placeholder cards use `cap`, `h`, `c` (colours), and `icon`. To show a real photo, add `"src": "images/your-photo.jpg"` (and optional `"w"` / `"h"`).

### Host photo

Optional: save `images/host.jpg`. If it is missing, About shows the blue circle with a **U** — no broken image.

### Hero video

- Video: `video/hero.mp4`
- Poster: `video/hero-poster.jpg`  
Paths are set on the `<video>` in `index.html` (`data-src` and `poster`). Prefer MP4 (H.264); keep the file size practical for mobile.

### Phone number

Public number: **+91 8965833487**

Update it in:

1. `js/main.js` — `var PHONE = "918965833487"`
2. `scripts/build-trips.mjs` — `PHONE` constant, then re-run the build
3. Every `tel:+918965833487` and `https://wa.me/918965833487` link in `index.html` (and regenerated trip pages)

---

## Brand colours

| Colour | Hex | Role |
| --- | --- | --- |
| Black | `#050505` | Main background |
| Royal sky blue | `#2a72e0` | Accent (buttons, links, logo) |
| Sand | `#d4c4a8` | Ticket / stamp details |

Defined as CSS variables in `css/style.css` (`--color-accent`, `--bg`, `--sand`, and short aliases like `--blue`).

---

## How to deploy

Static site — no build command required for hosting (optional: run `node scripts/build-trips.mjs` before deploy if you changed trips).

### Netlify

Connect the GitHub repo or drag the project folder onto Netlify Drop. Publish directory: project root.

### GitHub Pages

1. Push to GitHub (this repo already has `origin`).
2. **Settings → Pages** → deploy from `main`, folder `/`.
3. Open the Pages URL once it builds.

### Cloudflare Pages / Vercel

Connect the repo, publish directory = root, no build command (or set build to `node scripts/build-trips.mjs` if you want pages regenerated on each deploy).

---

## Before going live

- [ ] Trip dates, prices, and day plans are correct in `data/trips.json`
- [ ] Trip pages rebuilt after JSON edits (`node scripts/build-trips.mjs`)
- [ ] Trip photos load; hero video/poster paths work
- [ ] Phone is **+91 8965833487** on home and trip pages
- [ ] WhatsApp and Instagram links work on a phone
- [ ] Optional: add `images/host.jpg` and real memory photos
- [ ] Share preview (title / description / OG image) looks right

---

## Contact

- **Phone:** +91 8965833487  
- **WhatsApp:** [wa.me/918965833487](https://wa.me/918965833487)  
- **Instagram:** [unmapped.on](https://www.instagram.com/unmapped.on)

---

Made with care in Bhopal · UnmappedOn
