/* 昼夜光带切换：接入 Liquid Glass UI 官方原版 Sweep 引擎
   引擎源码逐字保存在 vendor/liquid-glass/，打包为 assets/liquid-glass-sweep.js。
   主题切换 TURN / PALETTE 与上游 src/site/theme.ts 保持一致：
   https://github.com/bilalgursen/liquid-glass/blob/main/src/site/theme.ts
   MIT, Copyright (c) 2026 Bilal Abdullah Gürşen;
   motion from glimm "Toggle the theme" (glimm.dev/demos/theme, MIT). */
(function () {
  'use strict';

  var App = window.App = window.App || {};
  var root = document.documentElement;
  var THEME_KEY = 'theme';
  var BAR = { light: '#ffffff', dark: '#0e1420' };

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

  // Official turnTheme() from upstream src/site/theme.ts, adapted to a plain
  // script and this site's storage key.
  function turnTheme(next, control) {
    var lg = window.LiquidGlassSweep;
    if (!lg || !lg.sweepPage || !lg.sweepFrom) {
      applyTheme(next, true);
      syncButton(control, next);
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
      if (!played) {
        applyTheme(next, true);
        syncButton(control, next);
      }
    } catch (e) {
      applyTheme(next, true);
      syncButton(control, next);
    }
  }

  function init() {
    var btn = document.getElementById('themeToggle');
    if (!btn) return;

    var theme = currentTheme();
    syncMeta(theme);
    syncButton(btn, theme);

    btn.addEventListener('click', function () {
      turnTheme(currentTheme() === 'dark' ? 'light' : 'dark', btn);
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

  App.theme = { get: currentTheme, set: applyTheme, turn: turnTheme };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
