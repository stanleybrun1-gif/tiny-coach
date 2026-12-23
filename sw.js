/* Garde Brown de poche dans le téléphone pour qu'il marche sans Internet. */
const VERSION = "20261223-184933";
const FICHIERS = ["./", "index.html", "tiny.js", "lecons.js", "jeux-data.js", "menu.js", "noms.js", "plans.js", "manifest.json", "icone-180.png", "icone-512.png", "logo.svg", "membres.js", "saison-data.js", "saison.js", "analyses.js", "visite.js", "visite/1-accueil.jpg", "visite/2-question.jpg", "visite/3-match.jpg", "visite/4-pratique.jpg", "visite/5-jeu.jpg", "jeux.html", "match.html", "tableau.html", "observateur.html", "equipe.html", "prep-usa.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open("tiny-" + VERSION).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== "tiny-" + VERSION).map(n => caches.delete(n)))));
  self.clients.claim();
});
/* Avec internet : toujours la dernière version (et on la garde). Sans internet : la copie gardée. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open("tiny-" + VERSION).then(c =>
    fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })
      .catch(() => c.match(e.request, { ignoreSearch: true }).then(g => g || caches.match(e.request, { ignoreSearch: true })))));
});
