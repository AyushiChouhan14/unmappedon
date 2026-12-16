#!/usr/bin/env node
/**
 * Builds one HTML page per trip from data/trips.json into trips/{slug}.html
 * Usage: node scripts/build-trips.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PHONE = "918965833487";
const BOOK =
  "Pay a small advance to confirm your seat. Payment details are shared on WhatsApp.";
const CANCEL = "Refund rules are shared in writing before you pay.";

const COLORS = {
  kutch: ["#1d3b4a", "#47d1bd"],
  manali: ["#1b2f55", "#5b9bf5"],
  bhutan: ["#2a2350", "#9db8ff"],
};
const IMG_SIZE = {
  kutch: [750, 450],
  manali: [1024, 768],
  bhutan: [1080, 720],
};

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function waMsg(t) {
  return encodeURIComponent(
    `Hi UnmappedOn, I want to book the ${t.name} trip (${t.date}).`
  );
}

function imgPath(t) {
  return t.image.startsWith("/") ? t.image : "/" + t.image;
}

function page(t) {
  var c = COLORS[t.slug] || ["#1b2f55", "#2f7fee"];
  var img = imgPath(t);
  var size = IMG_SIZE[t.slug] || [1200, 800];
  var wa = `https://wa.me/${PHONE}?text=${waMsg(t)}`;
  var title = `${t.name} – ${t.date} | UnmappedOn`;
  var desc = `${t.blurb} ${t.days}, from ${t.price} per person. Starts in ${t.start}. Group trip with UnmappedOn.`;
  var days = t.plan
    .map(
      (step, i) => `
        <li class="trip-day">
          <b class="trip-day-num" aria-hidden="true">${i + 1}</b>
          <div>
            <h3>Day ${i + 1}</h3>
            <p>${esc(step)}</p>
          </div>
        </li>`
    )
    .join("");
  var included = t.included.map((x) => `<li>${esc(x)}</li>`).join("");
  var excluded = t.excluded.map((x) => `<li>${esc(x)}</li>`).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#050505">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:image" content="${esc(img)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700;800&family=Caveat:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body class="trip-page">
<a class="skip" href="#content">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="bk" viewBox="0 0 64 36"><circle cx="11" cy="26" r="8"/><circle cx="53" cy="26" r="8"/><path d="M11 26l11-12h18l13 12M22 14l-4-7h-7M40 14l-3-6h-7M28 26l8-12"/></symbol></svg>
<div class="grain" aria-hidden="true"></div>

<header>
  <div class="wrap nav">
    <a href="/" class="logo"><span class="u">U</span>nmapped<b>On</b></a>
    <a class="callnow" href="tel:+${PHONE}" aria-label="Call now"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11 11 0 003.5.56 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.56 3.5a1 1 0 01-.25 1z"/></svg><span>Call now</span></a>
    <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    <nav class="links" id="links">
      <a href="/#trips">Upcoming trips</a>
      <a href="/#trips">India trips</a>
      <a href="/#trips">International trips</a>
      <a href="/#soon">Coming soon</a>
      <a href="/#memories">Memories</a>
      <a href="/#blogs">Blogs</a>
      <a href="/#about">About us</a>
    </nav>
  </div>
  <div class="road"><i id="fill"></i><svg class="bk rider" id="rider" viewBox="0 0 64 36"><use href="#bk"/></svg></div>
</header>

<main id="content" tabindex="-1">
  <div class="trip-hero" style="--trip-a:${c[0]};--trip-b:${c[1]}">
    <img class="trip-hero-img" src="${esc(img)}" alt="${esc(t.name)}" width="${size[0]}" height="${size[1]}" fetchpriority="high" decoding="async" onerror="this.remove()">
    <div class="trip-hero-shade"></div>
    <div class="wrap trip-hero-copy">
      <a class="trip-back" href="/#trips">← All trips</a>
      <span class="stamp">${esc(t.where)}</span>
      <h1>${esc(t.name)}</h1>
      <p>${esc(t.blurb)}</p>
    </div>
  </div>

  <section class="trip-facts-sec">
    <div class="wrap">
      <ul class="trip-facts">
        <li><span>When</span><strong>${esc(t.date)}</strong></li>
        <li><span>Length</span><strong>${esc(t.days)}</strong></li>
        <li><span>Price</span><strong>${esc(t.price)}</strong><small>per person</small></li>
        <li><span>Starts at</span><strong>${esc(t.start)}</strong></li>
        <li><span>Difficulty</span><strong>${esc(t.level)}</strong></li>
      </ul>
    </div>
  </section>

  <section>
    <div class="wrap trip-layout">
      <div>
        <div class="sec-head">
          <h2>Day by day</h2>
          <p>A calm route. Plans can shift a little with weather and road conditions.</p>
        </div>
        <ol class="trip-days">${days}
        </ol>
      </div>
      <aside class="trip-aside">
        <div class="trip-box">
          <h2>Included</h2>
          <ul>${included}</ul>
        </div>
        <div class="trip-box">
          <h2>Not included</h2>
          <ul>${excluded}</ul>
        </div>
        <a class="btn gold trip-book" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a>
      </aside>
    </div>
  </section>

  <section class="trip-know-sec">
    <div class="wrap">
      <div class="sec-head">
        <h2>Good to know</h2>
        <p>Clear details before you pack.</p>
      </div>
      <ul class="checks">
        <li class="check">
          <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
          <div><h3>Starts at ${esc(t.start)}</h3><p>Make your own way here. I’ll share exact meet-up details on WhatsApp.</p></div>
        </li>
        <li class="check">
          <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
          <div><h3>${esc(t.level)}</h3><p>Tell me if you’re unsure about fitness or pace. We’ll plan around the group.</p></div>
        </li>
        <li class="check">
          <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
          <div><h3>Booking</h3><p>${esc(BOOK)}</p></div>
        </li>
        <li class="check">
          <span class="tick" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
          <div><h3>Cancellation</h3><p>${esc(CANCEL)}</p></div>
        </li>
      </ul>
    </div>
  </section>

  <section>
    <div class="wrap">
      <div class="sec-head">
        <h2>Questions, answered</h2>
        <p>Still unsure? Message me and I’ll reply personally.</p>
      </div>
      <div class="faq">
        <details>
          <summary>Can I join if I don’t know anyone?</summary>
          <p>Yes. Most travellers come alone. Groups are small, and I help everyone settle in on day one.</p>
        </details>
        <details>
          <summary>What is included in the ${esc(t.price)} price?</summary>
          <p>Shared stay, local transport during the trip, your trip host and group activities. Travel to ${esc(t.start)}, meals and personal spends are usually separate — see the lists above.</p>
        </details>
        <details>
          <summary>How do I book a spot?</summary>
          <p>Tap Book on WhatsApp with the trip name and date already filled. I’ll confirm availability and share the next steps.</p>
        </details>
        <details>
          <summary>Can I bring my friends?</summary>
          <p>Absolutely. Friend groups are welcome, and you’ll still meet new people along the way.</p>
        </details>
        <details>
          <summary>What if plans change on the road?</summary>
          <p>Weather and roads can shift things. I’ll keep you updated, and we adjust together as a group.</p>
        </details>
      </div>
      <div class="trip-cta">
        <h2>Ready for ${esc(t.name)}?</h2>
        <p>${esc(t.date)} · ${esc(t.days)} · ${esc(t.price)} per person</p>
        <a class="btn gold" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a>
      </div>
    </div>
  </section>
</main>

<footer>
  <svg class="topo-bg" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <path d="M-40 300C160 240 280 360 470 290S760 140 950 200 1160 140 1240 100"/>
    <path d="M-40 240C180 170 300 310 480 240S780 90 960 150 1170 90 1240 50"/>
    <path d="M-40 340C140 290 260 390 460 330S740 190 930 250 1140 190 1240 150"/>
  </svg>
  <div class="wrap fg">
    <div><div class="logo"><span class="u">U</span>nmapped<b>On</b></div><p>Group trips for people who’d rather be there. Hosted by your guide and friend.</p></div>
    <div><h2 class="foot-h">Explore</h2><a href="/#trips">Trips</a><a href="/#soon">Coming soon</a><a href="/#memories">Memories</a><a href="/#blogs">Blogs</a><a href="#" id="pol">Policies</a></div>
    <div><h2 class="foot-h">Talk to us</h2><a href="tel:+${PHONE}">+91 8965833487</a><a href="https://wa.me/${PHONE}" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.instagram.com/unmapped.on?cnvx=ZHNtZzV6cTltdGdr&amp;utm_source=qr" target="_blank" rel="noopener">Instagram</a></div>
  </div>
  <div class="wrap copy"><span>© 2026 UnmappedOn. All rights reserved.</span><span>Ride on.</span></div>
</footer>

<div class="trip-sticky">
  <div class="trip-sticky-inner">
    <div class="trip-sticky-meta"><strong>${esc(t.price)}</strong><span>${esc(t.date)}</span></div>
    <a class="btn gold" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a>
  </div>
</div>

<a class="wa" href="${wa}" target="_blank" rel="noopener" aria-label="Book ${esc(t.name)} on WhatsApp"><svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5 13.6c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-3-1.2-4.9-4.2-5.1-4.4-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.8 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.4.2.5.3.1.2.1.8-.1 1.3z"/></svg></a>

<script src="/js/trip.js" defer></script>
</body>
</html>
`;
}

const trips = JSON.parse(readFileSync(join(root, "data/trips.json"), "utf8"));
mkdirSync(join(root, "trips"), { recursive: true });
for (const t of trips) {
  if (!t.slug) throw new Error("Trip missing slug: " + t.name);
  const out = join(root, "trips", t.slug + ".html");
  writeFileSync(out, page(t));
  console.log("wrote", out);
}
console.log("Done:", trips.length, "trip pages");
