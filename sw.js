/**
 * OFLIM service worker (web build only; Electron never registers it).
 * Precaches the app shell so the darkroom opens offline. Online, pages, scripts
 * and styles come from the network (and refresh the cache); fonts and icons from the cache.
 */

const VERSION = '2.1.0';
const CACHE = `oflim-${VERSION}`;

const ASSETS = [
  './',
  'index.html',
  'style.css',
  'renderer.js',
  'manifest.webmanifest',
  'favicon.ico',
  'engine/presets.js',
  'engine/processor.js',
  'ui/components.js',
  'ui/console.js',
  'ui/platform.js',
  'ui/pwa.js',
  'ui/shortcuts.js',
  'ui/telemetry.js',
  'ui/theme.js',
  'assets/fonts/Increments - II Vorkurs Medium.otf',
  'assets/fonts/Increments - II Vorkurs Bold.otf',
  'assets/fonts/IBMPlexMono-Regular.ttf',
  'assets/fonts/IBMPlexMono-SemiBold.ttf',
  'assets/pwa/favicon-32.png',
  'assets/pwa/favicon-96.png',
  'assets/pwa/apple-touch-icon.png',
  'assets/pwa/icon-192.png',
  'assets/pwa/icon-512.png',
  'assets/pwa/maskable-192.png',
  'assets/pwa/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('oflim-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Fonts and icons never change under the same name: cache first
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(request).then((cached) => cached || fetch(request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return res;
      }))
    );
    return;
  }

  // Pages, scripts and styles: network first, so a release never mixes old and new
  // files; the cached copy when offline
  event.respondWith(
    fetch(request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(request.mode === 'navigate' ? 'index.html' : request, copy));
        }
        return res;
      })
      .catch(() => caches.match(request.mode === 'navigate' ? 'index.html' : request, { ignoreSearch: true }))
  );
});
