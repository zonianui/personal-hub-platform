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
    },
    icon: function (path) {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = path;
      return svg;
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
     侧边栏（宽屏）按分组展示，底部 Tab Bar（窄屏）取全部 items 平铺，均由本配置自动生成。 */
  App.navGroups = [
    {
      id: 'info',
      label: '资讯中心',
      items: [{
        id: 'news',
        label: '今日精选',
        short: '资讯',
        desc: '四领域每日轮换',
        icon: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H18a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M8 3v15a3 3 0 0 0 3 3"/><path d="M11.5 8.5h5M11.5 12h5M11.5 15.5h3"/>'
      }]
    },
    {
      id: 'health',
      label: '健康管理',
      items: [{
        id: 'water',
        label: '喝水打卡',
        short: '喝水',
        desc: '记录、状态与提醒',
        icon: '<path d="M12 2.8s6.5 6.4 6.5 11a6.5 6.5 0 1 1-13 0c0-4.6 6.5-11 6.5-11Z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>'
      }]
    },
    {
      id: 'learn',
      label: '知识学习',
      items: [{
        id: 'wiki',
        label: '我的词本',
        short: '词本',
        desc: '待学、收藏与基础词条',
        icon: '<path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M8 7h7M8 11h7M8 15h4"/>'
      }]
    },
    {
      id: 'ideas',
      label: '灵感记录',
      items: [{
        id: 'ideas',
        label: '每日灵感',
        short: '灵感',
        desc: '随手记录与管理想法',
        icon: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.5.4.8.9.9 1.6h5.2c.1-.7.4-1.2.9-1.6A6 6 0 0 0 12 3Z"/>'
      }]
    },
    {
      id: 'monthly',
      label: '月度事务',
      items: [{
        id: 'monthly',
        label: '月度事务',
        short: '事务',
        desc: '报账、考勤与查漏',
        icon: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/><path d="M8.5 15l2.3 2.3 4.7-5"/>'
      }]
    }
  ];

  function allItems() {
    var list = [];
    App.navGroups.forEach(function (group) {
      group.items.forEach(function (item) { list.push(item); });
    });
    return list;
  }

  function makeNavButton(item, className) {
    var btn = App.utils.el('button', className);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', 'false');
    btn.setAttribute('data-module', item.id);
    var icon = App.utils.el('span', 'nav-icon');
    icon.appendChild(App.utils.icon(item.icon));
    btn.appendChild(icon);

    var isTab = className === 'tab-item';
    var labelText = isTab ? (item.short || item.label) : item.label;
    var labelClass = isTab ? 'tab-label' : 'nav-label';
    btn.appendChild(App.utils.el('span', labelClass, labelText));
    return btn;
  }

  // 宽屏侧边栏：按分组渲染
  function renderSidebar() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    nav.textContent = '';
    App.navGroups.forEach(function (group) {
      var section = App.utils.el('div', 'nav-group');
      section.setAttribute('role', 'presentation');
      section.appendChild(App.utils.el('div', 'nav-group-label', group.label));
      group.items.forEach(function (item) {
        var btn = makeNavButton(item, 'nav-item');
        btn.appendChild(App.utils.el('span', 'nav-desc', item.desc));
        section.appendChild(btn);
      });
      nav.appendChild(section);
    });
  }

  // 窄屏底部 Tab Bar：平铺全部模块
  function renderTabBar() {
    var bar = document.getElementById('tabBar');
    if (!bar) return;
    bar.textContent = '';
    allItems().forEach(function (item) {
      var btn = makeNavButton(item, 'tab-item');
      bar.appendChild(btn);
    });
  }

  App.modules = {};
  App.registerModule = function (id, module) { App.modules[id] = module; };

  App.switchModule = function (id) {
    var module = App.modules[id];
    if (!module) return;

    // 同步两处导航的选中态
    document.querySelectorAll('.nav-item, .tab-item').forEach(function (btn) {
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
    // 切换模块后回到顶部，避免停留在滚动位置造成视觉跳变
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

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* 离线能力不可用时不影响页面 */ });
      });
    }
  }

  function bindNav() {
    document.querySelectorAll('.nav-item, .tab-item').forEach(function (btn) {
      btn.addEventListener('click', function () { App.switchModule(btn.getAttribute('data-module')); });
    });
  }

  function init() {
    setupAppMode();
    var today = document.getElementById('todayDate');
    if (today) today.textContent = App.utils.formatDateCN();

    renderSidebar();
    renderTabBar();
    bindNav();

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
