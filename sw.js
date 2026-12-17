const cachePrefix = "zoes-bookhouse-static-";
const cacheName = cachePrefix + "v14";
const localFiles = [
  "./", "./index.html", "./app.js?v=6", "./model.js?v=5", "./store.js", "./config.js", "./styles.css?v=8", "./manifest.webmanifest?v=3",
  "./assets/supabase.js", "./assets/fraunces.woff2", "./assets/dm-sans.woff2", "./assets/reading-room.webp",
  "./assets/door-icon-32.png", "./assets/door-icon-180.png", "./assets/door-icon-192.png", "./assets/door-icon-512.png", "./assets/door-icon.ico", "./assets/entry-door.webp", "./assets/lantern.webp", "./assets/cinzel-decorative-bold.woff2",
  "./widget/", "./widget/index.html", "./widget/widget.css?v=1", "./widget/setup.js?v=5", "./widget/Bookhouse.js?v=5", "./widget/preview.png",
];
const assetURLs = new Set(localFiles.map((path) => new URL(path, self.registration.scope).href));

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(localFiles)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((names) =>
    Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName).map((name) => caches.delete(name)))
  ).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === "navigate") {
    const widgetPath = new URL("./widget/", self.registration.scope).pathname;
    const fallback = new URL(request.url).pathname.startsWith(widgetPath) ? "./widget/index.html" : "./index.html";
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then((cache) => cache.match(fallback))));
  } else if (assetURLs.has(request.url)) {
    event.respondWith(caches.open(cacheName).then(async (cache) => await cache.match(request) ?? fetch(request)));
  }
});
