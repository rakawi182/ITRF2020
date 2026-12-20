/* ============================================================
   TEMPLATE service worker — salin ke folder aplikasi, ubah HANYA blok KONFIGURASI.
   Aturan: PREFIX harus unik di domain ini dan tercatat di PREFIXES.md.
   Service worker ini hanya membuat/membaca/menghapus cache berawalan PREFIX,
   jadi tidak menyentuh cache aplikasi lain di domain yang sama.
   ============================================================ */

/* ===== KONFIGURASI ===== */
const PREFIX = 'itrf2020-';          // huruf kecil, diakhiri '-', UNIK. Catat di PREFIXES.md
const VERSION_NUM = 1;               // naikkan jika menambah/mengganti berkas selain index.html
const PAGE = './index.html';         // halaman utama
const ASSETS = [                     // berkas yang disimpan saat instalasi (tidak wajib semua ada)
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  './icons/favicon.svg'
];
const EXTRA_HOSTS = [];              // host luar yang boleh di-cache, mis. 'fonts.googleapis.com', 'fonts.gstatic.com'
/* ===== AKHIR KONFIGURASI ===== */

const VERSION = PREFIX + 'v' + VERSION_NUM;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.add(new Request(PAGE, { cache: 'reload' }));   // wajib; bila gagal, instalasi diulang kunjungan berikutnya
    await Promise.all(ASSETS.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k))   // hanya milik sendiri
    );
    await self.clients.claim();
  })());
});

// Ambil versi terbaru halaman tanpa mengunduh ulang bila tidak berubah (permintaan bersyarat ETag).
async function revalidate(cache, cached) {
  const headers = new Headers();
  if (cached) {
    const etag = cached.headers.get('etag');
    const lm = cached.headers.get('last-modified');
    if (etag) headers.set('If-None-Match', etag);
    else if (lm) headers.set('If-Modified-Since', lm);
  }
  const res = await fetch(PAGE, { headers, cache: 'no-store' });
  if (res.status === 304) return;
  if (res.ok) await cache.put(PAGE, res);
}

async function appPage(event) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(PAGE);
  if (cached) {
    event.waitUntil(revalidate(cache, cached).catch(() => {}));
    return cached;
  }
  try {
    const res = await fetch(PAGE);
    if (res.ok) event.waitUntil(cache.put(PAGE, res.clone()).catch(() => {}));
    return res;
  } catch (_) {
    return new Response('Offline, dan aplikasi belum tersimpan. Buka sekali saat online.',
      { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  }
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin && !EXTRA_HOSTS.includes(url.hostname)) return;

  const isPage = sameOrigin && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));
  if (isPage) { event.respondWith(appPage(event)); return; }

  event.respondWith((async () => {
    const cache = await caches.open(VERSION);        // hanya cache milik sendiri
    const hit = await cache.match(req);
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
      return res;
    } catch (_) {
      return Response.error();
    }
  })());
});
