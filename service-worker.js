const CACHE_NAME = "passage-offline-v1";
const APP_SHELL = ["./", "./index.html", "./app.js"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => Promise.all(
        cacheNames
          .filter((cacheName) => cacheName.startsWith("passage-offline-") && cacheName !== CACHE_NAME)
          .map((cacheName) => caches.delete(cacheName))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;

  const requestUrl = new URL(event.request.url);
  const isNavigation = event.request.mode === "navigate";
  if (!isNavigation && !requestUrl.pathname.endsWith("/app.js")) return;

  const cacheKey = isNavigation
    ? new URL("./index.html", self.location).toString()
    : event.request;
  const updatePromise = caches.open(CACHE_NAME)
    .then((cache) => fetch(event.request).then((response) => {
      if (!response.ok) return response;
      return cache.put(cacheKey, response.clone()).then(() => response);
    }));

  event.waitUntil(updatePromise.catch(() => undefined));
  event.respondWith(
    caches.open(CACHE_NAME)
      .then((cache) => cache.match(cacheKey))
      .then((cachedResponse) => cachedResponse || updatePromise)
  );
});
