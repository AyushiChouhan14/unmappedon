var PHONE = "918965833487"; // country code + number, no + or spaces
var TRIPS = [];
var tab = "upcoming";
var grid = document.getElementById("trips-panel");
var tabsEl = document.querySelector("#trips .tabs");

// Card art colours (same look as before; keyed by trip slug)
var COLORS = {
  kutch: ["#1d3b4a", "#47d1bd"],
  manali: ["#1b2f55", "#5b9bf5"],
  bhutan: ["#2a2350", "#9db8ff"]
};
var DEFAULT_COLORS = ["#1b2f55", "#2f7fee"];
var IMG_SIZE = {
  kutch: [750, 450],
  manali: [1024, 768],
  bhutan: [1080, 720]
};

var CANCEL = "Refund rules are shared in writing before you pay.";

var saveData = navigator.connection && navigator.connection.saveData;
var reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;
var coarsePointer = matchMedia("(pointer:coarse)").matches;
var narrowView = matchMedia("(max-width:768px)").matches;
var liteMode = !!(saveData || reduceMotion || (coarsePointer && narrowView));
if (liteMode) document.documentElement.classList.add("lite");

var ICON_PHOTO =
  '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.2-2h5.6L16 6"/></svg>';
var ICON_VIDEO =
  '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="14" height="12" rx="2"/><path d="M17 10l4-2v8l-4-2z"/></svg>';

var dlg = document.createElement("dialog");
dlg.setAttribute("data-lenis-prevent", "");
document.body.appendChild(dlg);

function colorsFor(t) {
  return COLORS[t.slug] || DEFAULT_COLORS;
}

function art(c, img, slug, name) {
  var size = IMG_SIZE[slug] || [800, 500];
  return (
    '<div class="art" style="background:linear-gradient(135deg,' +
    c[0] +
    ',#050505 85%)">' +
    (img
      ? '<img src="' +
        img +
        '" alt="' +
        name +
        '" width="' +
        size[0] +
        '" height="' +
        size[1] +
        '" loading="lazy" decoding="async" onerror="this.remove()">'
      : "") +
    "</div>"
  );
}

function render() {
  var list = TRIPS.filter(function (t) {
    return tab === "upcoming" ? t.upcoming : t.type === tab;
  });
  grid.innerHTML =
    list
      .map(function (t, i) {
        var c = colorsFor(t);
        return (
          '<article class="trip" style="animation-delay:' +
          i * 70 +
          'ms">' +
          art(c, t.image, t.slug, t.name) +
          '<div class="perf" aria-hidden="true"><span class="dash"></span></div>' +
          '<div class="body">' +
          '<span class="stamp">' +
          t.where +
          "</span><h3>" +
          t.name +
          '</h3><div class="route"><span class="route-line" aria-hidden="true"></span><span class="route-days">' +
          t.days +
          '</span></div><div class="meta"><span>' +
          t.date +
          "</span></div><p>" +
          t.blurb +
          "</p>" +
          '<div class="stub"><div class="price">' +
          t.price +
          '<small>per person</small></div><a class="btn gold" href="/trips/' +
          t.slug +
          '.html" aria-label="View details for ' +
          t.name +
          '">View details</a></div></div></article>'
        );
      })
      .join("") ||
    '<p style="color:var(--mute)">No trips here yet. Message us and we’ll plan one.</p>';
}

function setTab(t) {
  tab = t;
  document.querySelectorAll("#trips .tabs [role=tab]").forEach(function (b) {
    var on = b.dataset.tab === t;
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
  });
  var active = document.getElementById("tab-" + t);
  if (active) grid.setAttribute("aria-labelledby", active.id);
  render();
}

function closeMenu() {
  links.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}

var burger = document.getElementById("burger");
var links = document.getElementById("links");

document.querySelectorAll("[data-tab]").forEach(function (el) {
  el.addEventListener("click", function (e) {
    setTab(el.dataset.tab);
    if (
      (el.tagName === "BUTTON" && !el.closest(".tabs")) ||
      el.tagName === "A"
    ) {
      e.preventDefault();
      go(document.getElementById("trips"));
    }
    closeMenu();
  });
});

if (tabsEl) {
  tabsEl.addEventListener("keydown", function (e) {
    var tabs = Array.prototype.slice.call(
      tabsEl.querySelectorAll('[role="tab"]')
    );
    var i = tabs.findIndex(function (b) {
      return b.getAttribute("aria-selected") === "true";
    });
    if (i < 0) return;
    var next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown")
      next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    else return;
    e.preventDefault();
    setTab(tabs[next].dataset.tab);
    tabs[next].focus();
  });
}

burger.addEventListener("click", function () {
  var o = links.classList.toggle("open");
  burger.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", o);
});
links.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", closeMenu);
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && links.classList.contains("open")) closeMenu();
});

function memIcon(type) {
  return type === "video" ? ICON_VIDEO : ICON_PHOTO;
}

function renderMemories(MEM) {
  var mem = document.getElementById("mem");
  MEM.forEach(function (m, i) {
    mem.insertAdjacentHTML(
      "beforeend",
      '<figure class="m" style="--tilt:' +
        ((i % 5) - 2) * 2.2 +
        "deg;--lift:" +
        ((i % 3) - 1) * 10 +
        'px">' +
        (m.src
          ? '<img src="' +
            m.src +
            '" alt="' +
            m.cap +
            '" width="' +
            (m.w || 400) +
            '" height="' +
            (m.h || 500) +
            '" loading="lazy" decoding="async">'
          : '<div class="mph" style="height:' +
            m.h +
            "px;background:linear-gradient(150deg," +
            m.c[0] +
            ',#07080c)">' +
            memIcon(m.icon) +
            "</div>") +
        '<figcaption class="mc">' +
        m.cap +
        "</figcaption></figure>"
    );
  });
}

// ---- about host photo (only show if images/host.jpg loads) ----
(function () {
  var img = document.getElementById("host-photo");
  if (!img) return;
  var probe = new Image();
  probe.onload = function () {
    img.src = "images/host.jpg";
    img.hidden = false;
  };
  probe.onerror = function () {
    img.remove();
  };
  probe.src = "images/host.jpg";
})();

// ---- video ----
var vid = document.getElementById("vid");
var hero = document.getElementById("hero");
var slowNet =
  navigator.connection &&
  /2g/.test(navigator.connection.effectiveType || "");
if (saveData || reduceMotion || slowNet) {
  // Poster only — do not load the video file
  hero.classList.add("hasvid");
} else {
  vid.src = vid.getAttribute("data-src");
  vid.addEventListener("loadeddata", function () {
    hero.classList.add("hasvid");
    vid.play().catch(function () {});
  });
}

// ---- smooth scroll (Lenis only on capable desktop; native fallback elsewhere) ----
var lenis = null;
function go(el) {
  if (lenis) lenis.scrollTo(el, { offset: -76 });
  else el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}
function startLenis() {
  if (!window.Lenis || reduceMotion || liteMode || narrowView) return;
  lenis = new Lenis({ lerp: 0.085 });
  (function raf(t) {
    lenis.raf(t);
    requestAnimationFrame(raf);
  })(0);
}
if (!reduceMotion && !liteMode && !narrowView) {
  var lenisScript = document.createElement("script");
  lenisScript.src =
    "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";
  lenisScript.defer = true;
  lenisScript.onload = startLenis;
  document.head.appendChild(lenisScript);
}
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener("click", function (e) {
    var h = a.getAttribute("href");
    if (e.defaultPrevented || h.length < 2) return;
    var t = document.querySelector(h);
    if (t) {
      e.preventDefault();
      go(t);
      if (h === "#top") t.focus({ preventScroll: true });
    }
  });
});

// ---- scroll reveal, bike progress, parallax ----
function setupReveal() {
  var io =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (es) {
            es.forEach(function (x) {
              if (x.isIntersecting) {
                x.target.classList.add("in");
                io.unobserve(x.target);
              }
            });
          },
          { threshold: 0.12 }
        )
      : null;
  document
    .querySelectorAll(
      ".sec-head,.tabs,.mys,.post,.vals>div,.about-photo,.about-copy,.contact,.stop,.check,.faq details,.m"
    )
    .forEach(function (el) {
      el.classList.add("rv");
      el.style.transitionDelay =
        (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 90 +
        "ms," +
        (Array.prototype.indexOf.call(el.parentNode.children, el) % 3) * 90 +
        "ms,0s,0s,0s";
      if (io) io.observe(el);
      else el.classList.add("in");
    });
}

var fill = document.getElementById("fill");
var rider = document.getElementById("rider");
var topo = document.querySelector(".topo");
function upd() {
  var h = document.documentElement.scrollHeight - innerHeight;
  var p = h > 0 ? Math.min(1, scrollY / h) : 0;
  fill.style.width = p * 100 + "%";
  rider.style.transform = "translateX(" + p * (innerWidth - 34) + "px)";
  if (scrollY < innerHeight * 1.2)
    topo.style.transform = "translateY(" + scrollY * 0.18 + "px)";
}
addEventListener("scroll", upd, { passive: true });
addEventListener("resize", upd);
upd();

// ---- signature side route (desktop left rail; ~70 lines) ----
var sideRoute = (function () {
  var rail = document.getElementById("side-route");
  var path = document.getElementById("side-path");
  var stopsEl = document.getElementById("side-stops");
  var bike = document.getElementById("side-bike");
  var ids = ["trips", "how", "soon", "memories", "contact"];
  var len = 0;
  var ready = false;
  var ticking = false;
  var reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;

  function build() {
    if (innerWidth < 1200) {
      ready = false;
      return;
    }
    var main = document.querySelector("main");
    var origin = main.getBoundingClientRect().top + scrollY;
    var pts = ids.map(function (id) {
      var r = document.getElementById(id).getBoundingClientRect();
      return r.top + scrollY + Math.min(72, r.height * 0.18) - origin;
    });
    var h = Math.ceil(pts[pts.length - 1] + 48);
    rail.style.top = origin + "px";
    rail.style.height = h + "px";
    rail.querySelector("svg").setAttribute("viewBox", "0 0 40 " + h);
    var d = "M20 " + pts[0].toFixed(1);
    for (var i = 1; i < pts.length; i++) {
      var mid = ((pts[i - 1] + pts[i]) / 2).toFixed(1);
      d += " C12 " + mid + " 28 " + mid + " 20 " + pts[i].toFixed(1);
    }
    path.setAttribute("d", d);
    len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    stopsEl.innerHTML = pts
      .map(function (y) {
        return '<circle cx="20" cy="' + y.toFixed(1) + '" r="4"/>';
      })
      .join("");
    ready = true;
    if (reduce) {
      path.style.strokeDasharray = "2.5 7";
      path.style.strokeDashoffset = "0";
      var end = path.getPointAtLength(len);
      bike.setAttribute("transform", "translate(20 " + end.y + ")");
    } else paint();
  }

  function paint() {
    if (!ready || reduce) return;
    var first = document.getElementById(ids[0]);
    var last = document.getElementById(ids[ids.length - 1]);
    var a = first.getBoundingClientRect().top + scrollY - innerHeight * 0.4;
    var b = last.getBoundingClientRect().top + scrollY - innerHeight * 0.35;
    var t = b > a ? Math.min(1, Math.max(0, (scrollY - a) / (b - a))) : 0;
    var drawn = len * t;
    path.style.strokeDashoffset = String(len - drawn);
    var pt = path.getPointAtLength(Math.max(0, drawn));
    bike.setAttribute("transform", "translate(20 " + pt.y + ")");
  }

  function onScroll() {
    if (ticking || reduce) return;
    ticking = true;
    requestAnimationFrame(function () {
      paint();
      ticking = false;
    });
  }

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", build);
  return { build: build };
})();

// ---- policies dialog ----
function openDlg(title, body) {
  dlg.setAttribute("aria-labelledby", "dlg-title");
  dlg.innerHTML =
    '<div class="dg"><button type="button" class="dx" aria-label="Close">×</button><h3 id="dlg-title">' +
    title +
    "</h3>" +
    body +
    "</div>";
  dlg.querySelector(".dx").addEventListener("click", function () {
    dlg.close();
  });
  dlg.showModal();
  dlg.scrollTop = 0;
  if (lenis) lenis.stop();
}
dlg.addEventListener("close", function () {
  if (lenis) lenis.start();
});
dlg.addEventListener("click", function (e) {
  if (e.target === dlg) dlg.close();
});

document.getElementById("pol").addEventListener("click", function (e) {
  e.preventDefault();
  openDlg(
    "Policies",
    '<h2 class="dg-h">Booking</h2><ul><li>Your seat is confirmed after you pay the advance.</li></ul><h2 class="dg-h">Cancellation and refunds</h2><ul><li>' +
      CANCEL +
      '</li></ul><h2 class="dg-h">Safety</h2><ul><li>Please follow your host’s instructions during the trip.</li><li>Plans can change due to weather or road conditions.</li></ul><h2 class="dg-h">Privacy</h2><ul><li>We use your name and phone number only to plan your trip and contact you. We never sell your details.</li></ul>'
  );
});

Promise.all([
  fetch("data/trips.json").then(function (r) {
    if (!r.ok) throw new Error("Could not load trips");
    return r.json();
  }),
  fetch("data/memories.json").then(function (r) {
    if (!r.ok) throw new Error("Could not load memories");
    return r.json();
  })
])
  .then(function (results) {
    TRIPS = results[0];
    render();
    renderMemories(results[1]);
    setupReveal();
    upd();
    sideRoute.build();
  })
  .catch(function (err) {
    console.error(err);
    grid.innerHTML =
      '<p style="color:var(--mute)">Could not load trips. Open this site with Live Server (not as a local file).</p>';
    setupReveal();
    sideRoute.build();
  });
