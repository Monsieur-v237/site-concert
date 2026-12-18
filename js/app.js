(function () {
  "use strict";
  var T = window.TEXTE, SPRACHEN = ["de", "en", "fr"], KEY = "stimme-afrikas-sprache";
  var lang = "de";
  try { var s = localStorage.getItem(KEY); if (SPRACHEN.indexOf(s) > -1) lang = s; } catch (e) {}

  function $(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---------- Sprache ---------- */
  function zeige(neu) {
    lang = neu; var t = T[lang];
    document.documentElement.lang = lang; document.title = t.seitentitel;
    $("[data-t]").forEach(function (n) { n.textContent = t[n.dataset.t]; });
    // Uhrzeiten: 19:20, auf Französisch 19 h 20
    $("[data-zeit]").forEach(function (n) { n.textContent = lang === "fr" ? n.dateTime.replace(":", "\u00a0h\u00a0") : n.dateTime; });
    $("[data-t-alt]").forEach(function (n) { n.alt = t[n.dataset.tAlt]; });
    $("[data-t-label]").forEach(function (n) { n.setAttribute("aria-label", t[n.dataset.tLabel]); });
    $("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
  }
  $("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      // Leseposition halten, wenn weiter unten umgeschaltet wird
      var vorher = b.getBoundingClientRect().top;
      zeige(b.dataset.lang);
      window.scrollBy({ top: b.getBoundingClientRect().top - vorher, behavior: "instant" });
      try { localStorage.setItem(KEY, lang); } catch (e) {}
    });
  });
  zeige(lang);

  /* ---------- Navigation: aktueller Teil ---------- */
  var links = $(".leiste a"), warte = false;
  function aktuell() {
    warte = false; var da = null;
    links.forEach(function (a) {
      var z = document.getElementById(a.hash.slice(1));
      if (z && z.getBoundingClientRect().top < 120) da = a;
    });
    var ende = document.getElementById("abschluss");
    if (ende.getBoundingClientRect().top < 120) da = null;
    links.forEach(function (a) { if (a === da) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", function () { if (!warte) { warte = true; requestAnimationFrame(aktuell); } }, { passive: true });
  aktuell();

  /* ---------- Teilen und Drucken ---------- */
  var teilen = document.getElementById("teilen"), status = document.getElementById("status");
  teilen.addEventListener("click", function () {
    var url = document.querySelector("link[rel=canonical]").href;
    if (navigator.share) { navigator.share({ title: T[lang].seitentitel, url: url }).catch(function () {}); return; }
    function fertig() { status.textContent = T[lang].kopiert; setTimeout(function () { status.textContent = ""; }, 2500); }
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(fertig, function () { prompt("", url); });
    else prompt("", url);
  });
  document.getElementById("drucken").addEventListener("click", function () { print(); });

  /* ---------- Offline ---------- */
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");
})();
