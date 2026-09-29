// ============================================================================
// PAJARERO 🐦🌿 - SERVICE WORKER OFFLINE CACHE
// ============================================================================
const CACHE_NAME = "pajarero-v1-cache";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./style/style.css",
  "./media/media.js",
  "./includes/data.js",
  "./includes/storage.js",
  "./includes/game.js",
  "./manifest.webmanifest",
  "./img/pajaro1_chlorochrysa_nitidissima.png",
  "./img/pajaro_2_rupicola_peruvianus.png",
  "./img/pajro_3_momotus_aequatorialis.png",
  "./locations/pirmeracalle.png",
  "./locations/segundacalle.png",
  "./locations/terceracalle.png",
  "./comida/comida_pajro_1.png",
  "./comida/comida_pajaro_2.png",
  "./comida/comida_pajaro_3.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log("[Pajarero SW] Precachando recursos para uso offline...");
      return cache.addAll(ASSETS_TO_CACHE).catch(err => {
        console.warn("[Pajarero SW] Advertencia al precachar algunos recursos:", err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
