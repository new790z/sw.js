const CACHE_NAME = 'newtv-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  'https://vjs.zencdn.net/8.10.0/video-js.css',
  'https://vjs.zencdn.net/8.10.0/video.min.js',
  'https://cdn.jsdelivr.net/npm/ogv@1.8.9/dist/ogv.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (e) => {
  // Ignora requisições de servidores IPTV e streams de vídeo para não quebrar o cache de mídia
  if (e.request.url.includes('player_api.php') || e.request.url.includes('/live/') || e.request.url.includes('/movie/') || e.request.url.includes('/series/')) {
    return fetch(e.request);
  }
  
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});