// Keeps the wiki opening without a network. One screen (/offline) and the files it needs are saved with each deployment;
// it answers any page address when the site cannot be reached, and reads the pages saved in IndexedDB.
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const SHELL_CACHE = `shell-${VERSION}`;
const FILE_CACHE = 'files-v2';
const FILE_LIMIT = 300;
const SHELL = '/offline';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL_CACHE);
      const response = await fetch(SHELL, { cache: 'no-cache' });
      if (!response.ok || response.redirected) throw new Error('offline screen not available');
      const html = await response.clone().text();
      const files = new Set(Array.from(html.matchAll(/\/_next\/static\/[^"'\\\s)<>]+/g), (m) => m[0]));
      await cache.put(SHELL, response);
      await cache.addAll([...files]);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key !== SHELL_CACHE && key !== FILE_CACHE) await caches.delete(key);
      const cache = await caches.open(FILE_CACHE);
      const saved = await cache.keys();
      await Promise.all(saved.slice(0, Math.max(0, saved.length - FILE_LIMIT)).map((request) => cache.delete(request)));
      await self.clients.claim();
    })(),
  );
});

// A built file has its content in its name and a font its version in its folder, so a saved one never goes stale. A file
// you change must get a new name. Icons keep theirs, so they come from the site.
const isFile = (url) => url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/fonts/');

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/print')) return;
    event.respondWith(fetch(request).catch(async () => (await caches.match(SHELL)) ?? Response.error()));
    return;
  }
  if (isFile(url)) {
    event.respondWith(
      (async () => {
        const saved = await caches.match(request);
        if (saved) return saved;
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          event.waitUntil(caches.open(FILE_CACHE).then((cache) => cache.put(request, copy)));
        }
        return response;
      })(),
    );
  }
});
