"use strict";
// Offline shell for the Duplo dispatch PWA.
// Bump CACHE on every package change so installed copies
// pick up the new page on their next online visit.
const CACHE = "duplo-dispatch-v4";
const ASSETS = [
  ".",
  "index.html",
  "manifest.webmanifest",
  "icon-192.png",
  "icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(hit =>
      hit || fetch(event.request).catch(() =>
        event.request.mode === "navigate"
          ? caches.match("index.html")
          : Response.error()))
  );
});
