const CACHE_NAME = "galeria-cache-v1";
const URLS_TO_CACHE = ["/", "/index.html", "/manifest.json"];

// Instalación
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(URLS_TO_CACHE))
  );
});

// Activación
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Interceptar fetch
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((res) => res || fetch(event.request))
  );
});
