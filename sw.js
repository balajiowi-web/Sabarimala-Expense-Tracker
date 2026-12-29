const CACHE_NAME = "sabarimala-pwa-v45";
const APP_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./ayyappa.png"];
const XLSX_URL = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_FILES);
    // Cache the Excel library during the first online visit so Excel export can
    // continue working offline after the library has been downloaded once.
    try {
      const response = await fetch(XLSX_URL, { mode: "no-cors" });
      await cache.put(XLSX_URL, response);
    } catch (e) {
      // The app itself can still be installed; Excel export may need internet
      // until the library has been cached successfully.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET") return;

  if (url.href === XLSX_URL) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(XLSX_URL);
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(XLSX_URL, response.clone());
        return response;
      } catch (e) {
        return new Response("Excel library is not available offline yet. Open the app once with internet, then try again.", {
          status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" }
        });
      }
    })());
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request, { ignoreSearch: true });
      if (cached) return cached;
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch (e) {
        if (request.mode === "navigate") return cache.match("./index.html");
        throw e;
      }
    })());
  }
});
