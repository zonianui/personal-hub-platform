/* 喝水打卡：每日记录、达标状态、连续天数、提醒与本地备份 */
(function () {
  'use strict';

  var App = window.App;
  var pad = App.utils.pad;

  var S = {
    records: App.storage.get('water_records', {}),
    goal: App.storage.get('water_goal', 2000),
    reminder: App.storage.get('water_reminder', { enabled: false, interval: 60, start: '09:00', end: '21:00' }),
    lastReminded: App.storage.get('water_last_reminded', 0)
  };

  var dom = {};
  var timer = null;

  function todayKey() { return App.utils.localDateKey(); }
  function todayRecords() { return S.records[todayKey()] || []; }
  function sum(list) { return list.reduce(function (a, r) { return a + (Number(r.ml) || 0); }, 0); }
  function todayTotal() { return sum(todayRecords()); }

  function saveRecords() { App.storage.set('water_records', S.records); }
  function saveGoal() { App.storage.set('water_goal', S.goal); }
  function saveReminder() { App.storage.set('water_reminder', S.reminder); }
  function saveLast() { App.storage.set('water_last_reminded', S.lastReminded); }

  function hhmm(ts) {
    var d = new Date(ts);
    return pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function addRecord(ml) {
    var amount = Math.round(Number(ml));
    if (!isFinite(amount) || amount < 1 || amount > 3000) {
      App.toast('请输入 1–3000 ml 之间的数值');
      return;
    }
    var key = todayKey();
    if (!S.records[key]) S.records[key] = [];
    S.records[key].push({ ts: Date.now(), ml: amount });
    saveRecords();
    render();
    App.toast('已记录 ' + amount + ' ml');
  }

  function deleteRecord(index) {
    var list = todayRecords();
    if (!list[index]) return;
    list.splice(index, 1);
    if (!list.length) delete S.records[todayKey()];
    saveRecords();
    render();
  }

  function computeStreak() {
    var count = 0;
    for (var i = 0; i < 365; i++) {
      var key = App.utils.dateKeyOffset(-i);
      var total = sum(S.records[key] || []);
      if (total >= S.goal) {
        count++;
      } else if (i === 0) {
        continue;
      } else {
        break;
      }
    }
    return count;
  }

  function renderProgress() {
    var total = todayTotal();
    var pct = Math.min(100, Math.round(total / S.goal * 100));
    dom.ring.style.setProperty('--pct', pct);
    dom.ring.classList.toggle('is-done', total >= S.goal);
    dom.ring.setAttribute('aria-label', '今日饮水 ' + total + ' 毫升，目标 ' + S.goal + ' 毫升，完成 ' + pct + '%');
    dom.amount.textContent = total;
    dom.goalText.textContent = '/ ' + S.goal + ' ml';
    dom.percent.textContent = pct + '%';
    dom.remaining.textContent = total >= S.goal ? '已达成' : (S.goal - total) + ' ml';
    dom.streak.textContent = computeStreak() + ' 天';
    dom.count.textContent = todayRecords().length + ' 次';
    dom.dateLabel.textContent = App.utils.formatDateCN();

    var badge = dom.badge;
    badge.className = 'status-badge';
    if (total >= S.goal) {
      badge.textContent = '✓ 已达标';
      badge.classList.add('ok');
    } else if (total > 0) {
      badge.textContent = '进行中 · ' + pct + '%';
      badge.classList.add('warn');
    } else {
      badge.textContent = '未开始';
    }
  }

  function renderRecords() {
    var list = todayRecords();
    dom.recordList.textContent = '';
    if (!list.length) {
      dom.recordList.appendChild(App.utils.el('li', 'empty-mini', '今天还没有记录，先喝一杯吧。'));
      return;
    }
    list.slice().reverse().forEach(function (rec, revIndex) {
      var index = list.length - 1 - revIndex;
      var li = App.utils.el('li', 'record-item');
      var left = App.utils.el('div', '');
      left.appendChild(App.utils.el('span', 'rec-time', hhmm(rec.ts) + '  '));
      left.appendChild(App.utils.el('span', '', '喝水'));
      var right = App.utils.el('div', '');
      right.appendChild(App.utils.el('span', 'rec-ml', '+' + rec.ml + ' ml'));
      var del = App.utils.el('button', 'record-del', '×');
      del.type = 'button';
      del.setAttribute('aria-label', '删除这条记录');
      del.addEventListener('click', function () { deleteRecord(index); });
      right.appendChild(del);
      li.appendChild(left);
      li.appendChild(right);
      dom.recordList.appendChild(li);
    });
  }

  function renderHistory() {
    dom.historyBars.textContent = '';
    for (var i = 13; i >= 0; i--) {
      var key = App.utils.dateKeyOffset(-i);
      var total = sum(S.records[key] || []);
      var pct = Math.min(100, Math.round(total / S.goal * 100));
      var col = App.utils.el('div', 'bar-col');
      var bar = App.utils.el('div', 'bar' + (total >= S.goal ? ' done' : '') + (i === 0 ? ' today' : ''));
      bar.style.height = Math.max(4, pct) + '%';
      var d = new Date(key + 'T12:00:00');
      bar.title = key + ' · ' + total + ' / ' + S.goal + ' ml';
      col.appendChild(bar);
      col.appendChild(App.utils.el('span', 'bar-label', i === 0 ? '今' : String(d.getDate())));
      dom.historyBars.appendChild(col);
    }
  }

  function inReminderWindow() {
    var now = new Date();
    var current = pad(now.getHours()) + ':' + pad(now.getMinutes());
    var start = S.reminder.start;
    var end = S.reminder.end;
    if (start <= end) return current >= start && current <= end;
    return current >= start || current <= end;
  }

  function updateNextText() {
    var el = dom.reminderNext;
    if (!S.reminder.enabled) {
      el.textContent = '下次提醒：未开启';
      return;
    }
    if (!inReminderWindow()) {
      el.textContent = '下次提醒：当前不在提醒时段（' + S.reminder.start + '–' + S.reminder.end + '）';
      return;
    }
    var due = S.lastReminded + S.reminder.interval * 60000;
    var left = due - Date.now();
    if (left <= 0) {
      el.textContent = '下次提醒：即将触发';
    } else {
      var when = new Date(due);
      el.textContent = '下次提醒：' + pad(when.getHours()) + ':' + pad(when.getMinutes()) +
        '（约 ' + Math.ceil(left / 60000) + ' 分钟后）';
    }
  }

  function fireReminder(test) {
    if (!test) {
      S.lastReminded = Date.now();
      saveLast();
    }
    var body = '喝一杯水，补充 ' + (S.goal - todayTotal() > 0 ? (S.goal - todayTotal()) + ' ml 即可达标。' : '已完成今日目标，保持好习惯。');
    if ('Notification' in window && Notification.permission === 'granted') {
      try { new Notification('喝水时间到', { body: body }); } catch (e) { /* 系统通知不可用时用页内提示 */ }
    }
    App.toast('喝水时间到 · ' + body);
    if (test) {
      S.lastReminded = Date.now();
      saveLast();
    }
    updateNextText();
  }

  function checkReminder() {
    if (!S.reminder.enabled || !inReminderWindow()) return;
    if (todayTotal() >= S.goal) return;
    if (Date.now() - S.lastReminded >= S.reminder.interval * 60000) fireReminder(false);
    else updateNextText();
  }

  function renderReminderForm() {
    dom.remindEnabled.checked = !!S.reminder.enabled;
    dom.remindInterval.value = String(S.reminder.interval);
    dom.remindStart.value = S.reminder.start;
    dom.remindEnd.value = S.reminder.end;
    dom.goalInput.value = S.goal;
    updateNextText();
  }

  function render() {
    renderProgress();
    renderRecords();
    renderHistory();
    renderReminderForm();
  }

  function exportData() {
    var payload = {
      app: '个人常用平台-喝水打卡',
      version: 1,
      exportedAt: new Date().toISOString(),
      goal: S.goal,
      records: S.records,
      reminder: S.reminder
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = '喝水打卡-' + todayKey() + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    App.toast('数据已导出');
  }

  function importData(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (!data || typeof data.records !== 'object' || Array.isArray(data.records)) throw new Error('格式不符');
        if (!window.confirm('导入将替换当前饮水记录和目标，确定继续？')) return;
        S.records = data.records || {};
        S.goal = Math.min(10000, Math.max(200, Number(data.goal) || 2000));
        if (data.reminder && typeof data.reminder === 'object') {
          S.reminder = {
            enabled: !!data.reminder.enabled,
            interval: [30, 60, 90, 120].indexOf(Number(data.reminder.interval)) >= 0 ? Number(data.reminder.interval) : 60,
            start: /^\d{2}:\d{2}$/.test(data.reminder.start) ? data.reminder.start : '09:00',
            end: /^\d{2}:\d{2}$/.test(data.reminder.end) ? data.reminder.end : '21:00'
          };
        }
        saveRecords(); saveGoal(); saveReminder();
        render();
        App.toast('数据已导入');
      } catch (e) {
        App.toast('导入失败：文件不是有效的备份数据');
      }
    };
    reader.readAsText(file);
  }

  function init() {
    dom.ring = document.getElementById('progressRing');
    dom.amount = document.getElementById('waterAmount');
    dom.goalText = document.getElementById('waterGoalText');
    dom.percent = document.getElementById('waterPercent');
    dom.remaining = document.getElementById('waterRemaining');
    dom.streak = document.getElementById('waterStreak');
    dom.count = document.getElementById('waterCount');
    dom.badge = document.getElementById('waterBadge');
    dom.dateLabel = document.getElementById('waterDateLabel');
    dom.recordList = document.getElementById('recordList');
    dom.historyBars = document.getElementById('historyBars');
    dom.remindEnabled = document.getElementById('remindEnabled');
    dom.remindInterval = document.getElementById('remindInterval');
    dom.remindStart = document.getElementById('remindStart');
    dom.remindEnd = document.getElementById('remindEnd');
    dom.reminderNext = document.getElementById('reminderNext');
    dom.goalInput = document.getElementById('goalInput');

    document.querySelectorAll('#quickAddRow .chip').forEach(function (btn) {
      btn.addEventListener('click', function () { addRecord(btn.getAttribute('data-ml')); });
    });
    document.getElementById('addCustomBtn').addEventListener('click', function () {
      addRecord(document.getElementById('customMl').value);
    });
    document.getElementById('undoBtn').addEventListener('click', function () {
      var list = todayRecords();
      if (!list.length) { App.toast('今天还没有记录'); return; }
      deleteRecord(list.length - 1);
    });

    dom.remindEnabled.addEventListener('change', function () {
      S.reminder.enabled = dom.remindEnabled.checked;
      if (S.reminder.enabled) {
        S.lastReminded = Date.now();
        saveLast();
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().catch(function () { /* 用户拒绝时使用页内提示 */ });
        }
      }
      saveReminder();
      renderReminderForm();
      App.toast(S.reminder.enabled ? '提醒已开启（页面保持打开时有效）' : '提醒已关闭');
    });

    function saveReminderForm() {
      S.reminder.interval = Number(dom.remindInterval.value) || 60;
      S.reminder.start = dom.remindStart.value || '09:00';
      S.reminder.end = dom.remindEnd.value || '21:00';
      saveReminder();
      updateNextText();
      App.toast('提醒设置已保存');
    }
    document.getElementById('saveRemindBtn').addEventListener('click', saveReminderForm);
    [dom.remindInterval, dom.remindStart, dom.remindEnd].forEach(function (input) {
      input.addEventListener('change', function () {
        S.reminder.interval = Number(dom.remindInterval.value) || 60;
        S.reminder.start = dom.remindStart.value || '09:00';
        S.reminder.end = dom.remindEnd.value || '21:00';
        saveReminder();
        updateNextText();
      });
    });
    document.getElementById('testRemindBtn').addEventListener('click', function () { fireReminder(true); });

    document.getElementById('saveGoalBtn').addEventListener('click', function () {
      var value = Math.round(Number(dom.goalInput.value));
      if (!isFinite(value) || value < 200 || value > 10000) {
        App.toast('目标需在 200–10000 ml 之间');
        dom.goalInput.value = S.goal;
        return;
      }
      S.goal = value;
      saveGoal();
      render();
      App.toast('每日目标已更新');
    });

    document.getElementById('exportBtn').addEventListener('click', exportData);
    var importFile = document.getElementById('importFile');
    document.getElementById('importBtn').addEventListener('click', function () { importFile.click(); });
    importFile.addEventListener('change', function () {
      importData(importFile.files[0]);
      importFile.value = '';
    });
    document.getElementById('clearTodayBtn').addEventListener('click', function () {
      if (!todayRecords().length) { App.toast('今天还没有记录'); return; }
      if (!window.confirm('确定清空今天的全部饮水记录？')) return;
      delete S.records[todayKey()];
      saveRecords();
      render();
      App.toast('今日记录已清空');
    });

    render();
    timer = setInterval(checkReminder, 30000);
  }

  App.registerModule('water', {
    meta: { title: '喝水打卡', subtitle: '记录每日饮水、查看达标状态并设置提醒' },
    init: init,
    onShow: function () { render(); checkReminder(); }
  });
})();
