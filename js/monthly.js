/* 月度事务：月度规则 → 当月实例，勾选核对、查漏筛选与 iPhone 日历 .ics 导出
   视觉遵循 apple-design-skill 与折射玻璃规范；样式作用域限定 #view-monthly。 */
(function () {
  'use strict';

  var App = window.App;
  if (!App) return;

  var CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var CHEV = '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  var ICONS = {
    month: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    check: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.3 2.3 4.7-5"/></svg>',
    rules: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="8" cy="17" r="2"/></svg>'
  };

  var view = 'month', filter = 'all', openId = 'r1';
  var root, box, monthEl, segEl;
  var state = load();

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function defaults() {
    return window.MONTHLY_DEFAULT || { rules: [], once: [] };
  }
  function load() {
    var d = App.storage.get('monthly', null);
    if (!d || !Array.isArray(d.rules) || !d.months) {
      var base = clone(defaults());
      base.months = {};
      if (!Array.isArray(base.once)) base.once = [];
      return base;
    }
    if (!Array.isArray(d.once)) d.once = [];
    // 后续在数据文件中追加的默认规则按 id 自动补齐，不覆盖用户已保存的日期与步骤
    var have = d.rules.map(function (r) { return r.id; });
    defaults().rules.forEach(function (r) {
      if (have.indexOf(r.id) < 0) d.rules.push(clone(r));
    });
    return d;
  }
  function save() { App.storage.set('monthly', state); }

  function monthKey() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  }
  function monthLabel() {
    var d = new Date();
    return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月';
  }
  function rec() {
    var k = monthKey();
    if (!state.months[k]) state.months[k] = {};
    return state.months[k];
  }
  function allItems() {
    var r = rec(), k = monthKey();
    var list = state.rules.map(function (rule) {
      return {
        id: rule.id, kind: rule.kind, title: rule.title, rhythm: rule.rhythm,
        day: rule.day, path: rule.path, steps: rule.steps, checked: r[rule.id] || []
      };
    });
    state.once.filter(function (o) { return (o.date || '').indexOf(k) === 0; }).forEach(function (o) {
      list.push({
        id: o.id, kind: 'once', title: o.title, rhythm: o.date, day: o.date.slice(8),
        path: '', steps: o.steps, checked: r[o.id] || [], once: true
      });
    });
    return list;
  }
  function status(item) {
    if (item.checked.length >= item.steps.length && item.steps.length > 0) return 'done';
    var day = parseInt(item.day, 10);
    if (!day || isNaN(day)) return 'todo';
    var last = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate();
    if (item.day === 'end') day = last;
    var today = new Date().getDate();
    if (day < today) return 'late';
    if (day - today <= 2) return 'soon';
    return 'todo';
  }
  function dayText(item) {
    if (item.once && item.day) return item.rhythm;
    if (item.day === 'end') return '月末最后一天';
    if (item.day) return '每月 ' + item.day + ' 日';
    return item.rhythm;
  }

  function heroHTML(list) {
    var total = list.length;
    var done = list.filter(function (i) { return i.steps.length > 0 && i.checked.length >= i.steps.length; }).length;
    var pct = total ? Math.round(done / total * 100) : 0;
    var axis = list.slice(0, 3).map(function (i) {
      var s = status(i);
      return '<div class="mv-axis-item ' + (s === 'done' ? 'done' : s === 'late' ? 'late' : '') + '">' +
        '<span class="mv-dot"></span><span class="mv-axis-name">' + esc(i.title) + '</span>' +
        '<span class="mv-axis-day">' + esc(i.day ? (i.day === 'end' ? '月末' : i.day + ' 日') : '日期待定') + '</span></div>';
    }).join('');
    return '<section class="mv-hero">' +
      '<div><div class="mv-count">' + done + '<small> / ' + total + ' 件</small></div>' +
      '<div class="mv-bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="mv-axis">' + axis + '</div></section>';
  }
  function cardHTML(item) {
    var s = status(item), flag = '';
    if (s === 'late') flag = '<span class="mv-flag late">逾期</span>';
    else if (s === 'soon') flag = '<span class="mv-flag soon">临近</span>';
    var open = openId === item.id;
    var steps = item.steps.map(function (t, idx) {
      var on = item.checked.indexOf(idx) >= 0;
      return '<li class="mv-step' + (on ? ' done' : '') + '"><button type="button" data-step="' + item.id + ':' + idx + '" aria-pressed="' + on + '" aria-label="' + esc(t) + '"><span>' + CHECK + '</span></button>' +
        '<span class="mv-step-text">' + esc(t) + '</span></li>';
    }).join('');
    return '<article class="mv-card' + (open ? ' open' : '') + '" data-kind="' + item.kind + '">' +
      '<div class="mv-head">' +
      '<button type="button" class="mv-check" data-toggle="' + item.id + '" aria-pressed="' + (s === 'done') + '" aria-label="完成 ' + esc(item.title) + '">' + CHECK + '</button>' +
      '<div class="mv-main"><div class="mv-title-row"><h2 class="mv-h3">' + esc(item.title) + '</h2>' + flag + '</div>' +
      '<div class="mv-when">' + esc(dayText(item)) + '</div></div>' +
      '<button type="button" class="mv-toggle" data-open="' + item.id + '" aria-label="展开步骤" aria-expanded="' + open + '">' + CHEV + '</button></div>' +
      (item.steps.length ? '<ol class="mv-steps">' + steps + '</ol>' : '') +
      (item.path ? '<div class="mv-path">' + esc(item.path) + '</div>' : '') +
      '</article>';
  }
  function rulesHTML() {
    var html = state.rules.map(function (r) {
      return '<section class="mv-card mv-rule" data-kind="' + r.kind + '">' +
        '<div class="mv-rule-head"><strong>' + esc(r.title) + '</strong></div>' +
        '<label class="mv-field"><span>每月日期</span><input type="text" inputmode="numeric" data-day="' + r.id + '" value="' + esc(r.day) + '" placeholder="如 15、25 或 end"></label>' +
        '<label class="mv-field"><span>动作步骤</span><textarea data-steps="' + r.id + '" rows="' + Math.max(4, r.steps.length) + '" style="height:' + (Math.max(4, r.steps.length) * 24 + 16) + 'px">' + esc(r.steps.join('\n')) + '</textarea></label>' +
        '</section>';
    }).join('');
    html += '<div class="mv-rule-foot"><button type="button" class="mv-primary" id="mvSaveRules">保存规则</button>' +
      '<button type="button" class="mv-ghost" id="mvExport">导出日历 .ics</button></div>' +
      '<p class="mv-note">填好每月日期后，本月视图会自动显示临近与逾期；导出 .ics 可在 iPhone 日历中设置重复提醒。</p>';
    return html;
  }
  function filterHTML() {
    var btns = [['all', '全部'], ['todo', '未完成'], ['late', '逾期'], ['done', '已完成']];
    return '<div class="mv-filter">' + btns.map(function (b) {
      return '<button type="button" data-filter="' + b[0] + '" aria-pressed="' + (filter === b[0]) + '">' + b[1] + '</button>';
    }).join('') + '</div>';
  }
  function render() {
    if (!box) return;
    monthEl.textContent = monthLabel();
    var list = allItems();
    if (view === 'month') {
      box.innerHTML = heroHTML(list) + '<div class="mv-list">' + list.map(cardHTML).join('') + '</div>' +
        '<div class="mv-rule-foot"><button type="button" class="mv-ghost" id="mvAdd">记一件临时事项</button></div>';
    } else if (view === 'check') {
      var shown = list.filter(function (i) { return filter === 'all' ? true : status(i) === filter; });
      box.innerHTML = filterHTML() + (shown.length ? '<div class="mv-list">' + shown.map(cardHTML).join('') + '</div>' : '<div class="mv-empty">当前没有这类事项</div>');
    } else {
      box.innerHTML = rulesHTML();
    }
  }

  function exportIcs() {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Personal Platform//Monthly//CN', 'CALSCALE:GREGORIAN'];
    var d = new Date(), stamp = d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    state.rules.forEach(function (r) {
      var day = r.day === 'end' ? '-1' : String(parseInt(r.day, 10) || '');
      if (!day || (day !== '-1' && (parseInt(day, 10) < 1 || parseInt(day, 10) > 31))) return;
      lines.push('BEGIN:VEVENT', 'UID:' + r.id + '@personal-platform', 'DTSTAMP:' + stamp,
        'DTSTART;VALUE=DATE:' + stamp.slice(0, 4) + '01',
        'RRULE:FREQ=MONTHLY;BYMONTHDAY=' + day,
        'SUMMARY:' + r.title + (r.rhythm ? '（' + r.rhythm + '）' : ''),
        'DESCRIPTION:' + r.steps.join(' → '),
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:' + r.title + ' 明天到期', 'END:VALARM', 'END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    if (lines.length <= 5) {
      App.toast('请先在「规则」中填写至少一项的每月日期');
      return false;
    }
    var blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '月度事务.ics';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    App.toast('已导出月度事务.ics');
    return true;
  }

  function bind() {
    segEl.innerHTML = [
      ['month', '本月', '本月节奏'], ['check', '查漏', '查漏补缺'], ['rules', '规则', '节奏设置']
    ].map(function (v) {
      return '<button type="button" role="tab" data-v="' + v[0] + '" aria-selected="' + (view === v[0]) + '" aria-label="' + v[2] + '" title="' + v[2] + '">' + ICONS[v[0]] + v[1] + '</button>';
    }).join('');

    root.addEventListener('click', function (e) {
      var t = e.target.closest('[data-v]');
      if (t) {
        view = t.getAttribute('data-v');
        segEl.querySelectorAll('[data-v]').forEach(function (b) { b.setAttribute('aria-selected', String(b === t)); });
        render(); return;
      }
      t = e.target.closest('[data-filter]');
      if (t) { filter = t.getAttribute('data-filter'); render(); return; }
      t = e.target.closest('[data-open]');
      if (t) { var id = t.getAttribute('data-open'); openId = openId === id ? '' : id; render(); return; }
      t = e.target.closest('[data-toggle]');
      if (t) {
        var id2 = t.getAttribute('data-toggle'), item = allItems().filter(function (x) { return x.id === id2; })[0];
        if (!item) return;
        var r = rec();
        r[id2] = item.checked.length >= item.steps.length ? [] : item.steps.map(function (_, i) { return i; });
        save(); render(); return;
      }
      t = e.target.closest('[data-step]');
      if (t) {
        var parts = t.getAttribute('data-step').split(':'), sid = parts[0], idx = parseInt(parts[1], 10), rr = rec();
        var arr = rr[sid] || [], pos = arr.indexOf(idx);
        if (pos >= 0) arr.splice(pos, 1); else arr.push(idx);
        rr[sid] = arr; save(); render(); return;
      }
      if (e.target.id === 'mvSaveRules') {
        state.rules.forEach(function (r) {
          var d = root.querySelector('[data-day="' + r.id + '"]'), s = root.querySelector('[data-steps="' + r.id + '"]');
          if (!d || !s) return;
          var val = (d.value || '').trim();
          if (val === 'end' || val === '月末' || (/^\d+$/.test(val) && +val >= 1 && +val <= 31)) r.day = val === '月末' ? 'end' : val;
          else r.day = '';
          var steps = s.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
          if (steps.length) r.steps = steps;
        });
        save(); render(); App.toast('规则已保存'); return;
      }
      if (e.target.id === 'mvExport') { exportIcs(); return; }
      if (e.target.id === 'mvAdd') {
        var title = prompt('临时事项名称（例：季度盘点）');
        if (!title || !title.trim()) return;
        var date = prompt('日期（YYYY-MM-DD）', monthKey() + '-');
        if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
        var steps2 = prompt('要做的事（用顿号分隔）', '准备、核对、提交') || '';
        state.once.push({
          id: 'o' + Date.now(), title: title.trim(), date: date,
          steps: steps2.split(/[、,，]/).map(function (x) { return x.trim(); }).filter(Boolean)
        });
        save(); render(); return;
      }
    });
  }

  App.registerModule('monthly', {
    meta: {
      title: '月度事务',
      subtitle: '报账、考勤与每月例行节奏',
      action: { label: '导出日历', onClick: exportIcs }
    },
    init: function () {
      root = document.getElementById('view-monthly');
      if (!root) return;
      box = document.getElementById('mvBody');
      monthEl = document.getElementById('mvMonth');
      segEl = document.getElementById('mvSeg');
      bind();
      render();
    },
    onShow: render
  });
})();
