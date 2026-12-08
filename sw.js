/* 오프라인 실행용 service worker.
 * 파일을 고치면 CACHE_VERSION 숫자를 올려야 기기가 새 파일을 받아요.
 * (index.html이 읽는 파일 목록과 같게 유지 — tools/e2e-test.js가 맞는지 검사한다)
 */
var CACHE_VERSION = 'science-passport-v3';
var FILES = [
  './', 'index.html', 'manifest.webmanifest',
  'css/style.css',
  'icons/icon-192.png', 'icons/icon-512.png',
  'content/south-america.js', 'content/north-america.js', 'content/spelling.js', 'content/math.js',
  'content/map-south-america.js', 'content/map-north-america.js',
  'js/core/namespace.js', 'js/core/storage.js', 'js/core/state.js', 'js/core/router.js', 'js/core/content.js', 'js/core/rng.js',
  'js/systems/economy.js', 'js/systems/progress.js', 'js/systems/mathq.js', 'js/systems/quiz.js', 'js/systems/audio.js',
  'js/render/ui.js', 'js/render/avatar.js', 'js/render/items.js', 'js/render/map.js',
  'js/screens/title.js', 'js/screens/profiles.js', 'js/screens/creator.js', 'js/screens/passportIssue.js',
  'js/screens/city.js', 'js/screens/airport.js', 'js/screens/quiz.js', 'js/screens/restaurant.js',
  'js/screens/landmark.js', 'js/screens/event.js', 'js/screens/shop.js', 'js/screens/partTime.js',
  'js/screens/job.js', 'js/screens/bank.js', 'js/screens/discount.js',
  'js/screens/bag.js', 'js/screens/dex.js', 'js/screens/passport.js', 'js/screens/album.js', 'js/screens/chapterDone.js', 'js/screens/settings.js',
  'js/screens/map.js', 'js/main.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE_VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// 캐시에 있으면 그걸 쓰고, 없으면 네트워크 (성공하면 캐시에 저장)
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(e.request).then(function (res) {
        if (res && res.ok && new URL(e.request.url).origin === self.location.origin) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (c) { c.put(e.request, copy); });
        }
        return res;
      }).catch(function () { return caches.match('index.html'); });
    })
  );
});
