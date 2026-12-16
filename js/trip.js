/* Trip detail pages — nav, scroll progress, policies */
var CANCEL = "Refund rules are shared in writing before you pay.";

var saveData = navigator.connection && navigator.connection.saveData;
var reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;
var coarsePointer = matchMedia("(pointer:coarse)").matches;
var narrowView = matchMedia("(max-width:768px)").matches;
var liteMode = !!(saveData || reduceMotion || (coarsePointer && narrowView));
if (liteMode) document.documentElement.classList.add("lite");

var burger = document.getElementById("burger");
var links = document.getElementById("links");

function closeMenu() {
  links.classList.remove("open");
  burger.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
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

var lenis = null;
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

var fill = document.getElementById("fill");
var rider = document.getElementById("rider");
function upd() {
  var h = document.documentElement.scrollHeight - innerHeight;
  var p = h > 0 ? Math.min(1, scrollY / h) : 0;
  if (fill) fill.style.width = p * 100 + "%";
  if (rider) rider.style.transform = "translateX(" + p * (innerWidth - 34) + "px)";
}
addEventListener("scroll", upd, { passive: true });
addEventListener("resize", upd);
upd();

var dlg = document.createElement("dialog");
dlg.setAttribute("data-lenis-prevent", "");
document.body.appendChild(dlg);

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

var pol = document.getElementById("pol");
if (pol) {
  pol.addEventListener("click", function (e) {
    e.preventDefault();
    openDlg(
      "Policies",
      '<h2 class="dg-h">Booking</h2><ul><li>Your seat is confirmed after you pay the advance.</li></ul><h2 class="dg-h">Cancellation and refunds</h2><ul><li>' +
        CANCEL +
        '</li></ul><h2 class="dg-h">Safety</h2><ul><li>Please follow your host’s instructions during the trip.</li><li>Plans can change due to weather or road conditions.</li></ul><h2 class="dg-h">Privacy</h2><ul><li>We use your name and phone number only to plan your trip and contact you. We never sell your details.</li></ul>'
    );
  });
}
