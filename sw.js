// Keeps the app on the phone so it opens at once. It checks for a new version in the background.
const C = 'shop-app';
let found = 0;   // when a newer version was last found
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.endsWith('/mukatend.html') || u.search) return;
  const key = u.origin + u.pathname;
  const update = (async () => {
    const cache = await caches.open(C), old = await cache.match(key), r = await fetch(key, {cache: 'no-cache'});
    if (!r.ok) return r;
    const copy = r.clone(), text = await r.clone().text(), changed = old && (await old.text()) !== text;
    await cache.put(key, copy);
    if (changed) found = Date.now();
    if (changed) (await self.clients.matchAll({includeUncontrolled: true})).forEach(c => c.postMessage('new'));
    return r;
  })();
  e.waitUntil(update.catch(() => {}));
  e.respondWith(caches.open(C).then(c => c.match(key)).then(hit => hit || update));
});
self.addEventListener('message', e => { if (e.data === 'hello' && Date.now() - found < 20000) e.source.postMessage('new'); });
