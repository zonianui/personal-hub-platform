/* AI 资讯：读取 AI HOT 公开 v1 API，提取标题、时间、关键词与一句话信息 */
(function () {
  'use strict';

  var App = window.App;
  var PRIMARY = 'https://aihot.virxact.com/api/v1/items';
  var FALLBACK = 'https://aihot.news/api/v1/items';
  var REFRESH_MS = 10 * 60 * 1000;

  var CATEGORY = {
    'ai-models': 'AI模型',
    'ai-products': '产品发布',
    'paper': '研究论文',
    'industry': '行业动态',
    'tip': '实用技巧',
    'opinion': '观点评论',
    'tools': '工具',
    'policy': '政策合规'
  };

  var KNOWN_TERMS = [
    '多模态', '大模型', '开源', '智能体', '强化学习', '微调', '蒸馏', '扩散模型',
    '文生图', '文生视频', '代码生成', '端侧', '上下文', '算力', '芯片', '机器人',
    '数据集', '评测', '基准', 'MoE', 'RAG', 'Agent', 'GPT', 'Claude', 'Gemini',
    'Llama', 'Sora', 'Transformer', 'Diffusion'
  ];

  var STOPWORDS = {
    the: 1, this: 1, that: 1, new: 1, and: 1, for: 1, with: 1, from: 1,
    its: 1, into: 1, after: 1, before: 1, says: 1, ai: 1
  };

  var state = { window: '24h', items: [], updatedAt: 0, loading: false };
  var listEl, statusEl;

  function setStatus(text, cls) {
    statusEl.textContent = text;
    statusEl.className = 'news-status' + (cls ? ' ' + cls : '');
  }

  function urlFor(base) {
    var limit = state.window === '24h' ? 12 : 16;
    return base + '?mode=selected&window=' + encodeURIComponent(state.window) + '&limit=' + limit;
  }

  function fetchJson(url) {
    return new Promise(function (resolve, reject) {
      var controller = new AbortController();
      var timer = setTimeout(function () { controller.abort(); }, 12000);
      fetch(url, {
        headers: { 'Accept': 'application/json' },
        cache: 'no-store',
        signal: controller.signal
      }).then(function (resp) {
        clearTimeout(timer);
        if (!resp.ok) throw new Error('服务返回 ' + resp.status);
        return resp.json();
      }).then(resolve).catch(function (err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  function timeInfo(item) {
    if (item.publishedAt) {
      return { label: '发布', text: App.utils.formatBeijingTime(item.publishedAt) };
    }
    if (item.discoveredAt) {
      return { label: 'AI HOT 收录', text: App.utils.formatBeijingTime(item.discoveredAt) };
    }
    return { label: '', text: '时间未知' };
  }

  function extractKeywords(item) {
    var text = [item.title, item.originalTitle, item.summary].filter(Boolean).join(' ');
    var lower = text.toLowerCase();
    var result = [];
    var seen = {};

    function push(word) {
      var w = String(word).trim();
      if (!w || w.length > 26) return;
      var key = w.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      result.push(w);
    }

    if (CATEGORY[item.category]) push(CATEGORY[item.category]);

    KNOWN_TERMS.forEach(function (term) {
      if (lower.indexOf(term.toLowerCase()) !== -1) push(term);
    });

    (text.match(/\b[A-Z][A-Za-z0-9+#.-]{1,19}\b/g) || []).forEach(function (token) {
      if (!STOPWORDS[token.toLowerCase()] && token.length >= 2) push(token);
    });

    (text.match(/\d+(?:\.\d+)?\s*(?:T|B|M|K|tokens?|亿|万)/gi) || []).forEach(push);

    if (result.length < 2 && item.source && item.source.name) push(item.source.name);
    return result.slice(0, 5);
  }

  function oneLine(item) {
    var text = (item.summary || '').trim() || (item.reason || '').trim();
    if (!text) return '该条目暂无摘要，请点击标题查看原文。';
    if (text.length > 120) {
      var cut = text.slice(0, 120);
      var stop = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'), cut.lastIndexOf('？'));
      text = stop > 40 ? cut.slice(0, stop + 1) : cut + '…';
    }
    return text;
  }

  function dot() { return App.utils.el('span', 'dot', ''); }

  function render() {
    listEl.textContent = '';
    state.items.forEach(function (item) {
      var card = App.utils.el('article', 'news-card');

      var title = App.utils.el('a', 'news-title', item.title || '（无标题）');
      if (App.utils.isSafeUrl(item.links && item.links.aihot)) {
        title.href = item.links.aihot;
        title.target = '_blank';
        title.rel = 'noopener noreferrer';
      }
      card.appendChild(title);

      var meta = App.utils.el('div', 'news-meta');
      meta.appendChild(App.utils.el('span', '', (item.source && item.source.name) || '未知来源'));
      meta.appendChild(dot());
      var ti = timeInfo(item);
      meta.appendChild(App.utils.el('span', '', ti.label ? ti.label + ' ' + ti.text : ti.text));
      if (item.category) {
        meta.appendChild(dot());
        meta.appendChild(App.utils.el('span', '', CATEGORY[item.category] || item.category));
      }
      card.appendChild(meta);

      var keywords = App.utils.el('div', 'keywords');
      extractKeywords(item).forEach(function (word) {
        keywords.appendChild(App.utils.el('span', 'kw', '# ' + word));
      });
      card.appendChild(keywords);

      card.appendChild(App.utils.el('div', 'section-label', '一句话关键信息'));
      card.appendChild(App.utils.el('p', 'news-summary', oneLine(item)));

      if (App.utils.isSafeUrl(item.links && item.links.original)) {
        var foot = App.utils.el('div', 'news-foot');
        var original = App.utils.el('a', '', '查看原文 →');
        original.href = item.links.original;
        original.target = '_blank';
        original.rel = 'noopener noreferrer';
        foot.appendChild(original);
        card.appendChild(foot);
      }

      listEl.appendChild(card);
    });
  }

  function showSkeleton() {
    listEl.textContent = '';
    for (var i = 0; i < 3; i++) {
      var box = App.utils.el('div', 'skeleton');
      box.appendChild(App.utils.el('div', 'skeleton-line'));
      box.appendChild(App.utils.el('div', 'skeleton-line w70'));
      box.appendChild(App.utils.el('div', 'skeleton-line w45'));
      listEl.appendChild(box);
    }
  }

  function showError(message) {
    listEl.textContent = '';
    var box = App.utils.el('div', 'error-box');
    box.appendChild(App.utils.el('p', '', message));
    var retry = App.utils.el('button', 'btn btn-primary', '重试');
    retry.type = 'button';
    retry.addEventListener('click', function () { load(true); });
    box.appendChild(retry);
    listEl.appendChild(box);
  }

  function load(force) {
    if (state.loading) return;
    if (!force && state.updatedAt && Date.now() - state.updatedAt < REFRESH_MS) return;

    state.loading = true;
    showSkeleton();
    setStatus('正在获取最新资讯…');

    fetchJson(urlFor(PRIMARY))
      .catch(function () { return fetchJson(urlFor(FALLBACK)); })
      .then(function (data) {
        if (!data || !Array.isArray(data.items)) throw new Error('数据格式异常');
        state.items = data.items;
        state.updatedAt = Date.now();
        App.storage.set('news_cache_' + state.window, { items: state.items, updatedAt: state.updatedAt });
        state.loading = false;
        render();
        setStatus('更新于 ' + new Date(state.updatedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) +
          ' · 共 ' + state.items.length + ' 条 · 按 AI HOT 时间轴倒序');
      })
      .catch(function (err) {
        state.loading = false;
        var cached = App.storage.get('news_cache_' + state.window, null);
        if (cached && Array.isArray(cached.items)) {
          state.items = cached.items;
          state.updatedAt = cached.updatedAt;
          render();
          setStatus('网络暂不可用，当前显示缓存（' + new Date(cached.updatedAt).toLocaleString('zh-CN') + '）', 'is-warn');
        } else {
          state.items = [];
          render();
          setStatus('获取失败：' + (err && err.message ? err.message : '未知错误'), 'is-error');
          showError('暂时无法连接资讯服务，请检查网络后重试。');
        }
      });
  }

  function init() {
    listEl = document.getElementById('newsList');
    statusEl = document.getElementById('newsStatus');

    document.querySelectorAll('#view-news .seg-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#view-news .seg-btn').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        state.window = btn.getAttribute('data-window');
        load(true);
      });
    });
  }

  App.registerModule('news', {
    meta: {
      title: 'AI资讯',
      subtitle: '来自 AI HOT 的实时精选',
      action: { label: '刷新资讯', onClick: function () { load(true); } }
    },
    init: init,
    onShow: function () { load(false); }
  });
})();
