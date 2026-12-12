const CACHE_NAME = "meine-pwa-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./favico.ico",
    "./app.js",
    "./Bilder/IMG-20261210-WA0001.jpg",
    "./Bilder/IMG-20261210-WA0003.jpg"
];

// Dateien beim Installieren speichern online
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES_TO_CACHE))
    );
});

// Dateien aus Cache laden offline
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});
