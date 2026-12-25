/* 昼夜光带切换：接入 Liquid Glass UI 官方原版 Sweep 引擎
   引擎源码逐字保存在 vendor/liquid-glass/，打包为 assets/liquid-glass-sweep.js。
   主题切换 TURN / PALETTE 与上游 src/site/theme.ts 保持一致：
   https://github.com/bilalgursen/liquid-glass/blob/main/src/site/theme.ts
   MIT, Copyright (c) 2026 Bilal Abdullah Gürşen;
   motion from glimm "Toggle the theme" (glimm.dev/demos/theme, MIT).

   v4.1：为缺少 View Transitions API 的浏览器（iOS 17 及更早）补齐
   document.startViewTransition 编排兼容层，使官方原版 Sweep 引擎的
   WebGL 光带仍可完整播放；不改写官方引擎，也不自写替代动画。
   附加 ?diag 诊断面板用于确认手机端运行环境。 */
(function () {
  'use strict';

  var App = window.App = window.App || {};
  var root = document.documentElement;
  var THEME_KEY = 'theme';
  var BAR = { light: '#ffffff', dark: '#0e1420' };
  var diag = {
    engine: !!window.LiquidGlassSweep,
    vt: 'unknown',
    webgl: false,
    reduce: false,
    hidden: false,
    compat: false,
    lastPlayed: null,
    lastError: null
  };

  // Official theme-turn numbers, verbatim from upstream src/site/theme.ts.
  var TURN = {
    look: 'band',
    gather: 620,
    hold: 1,
    strike: 1,
    snap: 440,
    release: 220,
    run: 2700,
    tight: 28,
    curve: 0.12,
    alpha: 1.1,
    brightness: 1.15,
    dim: 1.15,
    swell: 0.15,
    tones: 0,
    soft: 1.2,
    dusk: 0.09
  };

  // Official theme palettes, verbatim from upstream src/site/theme.ts.
  var PALETTE = {
    dark: { a: [0.6845, 0.4668, 0.5485], b: [0.3523, 0.3275, 0.4449], c: [0.5, 0.5, 0.5], d: [0.8777, 0.2144, 0.525] },
    light: { a: [0.2145, 0.5587, 0.8347], b: [0.258, 0.2285, 0.173], c: [0.5, 0.5, 0.5], d: [0.3511, 0.9302, 0.6401] }
  };

  var ICONS = {
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.4 19.6l1.6-1.6M18 6l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z"/></svg>'
  };

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncMeta(theme) {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].setAttribute('content', BAR[theme]);
  }

  function syncButton(btn, theme) {
    var icon = btn.querySelector('.theme-toggle-icon');
    if (icon) icon.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    var next = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    btn.setAttribute('aria-label', next);
    btn.setAttribute('title', next === '切换到深色模式' ? '切换为深色' : '切换为浅色');
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  // Upstream setTheme(): finish CSS transitions before the next frame so the
  // light/dark swap does not smear across the band.
  function finishTransitions() {
    if (typeof ResizeObserver === 'undefined' || !document.getAnimations) return;
    var swap = new ResizeObserver(function () {
      swap.disconnect();
      var animations = document.getAnimations();
      for (var i = 0; i < animations.length; i++) {
        if (typeof CSSTransition !== 'undefined' && animations[i] instanceof CSSTransition) {
          animations[i].finish();
        }
      }
    });
    swap.observe(root);
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    syncMeta(theme);
    if (persist && App.storage) App.storage.set(THEME_KEY, theme);
    finishTransitions();
  }

  /**
   * View Transitions 编排兼容层（仅浏览器不支持时安装）。
   * 官方 Sweep 引擎只使用 ViewTransition 的 ready / finished / skipTransition
   * 三个成员来编排「页面收拢 -> 主题切换 -> WebGL 光带扫过 -> 清理」；
   * 本兼容层按同一时序兑现这些 Promise，光带的着色、波形、渲染与参数
   * 仍全部由 assets/liquid-glass-sweep.js 中的官方原版引擎执行。
   */
  function installVtFallback() {
    if (diag.compat) return;
    if (typeof document.startViewTransition === 'function') {
      diag.vt = 'native';
      return;
    }
    var shim = function (update) {
      var resolveReady, rejectReady, resolveFinished;
      var ready = new Promise(function (res, rej) { resolveReady = res; rejectReady = rej; });
      var finished = new Promise(function (res) { resolveFinished = res; });
      ready.catch(function () {});
      var vt = {
        ready: ready,
        finished: finished,
        updateCallbackDone: Promise.resolve(),
        skipTransition: function () { resolveFinished(); }
      };
      var fn = typeof update === 'function' ? update : (update && update.update);
      var done = Promise.resolve().then(function () { return fn ? fn() : undefined; });
      vt.updateCallbackDone = done;
      done.then(function () {
        requestAnimationFrame(function () { resolveReady(); });
      }, function (err) {
        rejectReady(err);
        resolveFinished();
      });
      setTimeout(function () { resolveFinished(); }, 5000);
      return vt;
    };
    try {
      document.startViewTransition = shim;
    } catch (e) {
      Object.defineProperty(document, 'startViewTransition', {
        configurable: true, writable: true, value: shim
      });
    }
    diag.vt = 'compat';
    diag.compat = true;
  }

  // Official turnTheme() from upstream src/site/theme.ts, adapted to a plain
  // script and this site's storage key.
  function turnTheme(next, control) {
    installVtFallback();
    var lg = window.LiquidGlassSweep;
    if (!lg || !lg.sweepPage || !lg.sweepFrom) {
      applyTheme(next, true);
      syncButton(control, next);
      diag.lastPlayed = false;
      return;
    }
    try {
      var from = lg.sweepFrom(control, 'center');
      var tune = {};
      for (var key in TURN) if (Object.prototype.hasOwnProperty.call(TURN, key)) tune[key] = TURN[key];
      tune.palette = PALETTE[next];
      var played = lg.sweepPage({
        at: from.at,
        keep: from.keep,
        above: from.above,
        from: 'top',
        colors: null,
        tune: tune,
        work: Promise.resolve(),
        change: function () {
          applyTheme(next, true);
          syncButton(control, next);
        }
      });
      diag.lastPlayed = !!played;
      if (!played) {
        applyTheme(next, true);
        syncButton(control, next);
      }
    } catch (e) {
      diag.lastError = String(e && e.message || e);
      diag.lastPlayed = false;
      applyTheme(next, true);
      syncButton(control, next);
    }
  }

  function collectDiag() {
    diag.engine = !!window.LiquidGlassSweep;
    diag.hidden = !!document.hidden;
    diag.reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    try {
      var c = document.createElement('canvas');
      diag.webgl = !!(c.getContext('webgl') || c.getContext('experimental-webgl'));
    } catch (e) { diag.webgl = false; }
    return diag;
  }

  function showDiag() {
    if (location.search.replace(/^[?&]/, '').split('&').indexOf('diag') < 0) return;
    var d = collectDiag();
    var box = document.createElement('div');
    box.id = 'themeDiag';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', '昼夜光带运行诊断');
    box.style.cssText = 'position:fixed;left:12px;top:12px;z-index:2147483647;max-width:340px;padding:14px 16px;border-radius:14px;background:rgba(18,22,32,.94);color:#f2f5fa;font:13px/1.6 -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.14)';
    var rows = [
      ['官方引擎', d.engine ? '已加载' : '未加载'],
      ['View Transitions', d.vt === 'native' ? '浏览器原生' : (d.vt === 'compat' ? '兼容层已启用' : '未检测')],
      ['WebGL', d.webgl ? '可用' : '不可用'],
      ['减弱动态效果', d.reduce ? '开启（会拦截光带）' : '关闭'],
      ['页面隐藏', d.hidden ? '是' : '否'],
      ['上次光带播放', d.lastPlayed === null ? '未点击' : (d.lastPlayed ? '已播放' : '未播放')],
      ['错误', d.lastError || '无']
    ];
    var html = '<strong style="font-size:14px;display:block;margin-bottom:8px">昼夜光带运行诊断</strong>';
    for (var i = 0; i < rows.length; i++) {
      html += '<div>' + rows[i][0] + '：<b>' + rows[i][1] + '</b></div>';
    }
    html += '<div style="margin-top:10px;display:flex;gap:8px">'
      + '<button type="button" data-act="clear" style="flex:1;padding:8px 10px;border:0;border-radius:8px;background:#378ed5;color:#fff;font:inherit;cursor:pointer">清缓存并重载</button>'
      + '<button type="button" data-act="close" style="padding:8px 10px;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:inherit;cursor:pointer">关闭</button>'
      + '</div>';
    box.innerHTML = html;
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var act = e.target.getAttribute('data-act');
      if (act === 'close') box.remove();
      if (act === 'clear') {
        var jobs = [];
        if (navigator.serviceWorker) jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
          return Promise.all(rs.map(function (r) { return r.unregister(); }));
        }));
        if (window.caches && caches.keys) jobs.push(caches.keys().then(function (ks) {
          return Promise.all(ks.map(function (k) { return caches.delete(k); }));
        }));
        Promise.all(jobs).catch(function () {}).then(function () {
          location.replace(location.pathname + '?reloaded=1');
        });
      }
    });
  }

  function init() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;

    installVtFallback();
    var theme = currentTheme();
    syncMeta(theme);
    syncButton(btn, theme);
    showDiag();

    btn.addEventListener('click', function () {
      turnTheme(currentTheme() === 'dark' ? 'light' : 'dark', btn);
      refreshDiag();
    });

    // Warm shaders and the lean snapshot while the pointer is idle, as the
    // official site does with warmTheme() when the switch is first reached.
    var warmed = false;
    function warmOnce() {
      if (warmed) return;
      warmed = true;
      var lg = window.LiquidGlassSweep;
      if (lg && lg.warmSweep) {
        try { lg.warmSweep(btn, 'center'); } catch (e) { /* no-op */ }
      }
    }
    btn.addEventListener('pointerenter', warmOnce, { once: true, passive: true });
    btn.addEventListener('focus', warmOnce, { once: true });

    // No manual preference: follow system appearance changes.
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        var saved = App.storage ? App.storage.get(THEME_KEY, null) : null;
        if (saved === 'light' || saved === 'dark') return;
        var t = e.matches ? 'dark' : 'light';
        applyTheme(t, false);
        syncButton(btn, t);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function refreshDiag() {
    var box = document.getElementById('themeDiag');
    if (box) {
      box.remove();
      showDiag();
    }
  }

  App.theme = { get: currentTheme, set: applyTheme, turn: turnTheme, diag: diag };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
