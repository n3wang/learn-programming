/*
 * Offline shell for the /party games (scope: /party/ only — the rest of the
 * site is untouched). Weak school Wi-Fi drops pages mid-game; with this a
 * phone that reloads, or opens the join link again, still gets the game page
 * from its cache and keeps playing from the moves it saved locally.
 *
 *  - Pages (navigations): network first, cached copy if the network is slow
 *    (4 s) or gone. Query strings (?room=…) share one cached page.
 *  - /assets/ (hashed JS/CSS bundles): cache first, they never change.
 *  - /img/party/: cache first, refreshed in the background.
 *  - Everything else (the game relay socket, APIs, other sites): untouched.
 */

const VERSION = 'party-v1';
const PAGES = `${VERSION}-pages`;
const STATIC = `${VERSION}-static`;
const MAX_STATIC = 400;
const NAV_TIMEOUT_MS = 4000;

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([PAGES, STATIC]);
      for (const key of await caches.keys()) if (key.startsWith('party-') && !keep.has(key)) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_STATIC; i++) await cache.delete(keys[i]);
}

async function pageFirstNetwork(request) {
  const cache = await caches.open(PAGES);
  const network = fetch(request).then(async (res) => {
    if (res && res.ok) await cache.put(new URL(request.url).pathname, res.clone());
    return res;
  });
  const timeout = new Promise((resolve) => setTimeout(() => resolve(null), NAV_TIMEOUT_MS));
  try {
    const fast = await Promise.race([network, timeout]);
    if (fast) return fast;
  } catch {
    // offline: fall through to the cache
  }
  const cached = await cache.match(new URL(request.url).pathname);
  if (cached) return cached;
  return network; // nothing cached yet: wait for the network after all
}

async function staticCacheFirst(request, refresh) {
  const cache = await caches.open(STATIC);
  const cached = await cache.match(request);
  const update = fetch(request)
    .then(async (res) => {
      if (res && res.ok) {
        await cache.put(request, res.clone());
        trim(cache);
      }
      return res;
    })
    .catch(() => null);
  if (cached) {
    if (refresh) update.catch(() => {});
    return cached;
  }
  const res = await update;
  return res || Response.error();
}

self.addEventListener('fetch', (event) => {
  const {request} = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    if (url.pathname.startsWith('/party')) event.respondWith(pageFirstNetwork(request));
    return;
  }
  if (url.pathname.startsWith('/assets/')) event.respondWith(staticCacheFirst(request, false));
  else if (url.pathname.startsWith('/img/party/')) event.respondWith(staticCacheFirst(request, true));
});
