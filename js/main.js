var PHONE = "918965833487"; // country code + number, no + or spaces
var TRIPS = [];
var tab = "upcoming";
var grid = document.getElementById("grid");

// Card art colours (same look as before; keyed by trip slug)
var COLORS = {
  kutch: ["#1d3b4a", "#47d1bd"],
  manali: ["#1b2f55", "#5b9bf5"],
  bhutan: ["#2a2350", "#9db8ff"]
};
var DEFAULT_COLORS = ["#1b2f55", "#2f7fee"];

var BOOK = "Pay a small advance to confirm your seat. Payment details are shared on WhatsApp.";
var CANCEL = "Refund rules are shared in writing before you pay.";

var dlg = document.createElement("dialog");
dlg.setAttribute("data-lenis-prevent", "");
document.body.appendChild(dlg);

function colorsFor(t) {
  return COLORS[t.slug] || DEFAULT_COLORS;
}

function art(c, img) {
  return (
    '<div class="art" style="background:linear-gradient(135deg,' +
    c[0] +
    ',#050505 85%)">' +
    (img
      ? '<img src="' + img + '" alt="" loading="lazy" onerror="this.remove()">'
      : "") +
    '<span class="tag" style="color:' +
    c[1] +
    '">__T__</span></div>'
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
          art(c, t.image).replace("__T__", t.where) +
          '<div class="body"><h3>' +
          t.name +
          '</h3><div class="meta"><span>' +
          t.date +
          "</span><span>" +
          t.days +
          "</span></div><p>" +
          t.blurb +
          '</p>' +
          '<div class="foot"><div class="price">' +
          t.price +
          "<small>per person</small></div><button class=\"btn gold\" data-i=\"" +
          TRIPS.indexOf(t) +
          '">View details</button></div></div></article>'
        );
      })
      .join("") ||
    '<p style="color:var(--mute)">No trips here yet. Message us and we’ll plan one.</p>';
}

function setTab(t) {
  tab = t;
  document.querySelectorAll(".tabs button").forEach(function (b) {
    b.setAttribute("aria-selected", b.dataset.tab === t);
  });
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

burger.addEventListener("click", function () {
  var o = links.classList.toggle("open");
  burger.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", o);
});
links.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", closeMenu);
});

function renderMemories(MEM) {
  var mem = document.getElementById("mem");
  MEM.forEach(function (m) {
    mem.insertAdjacentHTML(
      "beforeend",
      '<figure class="m">' +
        (m.src
          ? '<img src="' +
            m.src +
            '" alt="' +
            m.cap +
            '" loading="lazy">'
          : '<div class="mph" style="height:' +
            m.h +
            "px;background:linear-gradient(150deg," +
            m.c[0] +
            ',#07080c)">' +
            m.i +
            "<small>" +
            m.cap +
            "</small></div>") +
        "</figure>"
    );
  });
  document.getElementById("mf").addEventListener("change", function (e) {
    Array.from(e.target.files).forEach(function (f) {
      var u = URL.createObjectURL(f);
      var g = document.createElement("figure");
      g.className = "m";
      g.innerHTML =
        f.type.indexOf("video") === 0
          ? '<video src="' + u + '" controls playsinline></video>'
          : '<img src="' + u + '" alt="Trip memory">';
      mem.prepend(g);
    });
  });
}

// ---- video ----
var vid = document.getElementById("vid");
var hero = document.getElementById("hero");
vid.addEventListener("loadeddata", function () {
  hero.classList.add("hasvid");
  vid.play().catch(function () {});
});
document.getElementById("vf").addEventListener("change", function (e) {
  var f = e.target.files[0];
  if (f) {
    vid.src = URL.createObjectURL(f);
    vid.load();
  }
});

// ---- smooth scroll ----
var lenis = null;
if (window.Lenis && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
  lenis = new Lenis({ lerp: 0.085 });
  (function raf(t) {
    lenis.raf(t);
    requestAnimationFrame(raf);
  })(0);
}
function go(el) {
  if (lenis) lenis.scrollTo(el, { offset: -76 });
  else el.scrollIntoView({ behavior: "smooth" });
}
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener("click", function (e) {
    var h = a.getAttribute("href");
    if (e.defaultPrevented || h.length < 2) return;
    var t = document.querySelector(h);
    if (t) {
      e.preventDefault();
      go(t);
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
      ".sec-head,.tabs,.mys,.post,.vals>div,.about>div,.contact,.step,.faq details,.m"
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

// ---- trip details, booking, policies ----
function li(a) {
  return a
    .map(function (x) {
      return "<li>" + x + "</li>";
    })
    .join("");
}
function openDlg(h) {
  dlg.innerHTML =
    '<div class="dg"><button class="dx" aria-label="Close" onclick="dlg.close()">×</button>' +
    h +
    "</div>";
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

function openTrip(i) {
  var t = TRIPS[i];
  openDlg(
    "<h3>" +
      t.name +
      '</h3><div class="meta"><span>' +
      t.date +
      "</span><span>" +
      t.days +
      "</span><span>" +
      t.price +
      " per person</span></div><h4>Day by day</h4><ol>" +
      li(t.plan) +
      '</ol><div class="cols"><div><h4>Included</h4><ul>' +
      li(t.included) +
      "</ul></div><div><h4>Not included</h4><ul>" +
      li(t.excluded) +
      "</ul></div></div><h4>Good to know</h4><ul><li><b>Starts at:</b> " +
      t.start +
      "</li><li><b>Difficulty:</b> " +
      t.level +
      "</li><li><b>Booking:</b> " +
      BOOK +
      "</li><li><b>Cancellation:</b> " +
      CANCEL +
      '</li></ul><h4>Reserve your spot</h4><form class="f" id="bf"><input name="n" placeholder="Your name" required autocomplete="name"><input name="p" type="number" min="1" max="12" value="1" aria-label="Number of people"><button class="btn gold" type="submit">Book on WhatsApp</button></form><p class="note">Plans can change slightly with weather and road conditions. We confirm everything on WhatsApp.</p>'
  );
  document.getElementById("bf").onsubmit = function (e) {
    e.preventDefault();
    var f = e.target;
    window.open(
      "https://wa.me/" +
        PHONE +
        "?text=" +
        encodeURIComponent(
          "Hi UnmappedOn, I’m " +
            f.n.value +
            ". I want to book the " +
            t.name +
            " trip (" +
            t.date +
            ") for " +
            f.p.value +
            " person(s)."
        ),
      "_blank"
    );
  };
}

grid.addEventListener("click", function (e) {
  var b = e.target.closest("[data-i]");
  if (b) openTrip(+b.dataset.i);
});

document.getElementById("pol").addEventListener("click", function (e) {
  e.preventDefault();
  openDlg(
    "<h3>Policies</h3><h4>Booking</h4><ul><li>Your seat is confirmed after you pay the advance.</li></ul><h4>Cancellation and refunds</h4><ul><li>" +
      CANCEL +
      "</li></ul><h4>Safety</h4><ul><li>Please follow your host’s instructions during the trip.</li><li>Plans can change due to weather or road conditions.</li></ul><h4>Privacy</h4><ul><li>We use your name and phone number only to plan your trip and contact you. We never sell your details.</li></ul>"
  );
});

// Expose dlg for the inline close button
window.dlg = dlg;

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
  })
  .catch(function (err) {
    console.error(err);
    grid.innerHTML =
      '<p style="color:var(--mute)">Could not load trips. Open this site with Live Server (not as a local file).</p>';
    setupReveal();
  });
