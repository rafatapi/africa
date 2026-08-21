const CACHE_NAME = 'sa-trip-v44';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-180.png',
  './icon-512.png',
  './assets/pdf/wine-tram-blue-line.pdf',
  './assets/pdf/wine-tram-red-line.pdf',
  './images/hero-cape-wine-tram.webp',
  './images/day-01.webp', './images/day-02.webp', './images/day-03.webp',
  './images/day-04.webp', './images/day-05.webp', './images/day-06.webp',
  './images/day-07.webp', './images/day-08.webp', './images/day-09.webp',
  './images/day-10.webp', './images/day-11.webp', './images/day-12.webp',
  './images/vinicolas.webp', './images/pratos.webp', './images/bebidas.webp',
  './images/section-expenses.webp', './images/section-checklist.webp',
  './images/dish-bobotie.webp', './images/dish-curry.webp', './images/dish-braai.webp',
  './images/dish-biltong.webp', './images/dish-boerewors.webp', './images/dish-malva.webp',
  './images/dish-fish.webp', './images/drink-pinotage.webp', './images/drink-chenin.webp',
  './images/drink-mcc.webp', './images/drink-amarula.webp', './images/drink-beer.webp',
  './images/drink-gin.webp',
  './images/restaurant-gold.webp', './images/restaurant-bokaap.webp',
  './images/restaurant-bungalow.webp', './images/restaurant-kloof.webp',
  './images/restaurant-dewaren.webp', './images/restaurant-fatbutcher.webp',
  './images/restaurant-delaire.webp', './images/restaurant-hussar.webp',
  './images/restaurant-petite.webp', './images/restaurant-babylon.webp',
  './images/winery-waterford.webp', './images/winery-thelema.webp',
  './images/winery-tokara.webp', './images/winery-lanzerac.webp',
  './images/winery-delaire.webp', './images/winery-haute.webp',
  './images/winery-boschendal.webp', './images/winery-paserene.jpg', './images/winery-babylon.webp'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(
    ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
  )));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
      if (resp.ok && e.request.method === 'GET') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
      }
      return resp;
    }).catch(() => caches.match('./index.html')))
  );
});
