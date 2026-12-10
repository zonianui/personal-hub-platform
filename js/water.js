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

  /* 手绘水杯：10 挡水位，水流落点与云朵泡沫贴合当前水面 */
  var WAVE_A = 'M-60 12 Q-42 3 -24 13 Q-6 22 12 11 Q30 1 48 12 Q66 22 84 11 Q102 2 120 13 Q138 23 156 12 Q174 3 192 12 V250 H-60 Z';
  var WAVE_C = 'M-60 14 Q-44 5 -28 15 Q-12 24 4 13 Q20 3 36 14 Q52 24 68 12 Q84 2 100 15 Q116 25 132 13 Q148 4 164 14 Q180 24 196 13 V250 H-60 Z';
  var CUP = {
    colors: ['#2f9bff', '#87ccff', '#2676e8'],
    outline: 'M50 58 C56 108 60 160 70 196 C74 210 92 216 110 216 C128 216 146 210 150 196 C160 160 164 108 170 58',
    clip: 'M50 58 H170 C164 108 160 160 150 196 C146 210 128 216 110 216 C92 216 74 210 70 196 C60 160 56 108 50 58 Z',
    extras: ['M70 88 C73 116 75 140 78 160'],
    wave: WAVE_A, seed: 3, disp: 2.1
  };
  var WATER_BOTTOM = 214;
  var WATER_TOP = 62;
  var WAVE_OFFSET = 11;
  var FOAM_CENTER = 98;
  var pourTimer = null;
  var celebrate = false;

  function cupLevel(total) { return Math.max(0, Math.min(10, total / S.goal * 10)); }
  function levelY(lv) { return WATER_BOTTOM - (WATER_BOTTOM - WATER_TOP) * (lv / 10); }

  function cupSvg(lv) {
    var c = CUP.colors;
    var surfaceY = Math.min(210, Math.max(72, levelY(lv) + WAVE_OFFSET));
    var dy = surfaceY - FOAM_CENTER;
    var bottom = surfaceY - 4;
    var tops = [4, 6, 4, 7, 5];
    var xs = [104, 108, 112, 116, 120];
    var wobs = [3, -3, 2, -2, 3];
    var colors = [c[0], c[1], c[2], c[0], c[1]];
    var widths = [2, 1.6, 1.9, 1.5, 1.7];
    var streams = xs.map(function (x, i) {
      var t = tops[i], mid = (t + bottom) / 2, wob = wobs[i];
      var pathD = 'M' + x + ' ' + t + ' C' + (x + wob) + ' ' + mid + ' ' + (x - wob) + ' ' + (mid + 14) + ' ' + x + ' ' + bottom;
      return '<path class="stream s' + (i + 1) + '" d="' + pathD + '" fill="none" stroke="' + colors[i] + '" stroke-width="' + widths[i] + '" stroke-linecap="round"/>';
    }).join('');
    var extras = CUP.extras.map(function (line) { return '<path class="extra-line" d="' + line + '"/>'; }).join('');
    var y = levelY(lv).toFixed(1);
    return '<svg class="cup-svg" viewBox="0 0 220 240" aria-hidden="true">' +
      '<defs>' +
        '<clipPath id="cupClip"><path d="' + CUP.clip + '"/></clipPath>' +
        '<linearGradient id="cupGrad" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + c[1] + '"/><stop offset="100%" stop-color="' + c[2] + '"/>' +
        '</linearGradient>' +
        '<filter id="cupHand" x="-12%" y="-12%" width="124%" height="124%">' +
          '<feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="' + CUP.seed + '" result="noise"/>' +
          '<feDisplacementMap in="SourceGraphic" in2="noise" scale="' + CUP.disp + '" xChannelSelector="R" yChannelSelector="G"/>' +
        '</filter>' +
        '<radialGradient id="cupHalo">' +
          '<stop offset="0%" stop-color="#34c759" stop-opacity=".75"/>' +
          '<stop offset="60%" stop-color="#34c759" stop-opacity=".32"/>' +
          '<stop offset="100%" stop-color="#34c759" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<ellipse class="cup-halo" cx="110" cy="150" rx="78" ry="98" fill="url(#cupHalo)"/>' +
      '<ellipse class="cup-ground" cx="110" cy="228" rx="50" ry="6"/>' +
      '<g clip-path="url(#cupClip)">' +
        '<g class="water-layer" transform="translate(0, ' + y + ')">' +
          '<g class="wave-back"><g class="wave-bob">' +
            '<path d="' + CUP.wave + '" fill="' + c[0] + '" opacity=".55"/>' +
          '</g></g>' +
          '<g class="wave-front"><g class="wave-bob">' +
            '<path d="' + WAVE_C + '" fill="url(#cupGrad)"/>' +
            '<ellipse class="ripple" cx="110" cy="12" rx="38" ry="5" stroke="' + c[1] + '"/>' +
            '<ellipse class="ripple r2" cx="110" cy="12" rx="38" ry="5" stroke="' + c[1] + '"/>' +
          '</g></g>' +
          '<circle class="bubble" cx="88" cy="62" r="3.4"/>' +
          '<circle class="bubble b2" cx="136" cy="112" r="2.8"/>' +
          '<circle class="bubble b3" cx="106" cy="168" r="4"/>' +
        '</g>' +
      '</g>' +
      '<g class="ink-lines" filter="url(#cupHand)">' +
        '<path class="cup-body" d="' + CUP.outline + '"/>' +
        '<ellipse class="cup-rim" cx="110" cy="58" rx="60" ry="12"/>' +
        extras +
      '</g>' +
      '<g class="pour-group" filter="url(#cupHand)">' +
        streams +
        '<g class="impact" transform="translate(0, ' + dy.toFixed(1) + ')">' +
          '<g class="foam">' +
            '<path d="M92 104 C86 104 84 98 89 95 C88 88 97 85 101 91 C104 83 116 83 119 91 C126 86 133 92 129 98 C134 103 128 109 121 106 C116 112 104 111 100 106 C96 108 91 107 92 104 Z" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="1.8" stroke-linejoin="round"/>' +
            '<circle cx="101" cy="99" r="2.4" fill="#fff" opacity=".8"/>' +
            '<circle cx="113" cy="96" r="1.8" fill="#fff" opacity=".75"/>' +
            '<circle cx="122" cy="101" r="2" fill="#fff" opacity=".7"/>' +
            '<circle cx="108" cy="104" r="1.5" fill="#fff" opacity=".7"/>' +
          '</g>' +
          '<circle class="pdrop d1" cx="88" cy="98" r="2.8" fill="' + c[0] + '" style="--dx:-15px;--dy:-11px"/>' +
          '<circle class="pdrop d2" cx="90" cy="108" r="2" fill="' + c[1] + '" style="--dx:-13px;--dy:6px"/>' +
          '<circle class="pdrop d3" cx="134" cy="98" r="3" fill="' + c[0] + '" style="--dx:15px;--dy:-11px"/>' +
          '<circle class="pdrop d4" cx="132" cy="110" r="2.1" fill="' + c[2] + '" style="--dx:12px;--dy:6px"/>' +
          '<circle class="pdrop d5" cx="110" cy="86" r="2.3" fill="' + c[1] + '" style="--dx:4px;--dy:-15px"/>' +
          '<circle class="pdrop d6" cx="140" cy="104" r="1.9" fill="' + c[0] + '" style="--dx:18px;--dy:2px"/>' +
        '</g>' +
      '</g>' +
    '</svg>';
  }

  function renderCup(total, pct) {
    var lv = cupLevel(total);
    dom.cupStage.innerHTML = cupSvg(lv);
    dom.cupStage.setAttribute('aria-label', '今日饮水 ' + total + ' 毫升，目标 ' + S.goal + ' 毫升，完成 ' + pct + '%');
    dom.cupStage.classList.toggle('is-celebrating', celebrate && total >= S.goal);
  }

  function playPour() {
    if (!dom.cupStage) return;
    dom.cupStage.classList.remove('is-pouring');
    void dom.cupStage.offsetWidth;
    dom.cupStage.classList.add('is-pouring');
    clearTimeout(pourTimer);
    pourTimer = setTimeout(function () { dom.cupStage.classList.remove('is-pouring'); }, 1250);
  }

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
    var wasDone = todayTotal() >= S.goal;
    if (!S.records[key]) S.records[key] = [];
    S.records[key].push({ ts: Date.now(), ml: amount });
    if (wasDone) celebrate = true;
    saveRecords();
    render();
    playPour();
    App.toast('已记录 ' + amount + ' ml');
  }

  function deleteRecord(index) {
    var list = todayRecords();
    if (!list[index]) return;
    list.splice(index, 1);
    if (!list.length) delete S.records[todayKey()];
    celebrate = false;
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
    renderCup(total, pct);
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
        celebrate = false;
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
    dom.cupStage = document.getElementById('cupStage');
    dom.cupDrinkBtn = document.getElementById('cupDrinkBtn');
    dom.customMl = document.getElementById('customMl');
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
    function syncCupDrinkLabel() {
      var value = Math.round(Number(dom.customMl.value));
      if (!isFinite(value) || value < 1) value = 300;
      dom.cupDrinkBtn.textContent = '喝水 +' + value + ' ml';
    }
    dom.customMl.addEventListener('input', syncCupDrinkLabel);
    syncCupDrinkLabel();
    dom.cupDrinkBtn.addEventListener('click', function () { addRecord(dom.customMl.value); });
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
      celebrate = false;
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
