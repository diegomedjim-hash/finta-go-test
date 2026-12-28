// Plantilla: vite.config.ts rellena la versión y la lista de archivos al compilar.
const CACHE = 'finta-go-34222aed5e32'
const FILES = ["./","icon-512.png","icon.svg","manifest.webmanifest","assets/index-oWl70q-h.js","assets/barlow-condensed-latin-600-normal-_W4WZ2RR.woff2","assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2","assets/index-DT4O4k6d.css"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

// Una versión nueva solo se activa al cerrar la app: nunca cambia a mitad de una prueba.
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k.startsWith('finta-go-') && k !== CACHE).map((k) => caches.delete(k)))))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith(caches.open(CACHE).then(async (cache) =>
    (await cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true })) ?? fetch(request)))
})
