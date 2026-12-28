/* 人生指南：本地结构化 786 条循证建议，检索/章节/术语与详情浮层
   数据来源「高性价比人生指南」（刘宇航，CC BY 4.0），同步于 2026-12-28，界面重新编排、正文文字未改动。
   视觉遵循 apple-design-skill 与 18 条精简约束；样式作用域限定 #view-life 与 #lgSheet。 */
(function () {
  'use strict';

  var App = window.App;
  if (!App) return;

  var ICONS = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    chapters: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="2"/></svg>',
    terms: '<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z"/><path d="M9 9h6M9 13h6M9 17h3"/></svg>'
  };

  var LIMIT = 20;
  var state = { tab: 'search', q: '', sec: '', ratio: '', grade: '', cost: '', special: '', limit: LIMIT };
  var root, bodyEl, segEl, sheet, sheetBody;
  var ALL = [], BY_ID = {}, loaded = false, loading = false, queue = [];
  var meta = {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function mdText(s) {
    return String(s == null ? '' : s).replace(/\*\*/g, '').replace(/\\([*_])/g, '$1');
  }
  // 正文里的 [文字](https://...) 与 <https://...> 渲染为可点外链，其余严格转义
  function mdLinks(s) {
    var t = esc(mdText(s));
    t = t.replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, function (_, label, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
    });
    t = t.replace(/&lt;(https:\/\/[^&>\s]+)&gt;/g, function (_, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + '</a>';
    });
    return t;
  }
  function buildIndex() {
    var g = window.LIFE_GUIDE;
    if (!g) return;
    meta = g.meta || {};
    ALL = []; BY_ID = {};
    (g.sections || []).forEach(function (s) {
      (s.entries || []).forEach(function (e) {
        var item = Object.assign({}, e, { secTitle: s.title, tone: (parseInt(s.n, 10) - 1) % 4 });
        item.hay = [item.title, item.human, item.cost, item.gain, item.note, item.src, item.grade, s.title]
          .join('\n').replace(/\*\*/g, '').replace(/\\([*_])/g, '$1').toLowerCase();
        ALL.push(item);
        BY_ID[item.id] = item;
      });
    });
    loaded = true;
  }
  var LOAD_TIMEOUT = 20000;
  var retryCount = 0;

  function errorHTML() {
    return '<div class="lg-empty"><p>未能读取本地指南数据，请检查网络或缓存。</p><button type="button" class="lg-retry" data-lg-retry>重试读取</button></div>';
  }
  function finishOk() {
    loading = false;
    flush();
  }
  function finishFail() {
    loading = false;
    if (bodyEl) bodyEl.innerHTML = errorHTML();
    queue = [];
  }
  // 优先读取 gzip 压缩数据（比原 JS 小约 62%，降低手机弱网失败率）；不支持流式解压或失败时回退原 JS
  function loadPlain() {
    var settled = false;
    var s = document.createElement('script');
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      s.onload = s.onerror = null;
      if (s.parentNode) s.parentNode.removeChild(s);
      finishFail();
    }, LOAD_TIMEOUT);
    s.src = 'data/life-guide.js' + (retryCount ? '?r=' + retryCount : '');
    s.onload = function () {
      if (settled) return;
      settled = true; clearTimeout(timer);
      if (!window.LIFE_GUIDE) { finishFail(); return; }
      try { buildIndex(); finishOk(); }
      catch (e) { console.error('人生指南数据解析失败', e); finishFail(); }
    };
    s.onerror = function () {
      if (settled) return;
      settled = true; clearTimeout(timer);
      if (s.parentNode) s.parentNode.removeChild(s);
      finishFail();
    };
    document.head.appendChild(s);
  }
  function loadCompressed() {
    if (typeof fetch !== 'function' || typeof DecompressionStream !== 'function' || typeof Blob !== 'function') {
      loadPlain(); return;
    }
    var settled = false;
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (!settled && ctrl) ctrl.abort(); }, LOAD_TIMEOUT);
    fetch('data/life-guide.json.gz' + (retryCount ? '?r=' + retryCount : ''), ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (resp) {
        if (!resp || !resp.ok) throw new Error('HTTP ' + (resp && resp.status));
        return resp.arrayBuffer().then(function (buf) {
          return new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
        }).then(function (stream) {
          return new Response(stream).text();
        });
      })
      .then(function (text) {
        if (settled) return;
        settled = true; clearTimeout(timer);
        window.LIFE_GUIDE = JSON.parse(text);
        buildIndex();
        finishOk();
      })
      .catch(function (err) {
        if (settled) return;
        settled = true; clearTimeout(timer);
        console.warn('压缩指南读取失败，回退原数据', err);
        loadPlain();
      });
  }
  function ensureData(done, force) {
    if (loaded) { done(); return; }
    if (force) retryCount++;
    queue.push(done);
    if (loading) return;
    loading = true;
    if (bodyEl) bodyEl.innerHTML = '<p class="lg-empty">正在读取本地指南 …</p>';
    loadCompressed();
  }
  function flush() {
    var list = queue.slice(); queue = [];
    list.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }

  function matches(e) {
    if (state.sec && e.sec !== state.sec) return false;
    if (state.ratio && e.ratio !== state.ratio) return false;
    if (state.grade && e.grade !== state.grade) return false;
    if (state.cost === 'free' && e.money !== '0') return false;
    if (state.cost === 'quick' && e.time !== '少') return false;
    if (state.cost === 'easy' && e.will !== '否') return false;
    if (state.special === 'dispute' && !e.dispute) return false;
    if (state.special === 'todo' && !e.todo) return false;
    if (state.q) {
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (e.hay.indexOf(words[i]) < 0) return false;
    }
    return true;
  }
  function filtered() {
    return ALL.filter(matches);
  }
  function flags(e) {
    var out = '';
    if (e.dispute) out += '<span class="lg-flag dispute">争议</span>';
    if (e.todo) out += '<span class="lg-flag todo">待核实</span>';
    return out;
  }
  function cardHTML(e) {
    return '<button type="button" class="lg-card" data-lg-open="' + esc(e.id) + '" data-tone="' + e.tone + '">' +
      '<div class="lg-card-top"><span class="lg-idx">' + esc(e.sec) + '.' + esc(e.n) + '</span>' + flags(e) + '</div>' +
      '<h3 class="lg-h3">' + esc(e.title) + '</h3>' +
      '<p class="lg-human">' + esc(mdText(e.human)) + '</p>' +
      '<div class="lg-card-foot">' + esc(e.secTitle) + '<span class="lg-grade">证据 ' + esc(e.grade) + ' 级</span></div>' +
      '</button>';
  }
  function controlsHTML(total) {
    var secs = (window.LIFE_GUIDE && window.LIFE_GUIDE.sections) || [];
    var opt = function (val, label, cur) { return '<option value="' + val + '"' + (cur === val ? ' selected' : '') + '>' + label + '</option>'; };
    return '<div class="lg-filters">' +
      '<div class="lg-search-line"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>' +
      '<input type="search" id="lgSearch" placeholder="搜索建议、出处或关键词" aria-label="搜索人生指南" value="' + esc(state.q) + '"></div>' +
      '<div class="lg-select-row">' +
      '<select id="lgSec" aria-label="按章节筛选"><option value="">全部章节</option>' +
      secs.map(function (s) { return opt(s.n, s.n + '. ' + s.title, state.sec); }).join('') + '</select>' +
      '<select id="lgRatio" aria-label="按性价比筛选">' + opt('', '全部性价比', state.ratio) + opt('极高', '性价比 极高', state.ratio) + opt('高', '性价比 高', state.ratio) + opt('一般', '性价比 一般', state.ratio) + '</select>' +
      '<select id="lgGrade" aria-label="按证据等级筛选">' + opt('', '全部证据', state.grade) + opt('A', '证据 A', state.grade) + opt('B', '证据 B', state.grade) + opt('C', '证据 C', state.grade) + '</select>' +
      '<select id="lgCost" aria-label="按成本筛选">' + opt('', '不限成本', state.cost) + opt('free', '不花钱', state.cost) + opt('quick', '顺手', state.cost) + opt('easy', '不用毅力', state.cost) + '</select>' +
      '</div>' +
      '<div class="lg-special-row">' +
      '<button type="button" data-lg-special="dispute" aria-pressed="' + (state.special === 'dispute') + '">争议</button>' +
      '<button type="button" data-lg-special="todo" aria-pressed="' + (state.special === 'todo') + '">含待核实</button>' +
      '<span class="lg-count" id="lgCount">' + total + ' / ' + ALL.length + ' 条</span>' +
      '</div></div>';
  }
  function searchHTML() {
    var list = filtered();
    var shown = list.slice(0, state.limit);
    var html = controlsHTML(list.length);
    if (!shown.length) return html + '<p class="lg-empty">没有符合条件的条目</p>' + credit();
    html += '<div class="lg-cards">' + shown.map(cardHTML).join('') + '</div>';
    if (list.length > shown.length) {
      html += '<button type="button" class="lg-more" data-lg-more>显示更多（' + (list.length - shown.length) + ' 条）</button>';
    }
    return html + credit();
  }
  function chaptersHTML() {
    var secs = (window.LIFE_GUIDE && window.LIFE_GUIDE.sections) || [];
    var html = '<div class="lg-cards">' + secs.map(function (s, i) {
      return '<button type="button" class="lg-card lg-chapter" data-lg-sec="' + esc(s.n) + '" data-tone="' + (i % 4) + '">' +
        '<div class="lg-card-top"><span class="lg-idx">' + esc(s.n) + '</span><span class="lg-grade">' + s.entries.length + ' 条</span></div>' +
        '<h3 class="lg-h3">' + esc(s.title) + '</h3></button>';
    }).join('') + '</div>' + credit();
    return html;
  }
  function glossaryHTML() {
    var g = (window.LIFE_GUIDE && window.LIFE_GUIDE.glossary) || [];
    if (!g.length) return '<p class="lg-empty">暂无术语表</p>' + credit();
    return '<div class="lg-gloss">' + g.map(function (x) {
      return '<div class="lg-gloss-row"><dt>' + esc(x.term) + '</dt><dd>' + esc(mdText(x.meaning)) + '</dd></div>';
    }).join('') + '</div>' + credit();
  }
  function credit() {
    var m = meta;
    if (!m.source) return '';
    return '<div class="lg-credit">内容改编自「' + esc(m.title) + '」· 作者 ' + esc(m.author) +
      ' · <a href="' + esc(m.source) + '" target="_blank" rel="noopener noreferrer">原文仓库</a>' +
      ' · <a href="' + esc(m.license) + '" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>' +
      ' · 同步于 ' + esc(m.synced) + '（' + esc(m.adapted) + '）</div>';
  }
  function renderSeg() {
    if (!segEl) return;
    segEl.innerHTML = [['search', '检索', ICONS.search], ['chapters', '章节', ICONS.chapters], ['terms', '术语', ICONS.terms]]
      .map(function (v) {
        return '<button type="button" role="tab" data-lg-tab="' + v[0] + '" aria-selected="' + (state.tab === v[0]) + '" aria-label="' + v[1] + '">' + v[2] + v[1] + '</button>';
      }).join('');
  }
  function render() {
    if (!root || !bodyEl) return;
    renderSeg();
    if (!loaded) { bodyEl.innerHTML = loading ? '<p class="lg-empty">正在读取本地指南 …</p>' : errorHTML(); return; }
    bodyEl.innerHTML = state.tab === 'chapters' ? chaptersHTML() : state.tab === 'terms' ? glossaryHTML() : searchHTML();
  }
  function openDetail(id) {
    var e = BY_ID[id];
    if (!e) return;
    var row = function (k, v) { return v ? '<div class="lg-row"><span>' + k + '</span><p>' + mdLinks(v) + '</p></div>' : ''; };
    sheetBody.innerHTML =
      '<div class="lg-d-top"><span class="lg-idx">' + esc(e.sec) + '.' + esc(e.n) + '</span>' + flags(e) +
      '<button type="button" class="lg-close" data-lg-close aria-label="关闭"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<h2 id="lgSheetTitle" class="lg-d-title">' + esc(e.title) + '</h2>' +
      '<div class="lg-d-sub">' + esc(e.secTitle) + ' · 证据 ' + esc(e.grade) + ' 级' + (e.ratio ? ' · 性价比 ' + esc(e.ratio) : '') + '</div>' +
      row('说人话', e.human) + row('成本', e.cost) + row('收益', e.gain) + row('备注', e.note) + row('来源', e.src) +
      credit();
    if (typeof sheet.showModal === 'function') sheet.showModal();
    else sheet.setAttribute('open', '');
    sheetBody.scrollTop = 0;
  }
  function closeDetail() {
    if (typeof sheet.close === 'function') sheet.close();
    else sheet.removeAttribute('open');
  }

  function bind() {
    root.addEventListener('click', function (ev) {
      var t = ev.target;
      var tab = t.closest('[data-lg-tab]');
      if (tab) { state.tab = tab.getAttribute('data-lg-tab'); state.limit = LIMIT; render(); return; }
      var open = t.closest('[data-lg-open]');
      if (open) { openDetail(open.getAttribute('data-lg-open')); return; }
      var sec = t.closest('[data-lg-sec]');
      if (sec) {
        state.sec = sec.getAttribute('data-lg-sec'); state.tab = 'search'; state.limit = LIMIT;
        render(); window.scrollTo(0, 0); return;
      }
      if (t.closest('[data-lg-more]')) { state.limit += LIMIT; render(); return; }
      if (t.closest('[data-lg-retry]')) { ensureData(render, true); return; }
      var sp = t.closest('[data-lg-special]');
      if (sp) {
        var v = sp.getAttribute('data-lg-special');
        state.special = state.special === v ? '' : v; state.limit = LIMIT; render();
      }
    });
    root.addEventListener('input', function (ev) {
      if (ev.target.id === 'lgSearch') { state.q = ev.target.value.trim(); state.limit = LIMIT; render(); }
    });
    root.addEventListener('change', function (ev) {
      var map = { lgSec: 'sec', lgRatio: 'ratio', lgGrade: 'grade', lgCost: 'cost' };
      var key = map[ev.target.id];
      if (!key) return;
      state[key] = ev.target.value; state.limit = LIMIT; render();
    });
    sheet.addEventListener('click', function (ev) {
      if (ev.target === sheet || ev.target.closest('[data-lg-close]')) closeDetail();
    });
    sheetBody.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-lg-close]')) closeDetail();
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && sheet && sheet.open) closeDetail();
    }, true);
  }

  App.registerModule('life', {
    meta: {
      title: '人生指南',
      subtitle: '循证建议、成本与原始出处',
      action: { label: '随机一条', onClick: function () {
        ensureData(function () {
          if (!ALL.length) return;
          var e = ALL[Math.floor(Math.random() * ALL.length)];
          openDetail(e.id);
        });
      } }
    },
    init: function () {
      root = document.getElementById('view-life');
      if (!root) return;
      bodyEl = document.getElementById('lgBody');
      segEl = document.getElementById('lgSeg');
      sheet = document.getElementById('lgSheet');
      sheetBody = document.getElementById('lgSheetBody');
      bind();
    },
    onShow: function () { ensureData(render); }
  });
})();
