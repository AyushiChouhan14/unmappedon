# UnmappedOn

**Leave The Map Behind.**

UnmappedOn is a real group-travel brand run by one host from **Bhopal, India**. The idea is simple: plan the trip, handle the details, and travel with the group so people can show up solo or with friends and leave with a crew.

This repo is the marketing website for that brand — a single-page site with upcoming trips, WhatsApp booking, memories, FAQs, and contact links.

**Instagram:** [instagram.com/unmapped.on](https://www.instagram.com/unmapped.on)

---

## What this website does

The site (`index.html`) is a one-page landing experience that:

- Shows **upcoming / India / international** trips
- Lets visitors open trip details and start a booking chat on **WhatsApp**
- Links to **call**, **WhatsApp**, and **Instagram**
- Highlights **coming soon** ideas (Unmapped Garage, Unmapped Original)
- Shows a **memories** gallery and short blog-style cards
- Answers common questions in an FAQ

There is no backend or database. Everything lives in `index.html` plus files in `images/` and `video/`.

---

## What makes it different

| Typical travel site | UnmappedOn |
| --- | --- |
| Agency / many guides | One host with you on every trip |
| Book online, talk later | Direct WhatsApp and phone |
| Big groups | Small groups (about 10–15 people) |
| Place-first | People-first — solo travellers are welcome |

---

## Current trips

| Trip | When | Length | Notes |
| --- | --- | --- | --- |
| **Kutch, Gujarat** | March 2027 | 5 days | White salt desert, villages, sunsets |
| **Manali** | July 2027 | 6 days | Valleys, Solang, mountain roads |
| **Bhutan** | March 2027 | 8 days | Paro, Thimphu, Tiger’s Nest hike |

Prices and day plans live in the trip data inside `index.html` (see “How to update trips” below).

---

## Project structure

```
UnmappedOn/
├── index.html          # The whole website (HTML + CSS + JS)
├── images/             # Trip photos and host photo
│   ├── Kutchpic.jpg
│   ├── manalipic.jpg
│   ├── Bhutanpic.jpeg
│   └── host.jpg        # optional host photo
├── video/              # Hero / promo video
│   └── My Movie.mp4
└── README.md           # This file
```

---

## How to run it locally (Live Server)

You do **not** need Node, npm, or a build step.

### Option A — VS Code / Cursor Live Server (easiest)

1. Open this folder in VS Code or Cursor.
2. Install the **Live Server** extension if you don’t have it.
3. Right-click `index.html` → **Open with Live Server**.
4. Your browser opens a local preview (usually something like `http://127.0.0.1:5500`).

### Option B — Open the file directly

Double-click `index.html` to open it in a browser. Live Server is better for testing links and video, but a direct open works for a quick look.

---

## How to update content

### Update trips

Trips are defined in a JavaScript array near the bottom of `index.html`, in a variable called `TRIPS` (look for the comment / `var` near the phone number).

Each trip has fields like:

- `name`, `date`, `days`, `price`, `blurb`
- `img` — path to a photo in `images/`
- `type` — `"india"` or `"intl"`
- `up` — `true` if it should show under **Upcoming trips**
- `plan` — day-by-day list
- `exc` — what’s not included

**To change a trip:** edit those fields and save.  
**To add a trip:** copy an existing trip object, paste a new one into the array, and fill in the new details.  
**To remove a trip:** delete that whole object from the array (watch the commas).

### Update photos

1. Put your image file in the `images/` folder (e.g. `images/new-trip.jpg`).
2. Point the trip’s `img` field to that path, e.g. `"images/new-trip.jpg"`.
3. Optional host photo: save as `images/host.jpg` (the About section already looks for it).

Tip: use JPG/JPEG/WebP, keep files reasonably sized so the page stays fast.

### Update the video

1. Put your video in the `video/` folder (or replace the existing file).
2. In `index.html`, find the hero `<video>` tag (`id="vid"`) and set `src` to your file path, for example:

   ```html
   <video id="vid" class="bgvid" src="video/My Movie.mp4" muted loop playsinline autoplay preload="auto"></video>
   ```

3. Prefer MP4 (H.264) for widest browser support. Keep the file size practical for mobile visitors.

### Update the phone number

The public number is **+91 8965833487**.

Change it in **all** of these places in `index.html`:

1. The JS constant near the bottom:

   ```js
   var PHONE = "918965833487"; // country code + number, no + or spaces
   ```

2. Every `tel:+918965833487` link (Call now, contact section, footer).
3. Every `https://wa.me/918965833487` WhatsApp link.

If you only change one place, some buttons will still show the old number.

---

## Brand colours

| Colour | Hex | Role |
| --- | --- | --- |
| Black | `#050505` | Main background |
| Royal sky blue | `#2f7fee` | Accent (logo highlight, buttons, links) |

These are set as CSS variables at the top of `index.html`:

```css
--bg: #050505;
--blue: #2f7fee;
```

---

## How to deploy for free

Because this is a static site (just HTML + assets), you can host it for free on:

### Netlify (Drop)

1. Go to [netlify.com](https://www.netlify.com) and sign up.
2. Drag and drop this whole project folder onto Netlify Drop, **or** connect a GitHub repo.
3. Netlify gives you a free URL. You can add a custom domain later.

### GitHub Pages

1. Push this project to a GitHub repository.
2. Repo **Settings** → **Pages**.
3. Set the source to the branch that contains `index.html` (usually `main`), root folder `/`.
4. After a minute, open the GitHub Pages URL.

### Cloudflare Pages / Vercel

Same idea: connect the repo (or upload the folder) and set the publish directory to the project root. No build command needed.

---

## Before going live — checklist

Use this before you share the site publicly:

- [ ] All three trip cards show the correct **dates, prices, and day plans**
- [ ] Trip photos load (Kutch, Manali, Bhutan) and look sharp on phone + desktop
- [ ] Hero video path is correct and plays (or remove/hide the video if you’re not ready)
- [ ] Phone number is **+91 8965833487** everywhere (`tel:` links, WhatsApp, and `PHONE` in JS)
- [ ] WhatsApp links open a chat with a sensible starter message
- [ ] Instagram link goes to [instagram.com/unmapped.on](https://www.instagram.com/unmapped.on)
- [ ] “Call now”, floating WhatsApp button, and contact section all work on mobile
- [ ] FAQ and policies text matches what you actually offer (refunds, inclusions, safety)
- [ ] Host photo (`images/host.jpg`) is added if you want a face on the About section
- [ ] Page title and meta description feel right when you share the link (WhatsApp / Instagram preview)
- [ ] You’ve tested on a real phone, not only on a laptop
- [ ] Free host is set up and the live URL opens without a 404

---

## Need help booking a trip?

Travellers should message or call the host:

- **Phone:** +91 8965833487  
- **WhatsApp:** [wa.me/918965833487](https://wa.me/918965833487)  
- **Instagram:** [unmapped.on](https://www.instagram.com/unmapped.on)

---

Made with care in Bhopal · UnmappedOn
