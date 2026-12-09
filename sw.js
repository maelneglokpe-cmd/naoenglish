const C = "naoenglish-v13";
const F = ["./", "index.html", "manifest.webmanifest", "js/data-words.js", "js/data-more-words.js", "js/data-a1-1.js", "js/data-a1-2.js", "js/data-a1-3.js", "js/data-a2-1.js", "js/data-a2-2.js", "js/data-a2-3.js", "js/data-a2-4.js", "js/data-a2-5.js", "js/data-a2-6.js", "js/data-a2-7.js", "js/data-a2-8.js", "js/data-a2-9.js", "js/data-a2-10.js", "js/data-a2-11.js", "js/data-b1-1.js", "js/data-b1-2.js", "js/data-b1-3.js", "js/data-b1-4.js", "js/data-b1-5.js", "js/data-b1-6.js", "js/data-b1-7.js", "js/data-b1-8.js", "js/data-b1-9.js", "js/data-b1-10.js", "js/data-b1-11.js", "js/data-b1-12.js", "js/data-b1-13.js", "js/data-b2-1.js", "js/data-b2-2.js", "js/data-b2-3.js", "js/data-b2-4.js", "js/data-b2-5.js", "js/data-b2-6.js", "js/data-b2-7.js", "js/data-b2-8.js", "js/data-b2-9.js", "js/data-b2-10.js", "js/data-b2-11.js", "js/data-b2-12.js", "js/data-b2-13.js", "js/data-b2-14.js", "js/data-b2-15.js", "js/data-a1-sent.js", "js/data-a2-sent.js", "js/data-b1-sent.js", "js/data-b2-sent.js", "js/data-content.js", "js/data-more-content.js", "js/data-dialogues2.js", "js/data-music.js", "js/data-conj.js", "js/engine.js", "js/app.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(F))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
