// 혈당 기록: 인터넷이 끊겨도 열리도록 화면 파일만 저장해 둔다. 기록은 기기(localStorage)에만 있다.
const CACHE = 'glucose-v1';
const FILES = ['glucose.html', 'glucose.webmanifest', 'glucose-192.png', 'glucose-512.png', 'glucose-apple.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// 새 버전이 있으면 받아 오고, 인터넷이 없으면 저장해 둔 화면을 연다
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
