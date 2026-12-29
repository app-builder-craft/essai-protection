const CACHE = 'ns-session-static-v1' + self.registration.scope;
const STATIC = [
    './',
    './index.html',
    './manifest.webmanifest',
    './icon.svg',
].map((path) => new URL(path, self.registration.scope).pathname);
self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(STATIC)));
});
self.addEventListener('activate', (event) => {
    event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    if (
        url.origin !== self.location.origin ||
        url.search ||
        !STATIC.includes(url.pathname)
    )
        return;
    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
