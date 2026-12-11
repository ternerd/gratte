// Hors ligne : l'app marche sans Internet une fois installée.
const CACHE = 'gratte-v10';
const FILES = [
  './', './index.html', './style.css', './manifest.webmanifest',
  './js/app.js', './js/chords.js', './js/songs.js', './js/audio.js', './js/tuner.js', './js/guide.js',
  './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png',
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && !k.startsWith('gratte-sounds')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord (mises à jour), cache si hors ligne.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  // Sons de guitare : ils ne changent jamais, gardés dans leur propre cache (pas retéléchargés à chaque mise à jour).
  if (e.request.url.includes('/sounds/')) {
    e.respondWith(caches.open('gratte-sounds-1').then((c) => c.match(e.request).then((hit) => hit || fetch(e.request).then((res) => { if (res.ok) c.put(e.request, res.clone()); return res; }))));
    return;
  }
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match('./index.html')))
  );
});
