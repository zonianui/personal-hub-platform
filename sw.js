/* 个人常用平台 Service Worker：应用外壳预缓存 + 静态资源缓存优先 + 资讯接口网络优先 */
'use strict';

var CACHE = 'personal-platform-v1.3';
var SHELL = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './data/terms.js',
  './js/core.js',
  './js/news.js',
  './js/water.js',
  './js/wiki.js',
  './js/ideas.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (key) { return key !== CACHE; })
        .map(function (key) { return caches.delete(key); }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;

  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 应用外壳与静态资源：缓存优先，未命中再取网络并回填
  event.respondWith(
    caches.match(request).then(function (cached) {
      if (cached) return cached;
      return fetch(request).then(function (response) {
        if (response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      });
    })
  );
});
