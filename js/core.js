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

  /* 导航配置：按功能类别分组。
     新增模块步骤：①在此 groups 中添加一项 ②在 js/ 中注册模块 ③在 index.html 添加对应 view。
     分组标签与图标集中于此，侧边栏由 renderNav() 自动生成，无需改动 HTML 结构。 */
  App.navGroups = [
    {
      id: 'info',
      label: '资讯中心',
      items: [{
        id: 'news',
        label: 'AI资讯',
        desc: '实时动态与要点',
        icon: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M8 3v15a3 3 0 0 0 3 3"/><path d="M11.5 8.5h5M11.5 12h5M11.5 15.5h3"/>'
      }]
    },
    {
      id: 'health',
      label: '健康管理',
      items: [{
        id: 'water',
        label: '喝水打卡',
        desc: '记录、状态与提醒',
        icon: '<path d="M12 2.8s6.5 6.4 6.5 11a6.5 6.5 0 1 1-13 0c0-4.6 6.5-11 6.5-11Z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>'
      }]
    },
    {
      id: 'learn',
      label: '知识学习',
      items: [{
        id: 'wiki',
        label: '百科学习',
        desc: '艺术与游戏设计',
        icon: '<path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M8 7h7M8 11h7M8 15h4"/>'
      }]
    },
    {
      id: 'ideas',
      label: '灵感记录',
      items: [{
        id: 'ideas',
        label: '每日灵感',
        desc: '随手记录与管理想法',
        icon: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8.9.9 1.6h5.2c.1-.7.4-1.2.9-1.6A6 6 0 0 0 12 3Z"/>'
      }]
    }
  ];

  function renderNav() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    nav.textContent = '';
    App.navGroups.forEach(function (group) {
      var section = App.utils.el('div', 'nav-group');
      section.setAttribute('role', 'presentation');
      section.appendChild(App.utils.el('div', 'nav-group-label', group.label));
      group.items.forEach(function (item) {
        var btn = App.utils.el('button', 'nav-item');
        btn.type = 'button';
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', 'false');
        btn.setAttribute('data-module', item.id);
        var icon = App.utils.el('span', 'nav-icon');
        icon.setAttribute('aria-hidden', 'true');
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.innerHTML = item.icon;
        icon.appendChild(svg);
        btn.appendChild(icon);
        btn.appendChild(App.utils.el('span', 'nav-label', item.label));
        btn.appendChild(App.utils.el('span', 'nav-desc', item.desc));
        section.appendChild(btn);
      });
      nav.appendChild(section);
    });
  }

  // iOS Safari 会在抽屉遮罩覆盖视口时重新采样工具栏色，遮罩移除后不会自动回退。
  // 移除并重建全部 theme-color meta 可强制浏览器重新应用，且必须保留 media 属性，
  // 否则浅色/深色两套主题色会退化成单一值，导致系统深色模式下顶部与页面不一致。
  function reapplyThemeColor() {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    if (!metas.length) return;
    var parent = metas[0].parentNode;
    var specs = [];
    Array.prototype.forEach.call(metas, function (meta) {
      specs.push({
        content: meta.getAttribute('content') || '#f5f7fb',
        media: meta.getAttribute('media') || ''
      });
      if (meta.parentNode) meta.parentNode.removeChild(meta);
    });
    void document.body.offsetHeight; // 强制重排，确保浏览器感知 DOM 变化
    specs.forEach(function (spec) {
      var fresh = document.createElement('meta');
      fresh.setAttribute('name', 'theme-color');
      fresh.setAttribute('content', spec.content);
      if (spec.media) fresh.setAttribute('media', spec.media);
      parent.appendChild(fresh);
    });
  }

  function openDrawer() {
    document.body.classList.add('drawer-open');
    var sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.add('is-open');
    var scrim = document.getElementById('drawerScrim');
    if (scrim) scrim.hidden = false;
    var menuBtn = document.getElementById('menuBtn');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    var closeBtn = document.getElementById('drawerClose');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus) {
    document.body.classList.remove('drawer-open');
    var sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('is-open');
    var scrim = document.getElementById('drawerScrim');
    if (scrim) scrim.hidden = true;
    var menuBtn = document.getElementById('menuBtn');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    reapplyThemeColor();
    if (restoreFocus && menuBtn) menuBtn.focus();
  }

  function setupDrawer() {
    var menuBtn = document.getElementById('menuBtn');
    var scrim = document.getElementById('drawerScrim');
    var closeBtn = document.getElementById('drawerClose');
    if (menuBtn) menuBtn.addEventListener('click', openDrawer);
    if (scrim) scrim.addEventListener('click', function () { closeDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(true); });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && document.body.classList.contains('drawer-open')) {
        closeDrawer(true);
      }
    });
    // 视口放大到桌面宽度时，抽屉状态自动复位，避免残留遮罩
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820 && document.body.classList.contains('drawer-open')) closeDrawer();
    });
  }

  // iOS Safari 会忽略 viewport 的 user-scalable=no（可访问性策略），
  // 这里用 WebKit 手势事件 + 多指触摸 + 双击间隔三重拦截，保持 App 化体验。
  function setupZoomLock() {
    ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (type) {
      document.addEventListener(type, function (e) { e.preventDefault(); }, { passive: false });
    });
    document.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches.length > 1) e.preventDefault();
    }, { passive: false });
    var lastTap = 0;
    document.addEventListener('touchend', function (e) {
      var now = Date.now();
      if (now - lastTap < 350) e.preventDefault();
      lastTap = now;
    }, { passive: false });
  }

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
    closeDrawer();
    // 切换模块后回到顶部：避免停留在滚动位置时 Safari 工具栏折叠造成视觉色差
    window.scrollTo(0, 0);
    if (typeof module.onShow === 'function') {
      try { module.onShow(); } catch (e) { console.error('模块显示失败:', id, e); }
    }
  };

  function setupAppMode() {
    // iOS 添加到主屏幕后 navigator.standalone 为 true；其他浏览器用 display-mode 媒体查询
    var standalone = window.navigator.standalone === true ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (standalone) document.documentElement.classList.add('is-standalone');

    // 从后退缓存恢复页面时重新应用主题色，避免工具栏颜色残留
    window.addEventListener('pageshow', function (e) {
      if (e.persisted) reapplyThemeColor();
    });

    // Service Worker 仅在 http/https 下可用；file:// 直接打开时静默跳过
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* 离线能力不可用时不影响页面 */ });
      });
    }
  }

  function init() {
    setupAppMode();
    setupZoomLock();
    var today = document.getElementById('todayDate');
    if (today) today.textContent = App.utils.formatDateCN();

    renderNav();
    setupDrawer();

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
