/* 个人常用平台 Service Worker：网络优先（更新即时生效）+ 缓存兜底（离线可用） */
'use strict';

var CACHE = 'personal-platform-v5.8';
var SHELL = [
  './',
  './index.html',
  './apple-tokens.css',
  './styles.css',
  './assets/liquid-glass-sweep.js',
  './manifest.webmanifest',
  './data/cards.js',
  './data/terms.js',
  './data/monthly.js',
  './js/core.js',
  './js/theme.js',
  './js/cards.js',
  './js/water.js',
  './js/ideas.js',
  './js/monthly.js',
  './js/life.js',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/cards/a01-context-window.svg',
  './images/cards/a02-hallucination.svg',
  './images/cards/a03-rag.svg',
  './images/cards/a04-token.svg',
  './images/cards/a05-temperature.svg',
  './images/cards/a06-system-prompt.svg',
  './images/cards/a07-chain-of-thought.svg',
  './images/cards/a08-distillation.svg',
  './images/cards/a09-moe.svg',
  './images/cards/a10-fine-tuning.svg',
  './images/cards/a11-test-time-compute.svg',
  './images/cards/a12-embedding.svg',
  './images/cards/d01-visual-hierarchy.svg',
  './images/cards/d02-grid-system.svg',
  './images/cards/d03-continuous-corner.svg',
  './images/cards/d04-negative-space.svg',
  './images/cards/d05-proximity.svg',
  './images/cards/d06-contrast.svg',
  './images/cards/d07-dynamic-type.svg',
  './images/cards/d08-semantic-color.svg',
  './images/cards/d09-closure.svg',
  './images/cards/d10-visual-weight.svg',
  './images/cards/d11-material-layering.svg',
  './images/cards/d12-spring-motion.svg',
  './images/cards/g01-hitbox.svg',
  './images/cards/g02-coyote-time.svg',
  './images/cards/g03-frame-data.svg',
  './images/cards/g04-input-buffer.svg',
  './images/cards/g05-hitstun.svg',
  './images/cards/g06-state-machine.svg',
  './images/cards/g07-fixed-timestep.svg',
  './images/cards/g08-interpolation.svg',
  './images/cards/g09-normal-map.svg',
  './images/cards/g10-baked-lighting.svg',
  './images/cards/g11-flag.svg',
  './images/cards/g12-parallax.svg',
  './images/cards/t01-borrowed-scenery.svg',
  './images/cards/t02-view-corridor.svg',
  './images/cards/t03-golden-hour.svg',
  './images/cards/t04-blue-hour.svg',
  './images/cards/t05-enframed-scenery.svg',
  './images/cards/t06-opposing-blocking.svg',
  './images/cards/t07-contour.svg',
  './images/cards/t08-ridgeline.svg',
  './images/cards/t09-cloud-sea.svg',
  './images/cards/t10-microclimate.svg',
  './images/cards/t11-circulation.svg',
  './images/cards/t12-authenticity.svg'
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
  // 跨域请求不介入，交由页面自身处理
  if (url.origin !== self.location.origin) return;

  // 指南数据（含 gzip 压缩版）体积较大且更新频率低：缓存优先 + 后台更新，
  // 避免手机弱网反复全量下载导致失败，同时不阻塞 Service Worker 安装
  if (url.pathname.indexOf('/data/life-guide') !== -1) {
    event.respondWith(
      caches.match(request).then(function (cached) {
        var network = fetch(request).then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
          }
          return response;
        }).catch(function () { return cached || Response.error(); });
        return cached || network;
      })
    );
    return;
  }

  // 同源资源：网络优先（绕过 HTTP 缓存，确保更新即时生效），成功即回填缓存；
  // 离线或失败时回退缓存，保证外壳与配图可用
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
