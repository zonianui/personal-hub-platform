/* 个人常用平台 Service Worker：网络优先（更新即时生效）+ 缓存兜底（离线可用） */
'use strict';

var CACHE = 'personal-platform-v4.0';
var SHELL = [
  './',
  './index.html',
  './apple-tokens.css',
  './styles.css',
  './assets/liquid-glass-sweep.js',
  './manifest.webmanifest',
  './data/terms.js',
  './js/core.js',
  './js/theme.js',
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
  // 跨域请求（如 AI HOT 资讯接口）不介入，交由页面自身处理缓存降级
  if (url.origin !== self.location.origin) return;

  // 同源资源：网络优先（绕过 HTTP 缓存，确保更新即时生效），成功即回填缓存；
  // 离线或失败时回退缓存，保证外壳可用
  var fresh = new Request(request, { cache: 'no-store' });
  event.respondWith(
    fetch(fresh).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
      }
      return response;
    }).catch(function () {
      return caches.match(request).then(function (cached) {
        if (cached) return cached;
        if (request.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
