/* 核心：命名空间、本地存储、模块路由与通用工具 */
(function () {
  'use strict';

  var App = window.App = window.App || {};
  var PREFIX = 'personalPlatform:v1:';

  App.storage = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem(PREFIX + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value));
        return true;
      } catch (e) {
        App.toast('本地存储不可用，本次数据可能无法保存');
        return false;
      }
    },
    remove: function (key) {
      try { localStorage.removeItem(PREFIX + key); return true; } catch (e) { return false; }
    }
  };

  App.utils = {
    pad: function (n) { return String(n).padStart(2, '0'); },
    localDateKey: function (date) {
      var d = date || new Date();
      return d.getFullYear() + '-' + App.utils.pad(d.getMonth() + 1) + '-' + App.utils.pad(d.getDate());
    },
    dateKeyOffset: function (days) {
      var d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + days);
      return App.utils.localDateKey(d);
    },
    formatDateCN: function (date) {
      var d = date || new Date();
      var week = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
      return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日 · 星期' + week;
    },
    formatBeijingTime: function (iso) {
      if (!iso) return '';
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '';
      try {
        return new Intl.DateTimeFormat('zh-CN', {
          timeZone: 'Asia/Shanghai',
          month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
        }).format(d);
      } catch (e) {
        return iso.replace('T', ' ').slice(0, 16) + ' UTC';
      }
    },
    isSafeUrl: function (url) {
      if (typeof url !== 'string') return false;
      return /^https:\/\/[^\s"'<>]+$/i.test(url);
    },
    el: function (tag, cls, text) {
      var node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text !== undefined && text !== null) node.textContent = String(text);
      return node;
    }
  };

  var toastTimer = null;
  App.toast = function (message) {
    var box = document.getElementById('toast');
    if (!box) return;
    box.textContent = message;
    box.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.hidden = true; }, 3000);
  };

  App.modules = {};
  App.registerModule = function (id, module) { App.modules[id] = module; };

  App.switchModule = function (id) {
    var module = App.modules[id];
    if (!module) return;

    document.querySelectorAll('.nav-item').forEach(function (btn) {
      var active = btn.getAttribute('data-module') === id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.view').forEach(function (view) {
      var active = view.getAttribute('data-view') === id;
      view.classList.toggle('is-active', active);
      view.hidden = !active;
    });

    var meta = module.meta || {};
    document.getElementById('pageTitle').textContent = meta.title || id;
    document.getElementById('pageSubtitle').textContent = meta.subtitle || '';

    var actions = document.getElementById('topbarActions');
    actions.textContent = '';
    if (meta.action) {
      var btn = App.utils.el('button', 'btn btn-ghost', meta.action.label);
      btn.type = 'button';
      btn.addEventListener('click', meta.action.onClick);
      actions.appendChild(btn);
    }

    App.storage.set('lastModule', id);
    if (typeof module.onShow === 'function') {
      try { module.onShow(); } catch (e) { console.error('模块显示失败:', id, e); }
    }
  };

  function setupAppMode() {
    // iOS 添加到主屏幕后 navigator.standalone 为 true；其他浏览器用 display-mode 媒体查询
    var standalone = window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (standalone) document.documentElement.classList.add('is-standalone');

    // Service Worker 仅在 http/https 下可用；file:// 直接打开时静默跳过
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* 离线能力不可用时不影响页面 */ });
      });
    }
  }

  function init() {
    setupAppMode();
    var today = document.getElementById('todayDate');
    if (today) today.textContent = App.utils.formatDateCN();

    document.querySelectorAll('.nav-item').forEach(function (btn) {
      btn.addEventListener('click', function () { App.switchModule(btn.getAttribute('data-module')); });
    });

    Object.keys(App.modules).forEach(function (id) {
      var m = App.modules[id];
      if (typeof m.init === 'function') {
        try { m.init(); } catch (e) { console.error('模块初始化失败:', id, e); }
      }
    });

    var last = App.storage.get('lastModule', 'news');
    App.switchModule(App.modules[last] ? last : 'news');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
