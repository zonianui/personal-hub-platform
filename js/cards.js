/* 资讯与词本：48 张策展卡片、日期种子轮换、术语详解与本机词本 */
(function () {
  'use strict';

  var App = window.App;
  var DATA = window.AppCards || [];
  var WIKI = window.WIKI_TERMS || [];
  var DOM = { ai: 'AI 与前沿科技', design: '设计与创意', game: '游戏与互动', travel: '风景旅游' };
  var COL = { ai: '#0088FF', design: '#6155F5', game: '#FF8D28', travel: '#34C759' };
  var DOMS = ['ai', 'design', 'game', 'travel'];

  var ICON_VIEW = {
    today: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    all: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1"/><rect x="3.5" y="13.5" width="7" height="7" rx="1"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>',
    saved: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
    pending: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/>',
    bookmarked: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
    mastered: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
    base: '<path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5Z"/><path d="M8 7h7M8 11h7M8 15h4"/>'
  };
  var ICON_DOM = {
    all: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/>',
    ai: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    design: '<circle cx="9" cy="9" r="5"/><rect x="11" y="11" width="9" height="9" rx="1.5"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="4"/><path d="M7 11v3M5.5 12.5h3M16 11.5h.01M18.5 14h.01"/>',
    travel: '<path d="m3 19 6-11 4 6 2.5-3.5L21 19H3Z"/><circle cx="17" cy="6" r="2"/>'
  };
  var LABELS = {
    today: '今日', all: '全部', saved: '稍后读',
    pending: '待学', bookmarked: '收藏', mastered: '已掌握', base: '基础词库'
  };
  var BOOK_PATH = '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>';
  var CHEVRON = '<circle cx="12" cy="12" r="9"/><path d="m10 8 4 4-4 4"/>';
  var CLOSE = '<path d="M6 6l12 12M18 6 6 18"/>';
  var CHECK = '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>';

  var state = App.storage.get('cardsState', {}) || {};
  state.bookmarks = state.bookmarks || [];
  state.mastered = state.mastered || [];
  state.pending = state.pending || [];
  state.notes = state.notes || {};
  function save() { App.storage.set('cardsState', state); }

  var byId = {}, titleMap = {};
  DATA.forEach(function (c) {
    byId[c.id] = c;
    titleMap[c.title] = c.id;
    if (c.alias) titleMap[c.alias] = c.id;
  });

  var view = 'news', tab = 'today', domain = 'all', wtab = 'pending', q = '';
  var wq = '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function svg(path) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
  }
  function seed(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) h = ((h ^ s.charCodeAt(i)) * 16777619) >>> 0;
    return h;
  }
  function today() { return App.utils.localDateKey(); }

  // 每日 6~8 条：四领域各 1 条，余下 2~4 条按领域排序补发，每领域最多 2 条
  function daily() {
    var day = today(), s = seed(day), count = 6 + (s % 3);
    var order = DOMS.slice().sort(function (a, b) { return seed(day + a) - seed(day + b); });
    var quota = { ai: 1, design: 1, game: 1, travel: 1 };
    for (var i = 0; i < count - 4; i++) quota[order[i]]++;
    var picked = [];
    DOMS.forEach(function (d) {
      var pool = DATA.filter(function (c) { return c.domain === d; });
      pool.sort(function (a, b) { return seed(day + a.id) - seed(day + b.id); });
      picked = picked.concat(pool.slice(0, quota[d]));
    });
    picked.sort(function (a, b) { return seed(day + 'o' + a.id) - seed(day + 'o' + b.id); });
    return picked;
  }

  function nodeHTML(c) {
    var seen = {}, out = [];
    (c.terms || []).forEach(function (t) {
      if (seen[t]) return;
      seen[t] = 1;
      out.push('<button type="button" class="kb-node" data-kb-term="' + esc(titleMap[t] || t) + '">' + esc(t) + '</button>');
    });
    return out.length ? '<div class="kb-nodes">' + out.join('') + '</div>' : '';
  }
  function bookHTML(c) {
    var on = state.bookmarks.indexOf(c.id) >= 0;
    return '<button type="button" class="kb-icon-btn' + (on ? ' on' : '') + '" data-kb-book="' + c.id + '" aria-label="' +
      (on ? '取消收藏' : '收藏') + '" title="' + (on ? '取消收藏' : '收藏') + '">' + svg(BOOK_PATH) + '</button>';
  }
  function markHTML(c) {
    return c.kind === '黑话' ? '<span class="kb-mark">黑话</span>' : '';
  }
  function heroHTML(c) {
    return '<section class="kb-hero">' +
      '<figure><img src="' + esc(c.image.file) + '" alt="' + esc(c.title) + '"></figure>' +
      '<div><div class="kb-title-row"><div class="kb-title-main">' + markHTML(c) +
      '<h2>' + esc(c.title) + '</h2><p class="kb-alias">' + esc(c.alias) + '</p></div>' + bookHTML(c) + '</div>' +
      '<p class="kb-lead">' + esc(c.definition) + '</p>' +
      '<p class="kb-context">' + esc(c.context) + '</p>' +
      '<div class="kb-foot">' + nodeHTML(c) + '</div></div></section>';
  }
  function itemHTML(c, layout) {
    var img = layout.indexOf('text') < 0;
    return '<article class="kb-item ' + layout + (img ? '' : ' is-text') + '">' +
      (img ? '<img src="' + esc(c.image.file) + '" alt="' + esc(c.title) + '" loading="lazy">' : '') +
      markHTML(c) +
      '<div class="kb-title-row"><h3>' + esc(c.title) + '</h3>' + bookHTML(c) + '</div>' +
      (img ? '' : '<div class="kb-alias">' + esc(c.alias) + '</div>') +
      '<p class="' + (img ? '' : 'kb-lead') + '">' + esc(c.definition) + '</p>' +
      nodeHTML(c) + '</article>';
  }
  function rowHTML(c) {
    return '<div class="kb-row"><span class="kb-sig" style="background:' + COL[c.domain] + '">' + svg(ICON_DOM[c.domain]) + '</span>' +
      '<div class="kb-rt"><h3>' + esc(c.title) + '</h3><p>' + esc(c.definition) + '</p>' + nodeHTML(c) + '</div>' +
      '<div class="kb-rr">' + bookHTML(c) + '</div></div>';
  }
  var LAYOUTS = ['span7', 'text span5', 'span6', 'text span6', 'span12', 'span7', 'text span5'];

  function renderControls() {
    var vkeys = view === 'news' ? ['today', 'all', 'saved'] : ['pending', 'bookmarked', 'mastered', 'base'];
    var cur = view === 'news' ? tab : wtab;
    var vAttr = view === 'news' ? 'data-kb-tab' : 'data-kb-wtab';
    var vCtrl = document.getElementById(view === 'news' ? 'kbViewCtrl' : 'kbWikiCtrl');
    vCtrl.innerHTML = vkeys.map(function (k) {
      return '<button type="button" class="kb-vbtn' + (cur === k ? ' on' : '') + '" ' + vAttr + '="' + k +
        '" title="' + LABELS[k] + '" aria-label="' + LABELS[k] + '" aria-pressed="' + (cur === k ? 'true' : 'false') + '">' +
        svg(ICON_VIEW[k]) + '</button>';
    }).join('');
    // 另一视图的控件同样保持同步，切换模块时无需等待重绘
    var other = document.getElementById(view === 'news' ? 'kbWikiCtrl' : 'kbViewCtrl');
    if (other && !other.childElementCount) {
      var oKeys = view === 'news' ? ['pending', 'bookmarked', 'mastered', 'base'] : ['today', 'all', 'saved'];
      var oAttr = view === 'news' ? 'data-kb-wtab' : 'data-kb-tab';
      var oCur = view === 'news' ? wtab : tab;
      other.innerHTML = oKeys.map(function (k) {
        return '<button type="button" class="kb-vbtn' + (oCur === k ? ' on' : '') + '" ' + oAttr + '="' + k +
          '" title="' + LABELS[k] + '" aria-label="' + LABELS[k] + '" aria-pressed="' + (oCur === k ? 'true' : 'false') + '">' +
          svg(ICON_VIEW[k]) + '</button>';
      }).join('');
    }

    var domCtrl = document.getElementById('kbDomCtrl');
    if (view === 'news') {
      domCtrl.innerHTML = ['all'].concat(DOMS).map(function (k) {
        return '<button type="button" class="kb-dbtn' + (domain === k ? ' on' : '') + '" data-kb-d="' + k +
          '" title="' + (k === 'all' ? '全部领域' : DOM[k]) + '" aria-label="' + (k === 'all' ? '全部领域' : DOM[k]) +
          '" aria-pressed="' + (domain === k ? 'true' : 'false') + '">' + svg(ICON_DOM[k]) + '</button>';
      }).join('');
    } else {
      domCtrl.innerHTML = '';
    }

    var title = document.getElementById('pageTitle');
    if (view === 'news') {
      title.innerHTML = esc(LABELS[tab]) + '<span class="kb-date">' + today() + '</span>';
    } else {
      title.textContent = '词本';
    }
    document.getElementById('pageSubtitle').textContent = '';

    var newsSearch = document.getElementById('kbSearchRow');
    newsSearch.hidden = !(view === 'news' && tab !== 'today');
    document.getElementById('kbWikiSearchRow').hidden = !(view === 'wiki' && wtab === 'base');
    document.getElementById('kbSearchInput').value = q;
    document.getElementById('kbWikiSearch').value = wq;
  }

  function renderNews() {
    var box = document.getElementById('kbNewsBox');
    var list = tab === 'today' ? daily()
      : (tab === 'all' ? DATA.slice() : DATA.filter(function (c) { return state.bookmarks.indexOf(c.id) >= 0; }));
    if (domain !== 'all') list = list.filter(function (c) { return c.domain === domain; });
    if (q) {
      list = list.filter(function (c) {
        return (c.title + c.alias + c.definition + c.context + c.example + c.kind).toLowerCase().indexOf(q) >= 0;
      });
    }
    if (!list.length) {
      box.innerHTML = '<div class="kb-empty">' + (tab === 'saved' ? '还没有收藏' : '未找到匹配内容') + '</div>';
      return;
    }
    if (tab === 'today' && domain === 'all') {
      var parts = [heroHTML(list[0]), '<div class="kb-feed">'];
      list.slice(1).forEach(function (c, i) {
        var lay = LAYOUTS[i % LAYOUTS.length];
        parts.push(lay === 'span12' ? '<div class="kb-item span12">' + rowHTML(c) + '</div>' : itemHTML(c, lay));
      });
      parts.push('</div>');
      box.innerHTML = parts.join('');
    } else {
      var parts2 = ['<div class="kb-feed">'];
      list.forEach(function (c, i) {
        var lay = LAYOUTS[i % LAYOUTS.length];
        parts2.push(lay === 'span12' ? '<div class="kb-item span12">' + rowHTML(c) + '</div>' : itemHTML(c, lay));
      });
      parts2.push('</div>');
      box.innerHTML = parts2.join('');
    }
  }

  function renderWiki() {
    var box = document.getElementById('kbWikiBox'), html = '<div class="kb-words">';
    if (wtab === 'pending') {
      if (!state.pending.length) html += '<div class="kb-empty">点开卡片里的词，会收进这里</div>';
      html += state.pending.map(function (t) {
        var c = byId[titleMap[t] || t];
        return '<div class="kb-word"><div class="kb-word-main"><div class="kb-wt">' + esc(t) + '</div>' +
          (c ? '<div class="kb-wd">' + esc(c.definition) + '</div>' : '') + '</div>' +
          '<button type="button" class="kb-icon-btn" data-kb-term="' + esc(titleMap[t] || t) +
          '" title="查看" aria-label="查看">' + svg(CHEVRON) + '</button></div>';
      }).join('');
    } else if (wtab === 'bookmarked' || wtab === 'mastered') {
      var ids = wtab === 'bookmarked' ? state.bookmarks : state.mastered;
      html += ids.map(function (id) { return byId[id]; }).filter(Boolean).map(function (c) {
        return '<div class="kb-word"><div class="kb-word-main"><div class="kb-wt">' + esc(c.title) +
          '</div><div class="kb-wd">' + esc(c.definition) + '</div>' + nodeHTML(c) + '</div>' +
          '<button type="button" class="kb-icon-btn" data-kb-open="' + c.id + '" title="查看" aria-label="查看">' + svg(CHEVRON) + '</button></div>';
      }).join('');
    } else {
      html += WIKI.filter(function (t) {
        return !wq || (t.name + t.en + t.explain + t.category).toLowerCase().indexOf(wq) >= 0;
      }).map(function (t) {
        return '<div class="kb-word"><div class="kb-word-main"><div class="kb-wt">' + esc(t.name) +
          ' <span class="kb-we">' + esc(t.en) + '</span></div><div class="kb-wd">' + esc(t.explain) + '</div></div></div>';
      }).join('');
    }
    box.innerHTML = html + '</div>';
  }

  function render() {
    renderControls();
    if (view === 'news') renderNews(); else renderWiki();
  }

  function openSheet(key) {
    var c = byId[titleMap[key] || key];
    if (c && state.pending.indexOf(c.title) >= 0) {
      state.pending = state.pending.filter(function (x) { return x !== c.title; });
      save();
    }
    if (!c && state.pending.indexOf(key) < 0) { state.pending.push(key); save(); }

    var id = c ? c.id : key;
    var box = document.getElementById('kbSheetBody');
    if (c) {
      var seen = {}, links = [];
      (c.related || []).concat(c.terms || []).forEach(function (k) {
        var tid = titleMap[k] || k;
        if (seen[tid] || !byId[tid]) return;
        seen[tid] = 1;
        links.push('<button type="button" class="kb-node" data-kb-sheet="' + esc(tid) + '">' + esc(byId[tid].title) + '</button>');
      });
      var onB = state.bookmarks.indexOf(c.id) >= 0, onM = state.mastered.indexOf(c.id) >= 0;
      box.innerHTML = '<img src="' + esc(c.image.file) + '" alt="' + esc(c.title) + '">' +
        '<div class="kb-sheet-in"><div class="kb-sheet-top"><div class="kb-title-main">' + markHTML(c) +
        '<h2 id="kbSheetTitle">' + esc(c.title) + '</h2><div class="kb-alias">' + esc(c.alias) + '</div></div>' +
        '<button type="button" class="kb-icon-btn" data-kb-act="close" aria-label="关闭" title="关闭">' + svg(CLOSE) + '</button></div>' +
        '<p class="kb-def">' + esc(c.definition) + '</p>' +
        '<p class="kb-para">' + esc(c.context) + '</p>' +
        '<p class="kb-para">' + esc(c.example) + '</p>' +
        (links.length ? '<div class="kb-nodes" style="margin-top:14px">' + links.join('') + '</div>' : '') +
        '<textarea class="kb-note" data-kb-note="' + esc(c.id) + '" placeholder="我的理解">' + esc(state.notes[c.id] || '') + '</textarea>' +
        '<div class="kb-sheet-foot"><button type="button" class="kb-act' + (onB ? ' on' : '') + '" data-kb-act="book" data-kb-id="' + c.id + '">' +
        svg(BOOK_PATH) + (onB ? '已收藏' : '收藏') + '</button>' +
        '<button type="button" class="kb-act' + (onM ? ' on' : '') + '" data-kb-act="master" data-kb-id="' + c.id + '">' +
        svg(CHECK) + (onM ? '已掌握' : '标记掌握') + '</button></div></div>';
    } else {
      box.innerHTML = '<div class="kb-sheet-in"><div class="kb-sheet-top"><h2 id="kbSheetTitle">' + esc(key) +
        '</h2><button type="button" class="kb-icon-btn" data-kb-act="close" aria-label="关闭" title="关闭">' + svg(CLOSE) + '</button></div>' +
        '<p class="kb-para" style="margin-top:18px">还没有收录详解，已放进待学。</p>' +
        '<textarea class="kb-note" data-kb-note="' + esc(key) + '" placeholder="我的理解">' + esc(state.notes[key] || '') + '</textarea></div>';
    }
    var dlg = document.getElementById('kbSheet');
    if (!dlg.open) dlg.showModal();
    if (view === 'wiki') renderWiki();
  }

  function toggleBook(id) {
    var i = state.bookmarks.indexOf(id);
    if (i >= 0) state.bookmarks.splice(i, 1); else state.bookmarks.push(id);
    save();
    render();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-kb-tab]');
    if (t) { tab = t.getAttribute('data-kb-tab'); q = ''; render(); return; }
    t = e.target.closest('[data-kb-wtab]');
    if (t) { wtab = t.getAttribute('data-kb-wtab'); wq = ''; render(); return; }
    t = e.target.closest('[data-kb-d]');
    if (t) { domain = t.getAttribute('data-kb-d'); render(); return; }
    t = e.target.closest('[data-kb-book]');
    if (t) { toggleBook(t.getAttribute('data-kb-book')); return; }
    t = e.target.closest('[data-kb-open]');
    if (t) { openSheet(t.getAttribute('data-kb-open')); return; }
    t = e.target.closest('[data-kb-term]');
    if (t) { openSheet(t.getAttribute('data-kb-term')); return; }
    t = e.target.closest('[data-kb-sheet]');
    if (t) { openSheet(t.getAttribute('data-kb-sheet')); return; }
    t = e.target.closest('[data-kb-act]');
    if (t) {
      var act = t.getAttribute('data-kb-act'), id = t.getAttribute('data-kb-id');
      if (act === 'close') { document.getElementById('kbSheet').close(); return; }
      if (act === 'book' && id) { toggleBook(id); openSheet(id); return; }
      if (act === 'master' && id) {
        var i = state.mastered.indexOf(id);
        if (i >= 0) state.mastered.splice(i, 1); else state.mastered.push(id);
        save(); openSheet(id); return;
      }
    }
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'kbSearchInput') { q = el.value.trim().toLowerCase(); render(); }
    else if (el.id === 'kbWikiSearch') { wq = el.value.trim().toLowerCase(); renderWiki(); }
    else if (el.matches && el.matches('[data-kb-note]')) {
      state.notes[el.getAttribute('data-kb-note')] = el.value;
      save();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var dlg = document.getElementById('kbSheet');
      if (dlg && dlg.open) dlg.close();
    }
  });

  App.registerModule('news', {
    meta: { title: '今日', subtitle: '' },
    onShow: function () { view = 'news'; render(); }
  });
  App.registerModule('wiki', {
    meta: { title: '词本', subtitle: '' },
    onShow: function () { view = 'wiki'; render(); }
  });
})();
