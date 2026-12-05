/* Service worker di Border Clash: salva tutto il gioco sul dispositivo e lo serve anche senza internet.
   Quando modifichi un file del gioco, cambia il numero qui sotto (v1 diventa v2) per forzare l'aggiornamento. */
const CACHE = 'border-clash-v1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png',
  'vendor/d3.min.js', 'vendor/topojson-client.min.js', 'vendor/topojson-server.min.js',
  'data/countries-110m.json', 'data/countries-50m.json',
  'data/limits_IT_provinces.topo.json', 'data/limits_IT_municipalities.topo.json'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
