/* Hält das Programm nach dem ersten Laden auch bei schlechtem Empfang verfügbar.
   Immer zuerst das Netz (Änderungen erscheinen sofort), nach 2,5 s die Kopie. */
var CACHE = "weihnachtskonzert-2026-2";
var DATEIEN = ["./", "css/stil.css", "js/texte.js", "js/programm.js", "js/app.js",
  "fonts/alegreya.woff2", "fonts/alegreya-italic.woff2", "fonts/alegreya-sans-400.woff2", "fonts/alegreya-sans-700.woff2",
  "img/logo.png", "img/tanne.svg", "img/papier.png", "img/chor-720.webp", "img/folklore-720.webp"];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(DATEIEN); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf("weihnachtskonzert-") === 0 && n !== CACHE; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(r, { ignoreSearch: true }).then(function (kopie) {
      if (kopie && /\.(woff2|webp|jpg|png|svg)$/.test(new URL(r.url).pathname)) return kopie;
      var netz = fetch(r).then(function (a) { if (a.ok) c.put(r, a.clone()); return a; });
      if (!kopie) return netz;
      netz.catch(function () {});
      return Promise.race([netz, new Promise(function (_, nein) { setTimeout(nein, 2500); })]).catch(function () { return kopie; });
    });
  }));
});
