/* Simpan fail pembuka sahaja, supaya aplikasi masih terbuka dengan mesej jelas tanpa internet.
   Data taman (script.google.com) tidak pernah disimpan di sini. */
const AWALAN = 'taman-limbong-', VERSI = AWALAN + 'v1';
const FAIL = ['./', './manifest.json', './ikon/ikon-192.png', './ikon/ikon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL)).then(() => self.skipWaiting())));
// Alamat github.io ini dikongsi dengan aplikasi lain, jadi hanya simpanan aplikasi ini dibuang.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(AWALAN) && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const s = r.clone(); e.waitUntil(caches.open(VERSI).then(c => c.put(e.request, s))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
