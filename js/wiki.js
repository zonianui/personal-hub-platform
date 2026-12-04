/* 百科学习：术语检索、分类、收藏与掌握状态 */
(function () {
  'use strict';

  var App = window.App;
  var CAT_CLASS = { '艺术': 'art', '美术': 'fine', '游戏设计': 'game' };

  var state = {
    terms: window.WIKI_TERMS || [],
    favorites: App.storage.get('wiki_favorites', {}),
    mastered: App.storage.get('wiki_mastered', {}),
    category: '全部',
    query: '',
    favOnly: false
  };

  var dom = {};

  function filteredTerms() {
    var q = state.query.trim().toLowerCase();
    return state.terms.filter(function (term) {
      if (state.category !== '全部' && term.category !== state.category) return false;
      if (state.favOnly && !state.favorites[term.id]) return false;
      if (!q) return true;
      return [term.name, term.en, term.explain, term.example]
        .filter(Boolean).join(' ').toLowerCase().indexOf(q) !== -1;
    });
  }

  function makeCard(term) {
    var card = App.utils.el('article', 'term-card');
    card.setAttribute('data-id', term.id);

    var head = App.utils.el('div', 'term-head');
    var left = App.utils.el('div', '');
    left.appendChild(App.utils.el('div', 'term-name', term.name));
    left.appendChild(App.utils.el('div', 'term-en', term.en || ''));
    head.appendChild(left);
    head.appendChild(App.utils.el('span', 'term-cat ' + (CAT_CLASS[term.category] || ''), term.category));
    card.appendChild(head);

    card.appendChild(App.utils.el('div', 'term-body', term.explain || ''));
    if (term.example) {
      var example = App.utils.el('div', 'term-example');
      example.appendChild(App.utils.el('strong', '', '学习示例：'));
      example.appendChild(document.createTextNode(term.example));
      card.appendChild(example);
    }

    var actions = App.utils.el('div', 'term-actions');
    var fav = App.utils.el('button', 'mini-btn' + (state.favorites[term.id] ? ' on' : ''), state.favorites[term.id] ? '★ 已收藏' : '☆ 收藏');
    fav.type = 'button';
    fav.addEventListener('click', function () {
      if (state.favorites[term.id]) delete state.favorites[term.id];
      else state.favorites[term.id] = true;
      App.storage.set('wiki_favorites', state.favorites);
      render();
    });

    var master = App.utils.el('button', 'mini-btn' + (state.mastered[term.id] ? ' on mastered' : ''), state.mastered[term.id] ? '✓ 已掌握' : '标记掌握');
    master.type = 'button';
    master.addEventListener('click', function () {
      if (state.mastered[term.id]) delete state.mastered[term.id];
      else state.mastered[term.id] = true;
      App.storage.set('wiki_mastered', state.mastered);
      render();
    });

    actions.appendChild(fav);
    actions.appendChild(master);
    card.appendChild(actions);
    return card;
  }

  function render() {
    var list = filteredTerms();
    dom.grid.textContent = '';
    list.forEach(function (term) { dom.grid.appendChild(makeCard(term)); });

    var masteredCount = Object.keys(state.mastered).filter(function (id) { return state.mastered[id]; }).length;
    dom.progress.textContent = '词条库共 ' + state.terms.length + ' 条 · 已掌握 ' + masteredCount +
      ' 条 · 当前显示 ' + list.length + ' 条';
    dom.empty.hidden = list.length > 0;
  }

  function init() {
    dom.grid = document.getElementById('termGrid');
    dom.progress = document.getElementById('wikiProgress');
    dom.empty = document.getElementById('wikiEmpty');
    dom.search = document.getElementById('wikiSearch');
    dom.favOnly = document.getElementById('wikiFavOnly');

    dom.search.addEventListener('input', function () {
      state.query = dom.search.value;
      render();
    });
    dom.favOnly.addEventListener('change', function () {
      state.favOnly = dom.favOnly.checked;
      render();
    });

    document.querySelectorAll('#wikiFilters .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#wikiFilters .seg-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state.category = btn.getAttribute('data-category');
        render();
      });
    });

    document.getElementById('randomTermBtn').addEventListener('click', function () {
      var list = filteredTerms();
      if (!list.length) { App.toast('当前筛选下没有词条'); return; }
      var term = list[Math.floor(Math.random() * list.length)];
      var card = dom.grid.querySelector('[data-id="' + term.id + '"]');
      if (!card) return;
      card.classList.remove('is-flash');
      void card.offsetWidth;
      card.classList.add('is-flash');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      App.toast('随机词条：' + term.name);
    });

    render();
  }

  App.registerModule('wiki', {
    meta: { title: '百科学习', subtitle: '艺术、美术与游戏设计的专业术语' },
    init: init,
    onShow: function () { render(); }
  });
})();
