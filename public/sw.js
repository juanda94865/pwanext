// Nombre de la versión de la caché
const CACHE_NAME = 'sionocache-v1';

// Definimos las rutas de tu aplicación Next.js a cachear
const urlsToCache = [
  '/',              // Tu página Home (app/page.tsx)
  '/personalidad',  // Tu página de funcionalidad (app/personalidad/page.tsx)
  '/manifest.json'  // El manifiesto
];

// Instalar el Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('✅ Cacheando rutas de la app...');
      // addAll puede fallar si una ruta da 404, asegúrate de que existan
      return cache.addAll(urlsToCache);
    })
  );
});

// Escuchar peticiones para servir desde el caché (Modo Offline)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      // Si el archivo está en el caché, lo devuelve
      // Si no, lo busca en internet (fetch)
      return response || fetch(event.request);
    })
  );
});

// Limpiar cachés antiguos (opcional pero recomendado)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Borrando caché antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});