(function () {
  "use strict";
  var T = window.TEXTE, P = window.PROGRAMM, SPRACHEN = ["de", "en", "fr"], KEY = "stimme-afrikas-sprache";
  var lang = "de";
  try { var s = localStorage.getItem(KEY); if (SPRACHEN.indexOf(s) > -1) lang = s; } catch (e) {}

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function $(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---------- Lieder ---------- */
  function name(t, v) { return v.charAt(0) === "@" ? t[v] : v; }

  // Zeile unter dem Titel: Urheber, sonst Arrangeur
  function kurz(t, lied) {
    if (lied.kurz) return lied.kurz.join(" · ");
    var urheber = [], bearb = [];
    (lied.namen || []).forEach(function (p) {
      if (p[1] === "@unbekannt") return;
      if (["text", "musik", "textmusik", "autor", "interpret", "melodie", ""].indexOf(p[0]) > -1) urheber.push(name(t, p[1]));
      else if (p[0] === "arr") bearb.push(t.arrKurz + " " + p[1]);
      else if (p[0] === "harm") bearb.push(t.harmKurz + " " + p[1]);
    });
    var trad = (lied.namen || []).some(function (p) { return p[0] === "melodie"; });
    var alle = urheber.length && !trad ? urheber : urheber.concat(bearb);
    var z = alle.join(" · ");
    return z.charAt(0).toUpperCase() + z.slice(1);
  }

  function zeileDl(dl, k, v) { var d = el("div"); d.appendChild(el("dt", "", k)); d.appendChild(el("dd", "", v)); dl.appendChild(d); }

  function liedKnoten(t, lied, nr, offen) {
    var li = el("li", "lied"); li.id = "lied-" + nr;
    var hatMehr = lied.namen || lied.info || lied.text || lied.sprache;
    var huelle = el(hatMehr ? "details" : "div", "lied-huelle");
    var kopf = el(hatMehr ? "summary" : "div", "lied-kopf");
    kopf.appendChild(el("span", "nr", nr));
    var h = el("h5", "titel", lied.titel); h.lang = "und"; h.setAttribute("translate", "no");
    kopf.appendChild(h);
    var k = kurz(t, lied);
    if (k) kopf.appendChild(el("span", "urheber", k));
    if (hatMehr) { var z = el("span", "zeichen"); z.setAttribute("aria-hidden", "true"); kopf.appendChild(z); }
    huelle.appendChild(kopf);

    if (hatMehr) {
      huelle.open = offen;
      var d = el("div", "lied-mehr");
      var info = typeof lied.info === "string" ? t[lied.info] : lied.info && lied.info[lang];
      if (lied.zusatz) info = t[lied.zusatz];
      if (info) d.appendChild(el("p", "info", info));
      var dl = el("dl");
      (lied.namen || []).forEach(function (p) { if (p[0]) zeileDl(dl, t.rollen[p[0]], name(t, p[1])); });
      if (lied.sprache) zeileDl(dl, t.sprache, t.sprachen[lied.sprache]);
      if (lied.herkunft) zeileDl(dl, t.herkunft, t.laender[lied.herkunft]);
      if (dl.children.length) d.appendChild(dl);
      if (lied.text) {
        d.appendChild(el("p", "liedtext-kopf", t.liedtext));
        var tx = el("p", "liedtext", lied.text); tx.lang = lied.sprache === "latein" ? "la" : "en"; tx.setAttribute("translate", "no");
        d.appendChild(tx);
      }
      huelle.appendChild(d);
    }
    li.appendChild(huelle);
    return li;
  }

  function zeichneProgramm(t) {
    var offen = {}; $("details[open]").forEach(function (d) { offen[d.parentNode.id] = true; });
    var nr = 0;
    ["teil1", "teil2"].forEach(function (teil) {
      var ziel = document.getElementById(teil + "-lieder"), frag = document.createDocumentFragment();
      P[teil].forEach(function (block) {
        var sec = el("section", "block");
        if (block.name) {
          sec.id = block.id;
          var h3 = el("h3", "block-titel", t[block.name]); sec.appendChild(h3);
        }
        block.gruppen.forEach(function (g) {
          var w = el("div", "gruppe");
          if (g.name) w.appendChild(el("h4", "gruppe-titel", t[g.name] || g.name));
          var ol = el("ol", "lieder"); ol.setAttribute("role", "list"); ol.start = nr + 1;
          g.lieder.forEach(function (l) { nr++; ol.appendChild(liedKnoten(t, l, nr, !!offen["lied-" + nr])); });
          w.appendChild(ol); sec.appendChild(w);
        });
        frag.appendChild(sec);
      });
      ziel.textContent = ""; ziel.appendChild(frag);
    });
  }

  /* ---------- Sprache ---------- */
  function zeige(neu) {
    lang = neu; var t = T[lang];
    document.documentElement.lang = lang; document.title = t.seitentitel;
    $("[data-t]").forEach(function (n) { n.textContent = t[n.dataset.t]; });
    $("[data-t-alt]").forEach(function (n) { n.alt = t[n.dataset.tAlt]; });
    $("[data-t-label]").forEach(function (n) { n.setAttribute("aria-label", t[n.dataset.tLabel]); });
    $("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    zeichneProgramm(t);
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

  // Direkter Aufruf eines Ankers (#gospel), der erst jetzt existiert
  if (location.hash) { var z = document.getElementById(location.hash.slice(1)); if (z) z.scrollIntoView(); }

  /* ---------- Navigation: aktueller Teil ---------- */
  var links = $(".leiste a"), warte = false;
  function aktuell() {
    warte = false; var da = null;
    links.forEach(function (a) {
      var z = document.getElementById(a.hash.slice(1));
      if (z && z.getBoundingClientRect().top < innerHeight * 0.35) da = a;
    });
    var ende = document.getElementById("abschluss");
    if (ende.getBoundingClientRect().top < innerHeight * 0.35) da = null;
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
