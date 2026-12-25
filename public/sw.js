const CACHE_NAME = 'nyaya-devate-shell-v2';
const CORE_ASSETS = ['/', '/index.html', '/manifest.webmanifest', '/assets/icon-compact.png', '/assets/logo-primary.png', '/assets/seal-official.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((response) => {
      if (response.ok) {
        const copy = response.clone();
        e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy)));
      }
      return response;
    }).catch(() => caches.match(e.request).then((cached) => cached || caches.match('/index.html'))));
    return;
  }
  e.respondWith(caches.match(e.request).then((c) => c || fetch(e.request)));
});