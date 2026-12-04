/* 每日灵感：快速记录、检索、编辑与删除临时想法，数据仅存于本机浏览器 */
(function () {
  'use strict';

  var App = window.App;
  var KEY = 'ideas';
  var MAX = 2000;

  function newId() {
    return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function load() {
    var raw = App.storage.get(KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (item) {
      return item && typeof item.text === 'string' && isFinite(Number(item.createdAt));
    }).map(function (item) {
      var created = Number(item.createdAt);
      var updated = Number(item.updatedAt);
      return {
        id: String(item.id || newId()),
        text: item.text.slice(0, MAX),
        createdAt: created,
        updatedAt: isFinite(updated) && updated >= created ? updated : created
      };
    });
  }

  var state = {
    items: load(),
    query: '',
    editingId: null
  };

  var dom = {};

  function save() { App.storage.set(KEY, state.items); }

  function pad(n) { return App.utils.pad(n); }

  function formatTime(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function find(id) {
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].id === id) return state.items[i];
    }
    return null;
  }

  function visibleItems() {
    var q = state.query.trim().toLowerCase();
    return state.items.slice().sort(function (a, b) { return b.updatedAt - a.updatedAt; })
      .filter(function (item) { return !q || item.text.toLowerCase().indexOf(q) !== -1; });
  }

  function updateCounter() {
    dom.counter.textContent = dom.input.value.length + ' / ' + MAX;
  }

  function add() {
    var text = dom.input.value.trim();
    if (!text) {
      App.toast('先写下一点内容吧');
      dom.input.focus();
      return;
    }
    var now = Date.now();
    state.items.push({ id: newId(), text: text, createdAt: now, updatedAt: now });
    save();
    dom.input.value = '';
    updateCounter();
    // 保存后清除筛选，确保新灵感立即可见
    state.query = '';
    dom.search.value = '';
    state.editingId = null;
    render();
    App.toast('灵感已保存');
  }

  function commitEdit(id, value) {
    var text = String(value || '').trim();
    if (!text) {
      App.toast('内容不能为空');
      return;
    }
    var item = find(id);
    if (!item) return;
    item.text = text.slice(0, MAX);
    item.updatedAt = Date.now();
    state.editingId = null;
    save();
    render();
    App.toast('修改已保存');
  }

  function remove(id) {
    state.items = state.items.filter(function (item) { return item.id !== id; });
    if (state.editingId === id) state.editingId = null;
    save();
    render();
    App.toast('灵感已删除');
  }

  function actionButton(label, cls, handler) {
    var btn = App.utils.el('button', cls, label);
    btn.type = 'button';
    btn.addEventListener('click', handler);
    return btn;
  }

  function makeCard(item) {
    var card = App.utils.el('article', 'idea-card');
    card.setAttribute('data-id', item.id);

    if (state.editingId === item.id) {
      var editInput = App.utils.el('textarea', 'idea-input idea-edit-input');
      editInput.value = item.text;
      editInput.rows = 4;
      editInput.maxLength = MAX;
      editInput.setAttribute('aria-label', '编辑灵感内容');
      card.appendChild(editInput);

      var editActions = App.utils.el('div', 'idea-actions');
      editActions.appendChild(actionButton('保存修改', 'mini-btn on', function () {
        commitEdit(item.id, editInput.value);
      }));
      editActions.appendChild(actionButton('取消', 'mini-btn', function () {
        state.editingId = null;
        render();
      }));
      editInput.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          commitEdit(item.id, editInput.value);
        } else if (e.key === 'Escape') {
          state.editingId = null;
          render();
        }
      });
      card.appendChild(editActions);
      setTimeout(function () {
        editInput.focus();
        editInput.setSelectionRange(editInput.value.length, editInput.value.length);
      }, 0);
      return card;
    }

    // 使用 textContent 渲染不可信内容，避免 HTML 注入
    card.appendChild(App.utils.el('p', 'idea-text', item.text));

    var time = App.utils.el('div', 'idea-time');
    time.appendChild(App.utils.el('span', '', '创建 ' + formatTime(item.createdAt)));
    if (item.updatedAt - item.createdAt >= 60000) {
      time.appendChild(App.utils.el('span', 'idea-time-dot', '·'));
      time.appendChild(App.utils.el('span', '', '更新 ' + formatTime(item.updatedAt)));
    }
    card.appendChild(time);

    var actions = App.utils.el('div', 'idea-actions');
    actions.appendChild(actionButton('编辑', 'mini-btn', function () {
      state.editingId = item.id;
      render();
    }));
    actions.appendChild(actionButton('删除', 'mini-btn idea-del', function () { remove(item.id); }));
    card.appendChild(actions);
    return card;
  }

  function render() {
    var list = visibleItems();
    dom.list.textContent = '';
    list.forEach(function (item) { dom.list.appendChild(makeCard(item)); });

    dom.summary.textContent = '共 ' + state.items.length + ' 条灵感' +
      (state.query.trim() ? ' · 当前显示 ' + list.length + ' 条' : ' · 按最近更新排序');
    dom.empty.hidden = list.length > 0;
    if (!list.length) {
      var noneAtAll = state.items.length === 0;
      dom.emptyTitle.textContent = noneAtAll ? '还没有灵感' : '没有匹配的灵感';
      dom.emptyHint.textContent = noneAtAll ? '在上方写下第一个想法吧。' : '试试其他关键词，或清空搜索条件。';
    }
  }

  function init() {
    dom.input = document.getElementById('ideaInput');
    dom.counter = document.getElementById('ideaCounter');
    dom.addBtn = document.getElementById('ideaAddBtn');
    dom.search = document.getElementById('ideaSearch');
    dom.list = document.getElementById('ideaList');
    dom.summary = document.getElementById('ideaSummary');
    dom.empty = document.getElementById('ideaEmpty');
    dom.emptyTitle = document.getElementById('ideaEmptyTitle');
    dom.emptyHint = document.getElementById('ideaEmptyHint');

    dom.input.addEventListener('input', updateCounter);
    dom.input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        add();
      }
    });
    dom.addBtn.addEventListener('click', add);
    dom.search.addEventListener('input', function () {
      state.query = dom.search.value;
      state.editingId = null;
      render();
    });

    updateCounter();
    render();
  }

  App.registerModule('ideas', {
    meta: {
      title: '每日灵感',
      subtitle: '随手记录与管理临时想法',
      action: {
        label: '＋ 记录灵感',
        onClick: function () {
          dom.input.focus();
          dom.input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    },
    init: init,
    onShow: function () { render(); }
  });
})();
