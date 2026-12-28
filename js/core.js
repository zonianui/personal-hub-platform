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
     侧边栏（宽屏）按分组展示；底部玻璃标签栏（窄屏）取 PRIMARY_TAB_IDS 常驻四项，
     其余模块自动归入加号展开菜单，均由本配置自动生成。 */
  var PRIMARY_TAB_IDS = ['news', 'water', 'monthly', 'life'];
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
    },
    {
      id: 'life',
      label: '生活参考',
      items: [{
        id: 'life',
        label: '人生指南',
        short: '指南',
        desc: '循证建议与原始出处',
        icon: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v17H6.5A1.5 1.5 0 0 0 5 21.5v-17Z"/><path d="M9 8h6M9 12h6"/>'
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
    var isAction = btn.classList.contains('gtb-action');
    btn.setAttribute('role', isAction ? 'menuitem' : 'tab');
    btn.setAttribute(isAction ? 'aria-current' : 'aria-selected', 'false');
    btn.setAttribute('data-module', item.id);
    var icon = App.utils.el('span', 'nav-icon');
    icon.appendChild(App.utils.icon(item.icon));
    btn.appendChild(icon);

    var isTab = btn.classList.contains('tab-item');
    var labelText = isTab ? (item.short || item.label) : item.label;
    var labelClass = isTab ? 'tab-label' : (isAction ? 'gtb-action-label' : 'nav-label');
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

  // 窄屏玻璃标签栏：常驻四项 + 加号展开菜单（其余模块）
  function renderTabBar() {
    var tabs = document.getElementById('gtbTabs');
    var menu = document.getElementById('gtbMenu');
    var panel = document.getElementById('gtbPanel');
    if (!tabs || !menu || !panel) return;
    tabs.textContent = '';
    menu.textContent = '';

    var items = allItems();
    var primary = [];
    PRIMARY_TAB_IDS.forEach(function (id) {
      items.forEach(function (item) { if (item.id === id) primary.push(item); });
    });
    var more = items.filter(function (item) { return PRIMARY_TAB_IDS.indexOf(item.id) === -1; });

    primary.forEach(function (item) {
      tabs.appendChild(makeNavButton(item, 'tab-item gtb-tab'));
    });
    more.forEach(function (item) {
      var btn = makeNavButton(item, 'gtb-action');
      if (item.desc) btn.appendChild(App.utils.el('span', 'gtb-action-desc', item.desc));
      menu.appendChild(btn);
    });
    panel.style.setProperty('--gtb-count', String(primary.length));
    setMenuOpen(false, -1, false);
  }

  // 更新通透选中块位置；当前模块在加号菜单中时隐藏主选中块
  function syncSelection(id) {
    var panel = document.getElementById('gtbPanel');
    if (!panel) return;
    var tabs = Array.prototype.slice.call(document.querySelectorAll('#gtbTabs .tab-item'));
    var idx = -1;
    tabs.forEach(function (btn, i) { if (btn.getAttribute('data-module') === id) idx = i; });
    var empty = idx < 0;
    panel.classList.toggle('is-empty', empty);
    if (empty) {
      panel.classList.remove('is-sliding');
      return;
    }
    if (panel.dataset.sel !== String(idx)) {
      panel.classList.remove('is-sliding');
      void panel.offsetWidth;
      panel.classList.add('is-sliding');
      clearTimeout(panel._lensTimer);
      panel._lensTimer = setTimeout(function () { panel.classList.remove('is-sliding'); }, 340);
    }
    panel.dataset.sel = String(idx);
    panel.style.setProperty('--gtb-sel', String(idx));
  }

  var menuOpen = false;
  function setMenuOpen(open, focusIndex, returnFocus) {
    var cluster = document.getElementById('tabBar');
    var menu = document.getElementById('gtbMenu');
    var toggle = document.getElementById('gtbToggle');
    if (!cluster || !menu || !toggle) return;
    menuOpen = Boolean(open);
    cluster.classList.toggle('is-open', menuOpen);
    toggle.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', menuOpen ? '收起更多模块' : '展开更多模块');
    var actions = Array.prototype.slice.call(menu.querySelectorAll('.gtb-action'));
    var hadFocus = actions.indexOf(document.activeElement) !== -1;
    menu.setAttribute('aria-hidden', menuOpen ? 'false' : 'true');
    if ('inert' in menu) menu.inert = !menuOpen;
    actions.forEach(function (btn) { btn.tabIndex = menuOpen ? 0 : -1; });
    if (!menuOpen) {
      if (returnFocus !== false && hadFocus) toggle.focus();
    } else if (typeof focusIndex === 'number' && actions[focusIndex]) {
      actions[focusIndex].focus();
    }
  }

  App.modules = {};
  App.registerModule = function (id, module) { App.modules[id] = module; };

  App.switchModule = function (id) {
    var module = App.modules[id];
    if (!module) return;

    // 同步侧边栏、主标签栏与加号菜单三处的选中态
    document.querySelectorAll('.nav-item, .tab-item, .gtb-action').forEach(function (btn) {
      var active = btn.getAttribute('data-module') === id;
      btn.classList.toggle('is-active', active);
      if (btn.classList.contains('gtb-action')) {
        btn.setAttribute('aria-current', active ? 'page' : 'false');
      } else {
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      }
    });
    syncSelection(id);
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
    document.querySelectorAll('.nav-item, .tab-item, .gtb-action').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isAction = btn.classList.contains('gtb-action');
        if (isAction || menuOpen) setMenuOpen(false, -1, !isAction);
        App.switchModule(btn.getAttribute('data-module'));
      });
    });

    var toggle = document.getElementById('gtbToggle');
    var menu = document.getElementById('gtbMenu');
    var cluster = document.getElementById('tabBar');
    if (toggle && menu) {
      var actions = Array.prototype.slice.call(menu.querySelectorAll('.gtb-action'));
      toggle.addEventListener('click', function () { setMenuOpen(!menuOpen); });
      toggle.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          setMenuOpen(true, -1, false);
          if (actions.length) actions[event.key === 'ArrowDown' ? 0 : actions.length - 1].focus();
        } else if (event.key === 'Escape' && menuOpen) {
          event.preventDefault(); setMenuOpen(false);
        }
      });
      actions.forEach(function (btn, i) {
        btn.addEventListener('keydown', function (event) {
          var next = -1;
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (i + 1) % actions.length;
          else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (i + actions.length - 1) % actions.length;
          else if (event.key === 'Home') next = 0;
          else if (event.key === 'End') next = actions.length - 1;
          else if (event.key === 'Escape') { event.preventDefault(); setMenuOpen(false); return; }
          if (next >= 0) { event.preventDefault(); actions[next].focus(); }
        });
      });
    }
    document.addEventListener('pointerdown', function (event) {
      if (menuOpen && cluster && !event.composedPath().includes(cluster)) setMenuOpen(false, -1, false);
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
