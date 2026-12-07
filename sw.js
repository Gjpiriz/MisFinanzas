const CACHE_NAME = 'mis-finanzas-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './style.css',
  './utils.js',
  './storage.js',
  './navigation.js',
  './modals.js',
  './apps.js',
  './icon.svg'
];

// Instalamos el Service Worker y guardamos los archivos en caché
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
});

// Hacemos que funcione offline (busca en el caché primero)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});