const V = "prix-v003";
const CORE = ["./", "index.html", "style.css", "app.js", "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
/* الصور اختيارية: غياب أحدها لا يُفشل التثبيت */
const IMGS = ["tomato", "onion", "carrot", "apple", "banana", "orange"].map(n => "img/" + n + ".jpg");

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(CORE).then(() => Promise.allSettled(IMGS.map(u => c.add(u)))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit =>
      hit || fetch(e.request).catch(() => caches.match("index.html"))
    )
  );
});
