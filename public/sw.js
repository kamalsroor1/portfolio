// Kill switch: the site no longer uses a service worker (next-pwa was removed — its worker never
// registered on App Router pages). If any browser still has an old one, this replaces it,
// clears its caches and unregisters itself.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
    })(),
  );
});
