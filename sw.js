// EigoQuest Service Worker
// シンプルな cache-first 戦略。全静的ファイルをインストール時にプリキャッシュし、
// 開発の邪魔にならないよう fetch 失敗時のみキャッシュにフォールバックする。

const CACHE_VERSION = 'eigoquest-v1';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './js/app.js',
  './js/audio.js',
  './js/gamification.js',
  './js/games/vocab.js',
  './js/games/listening.js',
  './js/games/speaking.js',
  './js/games/dialogue.js',
  './data/curriculum_week1.js',
  './data/curriculum_week2.js',
  './data/curriculum_week3.js',
  './data/curriculum_week4.js',
  './data/curriculum.js',
  './data/badges.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      // 個々のリソースの失敗でインストール全体が失敗しないようにする
      return Promise.all(
        PRECACHE_URLS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[sw] precache failed for', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);

      // キャッシュがあれば即座に返しつつ、裏でネットワークからも更新を試みる。
      // キャッシュが無ければネットワーク結果(失敗時はキャッシュ探索結果)を返す。
      return cached || networkFetch;
    })
  );
});
