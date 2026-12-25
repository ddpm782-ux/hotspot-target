/* เปิดได้แม้ไม่มีอินเทอร์เน็ต · ไฟล์หน้าเว็บดึงจากเครือข่ายก่อนเสมอ จึงได้รุ่นใหม่ทันทีเมื่ออัปเดตบน GitHub */
const CACHE = 'plk-target-a05f660fc1';
const FILES = ["./", "./api.js", "./app.js", "./config.js", "./css/fonts.css", "./data.js", "./fonts/prompt-latin-400-normal.woff2", "./fonts/prompt-latin-500-normal.woff2", "./fonts/prompt-latin-600-normal.woff2", "./fonts/prompt-latin-700-normal.woff2", "./fonts/prompt-thai-400-normal.woff2", "./fonts/prompt-thai-500-normal.woff2", "./fonts/prompt-thai-600-normal.woff2", "./fonts/prompt-thai-700-normal.woff2", "./fonts/sarabun-latin-400-normal.woff2", "./fonts/sarabun-latin-500-normal.woff2", "./fonts/sarabun-latin-600-normal.woff2", "./fonts/sarabun-thai-400-normal.woff2", "./fonts/sarabun-thai-500-normal.woff2", "./fonts/sarabun-thai-600-normal.woff2", "./icons/icon-180.png", "./icons/icon-192.png", "./icons/icon-32.png", "./icons/icon-512-maskable.png", "./icons/icon-512.png", "./img/logo-ddpm.png", "./img/logo-plk.png", "./index.html", "./manifest.webmanifest", "./vendor/html-to-image.js", "./vendor/jspdf.umd.min.js"];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('plk-target-') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const keep = (r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); } return r; }, old = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(/\/(fonts|img|icons|vendor)\//.test(u.pathname) ? old().then((r) => r || fetch(e.request).then(keep)) : fetch(e.request, { cache: 'no-cache' }).then(keep).catch(() => old()));
});
