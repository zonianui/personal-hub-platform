/* 昼夜光带切换：主题状态、按钮交互与光带揭示动画
   视觉机制复刻 LeiBox「昼夜光带切换」(liquid-glass-theme-toggle, MIT,
   Copyright (c) 2026 Bilal Abdullah Gürşen)，以原生实现保留纯静态架构。
   v3.4.1：修复自定义属性作用域，确保光带半径与颜色实际生效。
   设计参考：https://liquidglass.onemorethink.dev/docs/sweep */
(function () {
  'use strict';

  var App = window.App = window.App || {};
  var root = document.documentElement;
  var THEME_KEY = 'theme';

  // 官方主题光带调色板（THEME_PALETTE，归一化 RGB × 255）
  var PALETTE = {
    dark: { a: '#af778c', b: '#5a5472', d: '#e03786' },
    light: { a: '#378ed5', b: '#423a2c', d: '#5aeda3' }
  };

  var ICONS = {
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M4.4 4.4l1.6 1.6M18 18l1.6 1.6M2.6 12h2.2M19.2 12h2.2M4.4 19.6l1.6-1.6M18 6l1.6-1.6"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.5 8.5 0 1 0 10.8 10.8Z"/></svg>'
  };

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncMeta(theme) {
    var color = theme === 'dark' ? '#0e1420' : '#ffffff';
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) metas[i].content = color;
  }

  function syncButton(btn, theme) {
    var icon = btn.querySelector('.theme-toggle-icon');
    if (icon) icon.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    var next = theme === 'dark' ? '切换到浅色模式' : '切换到深色模式';
    btn.setAttribute('aria-label', next);
    btn.setAttribute('title', next === '切换到深色模式' ? '切换为深色' : '切换为浅色');
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    syncMeta(theme);
    if (persist && App.storage) App.storage.set(THEME_KEY, theme);
  }

  function reduceMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function runSweep(btn, next) {
    var sweep = document.getElementById('themeSweep');
    var shell = document.querySelector('.app-shell');
    if (!sweep || !shell || reduceMotion()) {
      applyTheme(next, true);
      syncButton(btn, next);
      return;
    }

    var band = sweep.querySelector('.sweep-band');
    var colors = PALETTE[next];
    if (!band) {
      applyTheme(next, true);
      syncButton(btn, next);
      return;
    }
    var rect = btn.getBoundingClientRect();
    var x = rect.left + rect.width / 2;
    var y = rect.top + rect.height / 2;
    var radius = Math.max(
      Math.hypot(x, y),
      Math.hypot(window.innerWidth - x, y),
      Math.hypot(x, window.innerHeight - y),
      Math.hypot(window.innerWidth - x, window.innerHeight - y)
    ) + 8;

    // v3.4.1：父元素与光带本身都写入，避免子元素默认值覆盖继承值。
    function setSweepVars(el) {
      el.style.setProperty('--sweep-x', x + 'px');
      el.style.setProperty('--sweep-y', y + 'px');
      el.style.setProperty('--sweep-r', radius + 'px');
      el.style.setProperty('--band-a', colors.a);
      el.style.setProperty('--band-b', colors.b);
      el.style.setProperty('--band-d', colors.d);
    }
    setSweepVars(sweep);
    setSweepVars(band);

    sweep.classList.remove('is-running');
    void sweep.offsetWidth; // 强制重排以重启动画
    sweep.classList.add('is-running');
    shell.classList.add('is-gathering');

    // 光带推进到覆盖全屏时提交主题切换（收拢 → 扫过 → 切换 → 释放）
    var swapped = false;
    var swapAt = window.setTimeout(function () {
      if (!swapped) { swapped = true; applyTheme(next, true); syncButton(btn, next); }
    }, 620);

    var doneAt = window.setTimeout(function () {
      if (!swapped) { swapped = true; applyTheme(next, true); syncButton(btn, next); }
      sweep.classList.remove('is-running');
      shell.classList.remove('is-gathering');
    }, 1180);

    // 页面不可见时立即落定，避免后台计时器丢失导致状态与动画不同步
    document.addEventListener('visibilitychange', function onHide() {
      if (document.hidden) {
        window.clearTimeout(swapAt);
        window.clearTimeout(doneAt);
        if (!swapped) { swapped = true; applyTheme(next, true); syncButton(btn, next); }
        sweep.classList.remove('is-running');
        shell.classList.remove('is-gathering');
        document.removeEventListener('visibilitychange', onHide);
      }
    });
  }

  function init() {
    var btn = document.getElementById('themeToggle');
    var sweep = document.getElementById('themeSweep');
    if (!btn) return;

    var theme = currentTheme();
    syncMeta(theme);
    syncButton(btn, theme);

    btn.addEventListener('click', function () {
      if (sweep && sweep.classList.contains('is-running')) return;
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      runSweep(btn, next);
    });

    // 无手动偏好时跟随系统外观变化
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

  App.theme = { get: currentTheme, set: applyTheme };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
