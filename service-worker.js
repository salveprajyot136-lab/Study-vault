self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("study-vault").then(cache =>
      cache.addAll([
        "/",
        "/index.html",
        "/secret.html"
      ])
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});