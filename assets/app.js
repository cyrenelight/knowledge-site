/* ==========================================================
   学习站点交互（增强版）
   ========================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var saved = localStorage.getItem('theme');
  if (saved) root.setAttribute('data-theme', saved);

  function toggleTheme() {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  }

  /* ---------- 侧边栏（移动端） ---------- */
  function initSidebar() {
    var sb = document.getElementById('sidebar');
    var ov = document.getElementById('overlay');
    var btn = document.getElementById('menuBtn');
    if (!sb || !ov || !btn) return;
    function close() { sb.classList.remove('open'); ov.classList.remove('show'); }
    btn.addEventListener('click', function () {
      sb.classList.toggle('open');
      ov.classList.toggle('show');
    });
    ov.addEventListener('click', close);
    sb.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
  }

  /* ---------- 代码复制 ---------- */
  function initCopy() {
    document.querySelectorAll('pre').forEach(function (pre) {
      var btn = document.createElement('button');
      btn.className = 'copy';
      btn.textContent = '复制';
      btn.addEventListener('click', function () {
        var code = pre.querySelector('code');
        var text = code ? code.innerText : pre.innerText;
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = '已复制 ✓';
          setTimeout(function () { btn.textContent = '复制'; }, 1400);
        });
      });
      pre.appendChild(btn);
    });
  }

  /* ---------- 术语提示 ---------- */
  function initTerms() {
    var pop = document.getElementById('tipPop');
    if (!pop) return;
    var terms = window.TERMS || {};
    document.querySelectorAll('.term').forEach(function (el) {
      var key = el.getAttribute('data-term') || el.textContent.trim();
      var desc = terms[key];
      if (!desc) return;
      el.addEventListener('mouseenter', function () {
        pop.textContent = desc;
        pop.style.display = 'block';
        var r = el.getBoundingClientRect();
        var w = pop.offsetWidth, h = pop.offsetHeight;
        var left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
        var top = r.top - h - 10;
        if (top < 8) top = r.bottom + 10;
        pop.style.left = left + 'px';
        pop.style.top = top + 'px';
      });
      el.addEventListener('mouseleave', function () { pop.style.display = 'none'; });
    });
  }

  /* ---------- 站内搜索 ---------- */
  function initSearch() {
    var input = document.getElementById('searchInput');
    var box = document.getElementById('searchResults');
    if (!input || !box) return;

    var data = window.SEARCH_INDEX || {};
    var pages = Array.isArray(data) ? data : (data.pages || []);
    var entries = (!Array.isArray(data) && data.entries) || [];
    var syn = (!Array.isArray(data) && data.syn) || {};

    // 同义词扩展：说「开不了机」也能搜到「按电源没反应」
    function expand(q) {
      var out = [q];
      Object.keys(syn).forEach(function (k) {
        if (q.indexOf(k) >= 0) {
          syn[k].forEach(function (v) { if (out.indexOf(v) < 0) out.push(v); });
        }
      });
      return out;
    }

    function hit(hay, terms, base) {
      for (var i = 0; i < terms.length; i++) {
        var p = hay.indexOf(terms[i]);
        if (p >= 0) return base + p;
      }
      return -1;
    }

    function search(q0) {
      var q = q0.trim().toLowerCase();
      if (!q) { box.classList.remove('show'); return; }
      var terms = expand(q).map(function (x) { return x.toLowerCase(); });
      var list = [];

      entries.forEach(function (it) {
        var s = hit((it.t || '').toLowerCase(), terms, 0);
        if (s < 0) s = hit(((it.t + ' ' + (it.k || '')) || '').toLowerCase(), terms, 1000);
        if (s >= 0) list.push({ s: s, kind: 'entry', it: it });
      });

      pages.forEach(function (it) {
        var s = hit((it.t || '').toLowerCase(), terms, 2000);
        if (s < 0) s = hit(((it.t + ' ' + (it.s || '') + ' ' + (it.k || '')) || '').toLowerCase(), terms, 3000);
        if (s >= 0) list.push({ s: s, kind: 'page', it: it });
      });

      list.sort(function (a, b) { return a.s - b.s; });
      render(list, q0);
    }

    function render(list, q) {
      if (!list.length) {
        box.innerHTML = '<div class="empty">没找到「' + q + '」<br>' +
          '<span style="font-size:12px;opacity:.75">试试更短的词：u盘 / 蓝屏 / 转格式 / 漏水</span></div>';
        box.classList.add('show');
        return;
      }
      var ent = list.filter(function (x) { return x.kind === 'entry'; }).slice(0, 12);
      var pg = list.filter(function (x) { return x.kind === 'page'; }).slice(0, 6);
      var html = '';
      if (ent.length) {
        html += '<div class="res-head">条目 · 直接跳到那一条（' + ent.length + '）</div>';
        html += ent.map(function (x) {
          var it = x.it;
          return '<a class="item" href="' + it.u + '">' +
                 '<b><span class="badge">' + it.s + ' ' + it.n + '</span>' + it.t + '</b>' +
                 '<span>' + it.pg + '</span></a>';
        }).join('');
      }
      if (pg.length) {
        html += '<div class="res-head">页面（' + pg.length + '）</div>';
        html += pg.map(function (x) {
          var it = x.it;
          return '<a class="item page" href="' + it.u + '"><b>' + it.t + '</b><span>' + it.s + '</span></a>';
        }).join('');
      }
      box.innerHTML = html;
      box.classList.add('show');
    }

    input.addEventListener('input', function () { search(input.value); });
    input.addEventListener('focus', function () { if (input.value.trim()) search(input.value); });
    document.addEventListener('click', function (e) {
      if (!box.contains(e.target) && e.target !== input) box.classList.remove('show');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
      if (e.key === 'Escape') { box.classList.remove('show'); input.blur(); }
    });
  }




  /* ---------- 做题练练：弹出面板 ---------- */
  function initPractice() {
    var panel = document.getElementById('practicePanel');
    var frame = document.getElementById('ppFrame');
    if (!panel || !frame) return;
    var close = document.getElementById('ppClose');

    function open(src) {
      frame.src = src;
      panel.classList.add('show');
      document.body.classList.add('pp-open');
    }
    function hide() {
      panel.classList.remove('show');
      document.body.classList.remove('pp-open');
      frame.src = 'about:blank';
    }

    Array.prototype.forEach.call(document.querySelectorAll('.pc-btn'), function (btn) {
      btn.addEventListener('click', function () { open(btn.getAttribute('data-ex')); });
    });
    close.addEventListener('click', hide);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('show')) hide();
    });
  }

  /* ---------- 问一问：站内调用本地 AI ---------- */
  function initAsk() {
    var btn = document.getElementById('askBtn');
    var panel = document.getElementById('askPanel');
    if (!btn || !panel) return;
    var log = document.getElementById('askLog');
    var input = document.getElementById('askInput');
    var send = document.getElementById('askSend');
    var close = document.getElementById('askClose');
    var busy = false;

    function open() { panel.classList.add('show'); btn.classList.add('hide'); input.focus(); }
    function hide() { panel.classList.remove('show'); btn.classList.remove('hide'); }
    btn.addEventListener('click', open);
    close.addEventListener('click', hide);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hide();
    });

    function bubble(cls, html) {
      var d = document.createElement('div');
      d.className = 'ap-msg ' + cls;
      d.innerHTML = html;
      log.appendChild(d);
      log.scrollTop = log.scrollHeight;
      return d;
    }

    function ask() {
      var q = input.value.trim();
      if (!q || busy) return;
      busy = true;
      input.value = '';
      bubble('me', q.replace(/[<>&]/g, function (c) {
        return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c];
      }));
      var wait = bubble('ai', '<span class="ap-load">检索中…</span>');

      fetch('http://127.0.0.1:8767/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: q })
      }).then(function (r) { return r.json(); })
        .then(function (d) {
          var txt = (d.answer || '（没有回答）').replace(/[<>&]/g, function (c) {
            return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c];
          });
          var html = txt.replace(/\n/g, '<br>');
          if (d.sources && d.sources.length) {
            html += '<div class="ap-src">来源：';
            d.sources.forEach(function (x, i) {
              if (i) html += ' · ';
              html += '<a href="' + x.url + '">' + x.title + '</a>';
            });
            html += '</div>';
          }
          wait.innerHTML = html;
          log.scrollTop = log.scrollHeight;
        })
        .catch(function () {
          wait.innerHTML = '连不上本地服务。<br>' +
            '请双击桌面的「问一问知识库」，等窗口出现后再试。';
        })
        .then(function () { busy = false; });
    }

    send.addEventListener('click', ask);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(); });
  }

  /* ---------- 图标卡：去掉浏览器左下角的链接预览 ---------- */
  function initNoHoverUrl() {
    // 只处理"图标型"链接，文字型（侧栏、正文）保留原生行为
    var sel = '.card, .cat-tile, .quick a, .cat-link, .item';
    var list = document.querySelectorAll(sel);
    Array.prototype.forEach.call(list, function (el) {
      var href = el.getAttribute('href');
      if (!href || href.charAt(0) === '#') return;
      el.setAttribute('data-href', href);
      el.removeAttribute('href');
      el.setAttribute('role', 'link');
      el.setAttribute('tabindex', '0');
      el.style.cursor = 'pointer';
      el.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey) {
          window.open(href, '_blank');
        } else {
          location.href = href;
        }
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          location.href = href;
        }
      });
    });
  }

  /* ---------- 从搜索跳进来时：定位到条目并闪一下 ---------- */
  function initHashJump() {
    function go() {
      var h = location.hash;
      if (!/^#q-\d+$/.test(h)) return;
      var el = document.getElementById(h.slice(1));
      if (!el) return;
      var y = el.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top: y, behavior: 'smooth' });
      el.classList.add('flash');
      setTimeout(function () { el.classList.remove('flash'); }, 1800);
    }
    window.addEventListener('hashchange', go);
    setTimeout(go, 120);
  }

  /* ---------- 动态目录（右侧） ---------- */
  function initTOC() {
    var article = document.querySelector('article');
    var layout = document.querySelector('.layout');
    if (!article || !layout) return;

    var heads = article.querySelectorAll('h2[id]');
    if (heads.length < 3) return;

    var aside = document.createElement('aside');
    aside.className = 'toc';
    aside.id = 'toc';
    var html = '<div class="toc-title">本篇目录</div>';
    heads.forEach(function (h) {
      html += '<a href="#' + h.id + '" data-toc="' + h.id + '">' + h.textContent + '</a>';
    });
    aside.innerHTML = html;
    layout.appendChild(aside);

    var links = aside.querySelectorAll('a');

    function onScroll() {
      var pos = window.scrollY + 120;
      var current = heads[0].id;
      heads.forEach(function (h) {
        if (h.offsetTop <= pos) current = h.id;
      });
      links.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('data-toc') === current);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 阅读进度条 ---------- */
  function initProgress() {
    var bar = document.getElementById('progress');
    if (!bar) return;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      bar.style.width = pct + '%';
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ---------- 回到顶部 ---------- */
  function initToTop() {
    var btn = document.createElement('button');
    btn.className = 'to-top';
    btn.type = 'button';
    btn.innerHTML = '<span class="ar">↑</span><span class="lb">顶部</span>';
    btn.title = '回到顶部';
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(btn);

    function show(v) {
      btn.classList.toggle('on', v);
    }

    function check() {
      show((window.pageYOffset || document.documentElement.scrollTop || 0) > 320);
    }

    // 主方案：哨兵元素离开视口就显示（不依赖 scroll 事件）
    var sentinel = document.getElementById('top');
    if (sentinel && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        show(!entries[0].isIntersecting);
      }, { threshold: 0 }).observe(sentinel);
    }

    // 兜底：滚动事件 + 定时检查
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    setInterval(check, 800);
    check();
  }

  /* ---------- 初始化 ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initSidebar();
    initCopy();
    initTerms();
    initSearch();
    initHashJump();
    initNoHoverUrl();
    initAsk();
    initPractice();
    initTOC();
    initProgress();
    initToTop();
    var t = document.getElementById('themeBtn');
    if (t) t.addEventListener('click', toggleTheme);
  });
})();

/* ---------- 阅读时长（追加模块） ---------- */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var article = document.querySelector('article');
    var h1 = article && article.querySelector('h1');
    if (!article || !h1) return;
    var text = article.innerText || '';
        var minutes = Math.max(1, Math.round(text.length / 500));
    var crumb = document.querySelector('.crumb');
    var group = crumb ? crumb.textContent.split('/').filter(Boolean).slice(-2, -1)[0] : '';
    var meta = document.createElement('div');
    meta.className = 'page-meta';
    meta.innerHTML = '<span>⏱ 约 ' + minutes + ' 分钟读完</span>' +
      (group ? '<span>·</span><span>' + group.trim() + '</span>' : '');
    h1.parentNode.insertBefore(meta, h1.nextSibling);
  });
})();
/* ---------- 侧栏滚动位置记忆 ---------- */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var sb = document.getElementById('sidebar');
    if (!sb) return;

    var active = sb.querySelector('.nav-link.active');

    function centerActive() {
      if (!active) return;
      var top = active.getBoundingClientRect().top - sb.getBoundingClientRect().top
              + sb.scrollTop - sb.clientHeight / 2 + active.offsetHeight / 2;
      sb.scrollTop = Math.max(0, top);
      try { sessionStorage.setItem('navScroll', String(sb.scrollTop)); } catch (e) {}
    }

    if (active) {
      centerActive();
      // 字体/布局加载完后可能位移，再校一次
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(centerActive);
      }
      window.addEventListener('load', centerActive);
    } else {
      var saved = sessionStorage.getItem('navScroll');
      if (saved) sb.scrollTop = parseInt(saved, 10);
    }

    sb.addEventListener('scroll', function () {
      sessionStorage.setItem('navScroll', String(sb.scrollTop));
    }, { passive: true });
  });
})();

/* ---------- 随便看看：随机跳一篇 ---------- */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('randomBtn');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var idxData = window.SEARCH_INDEX || {};
        var list = Array.isArray(idxData) ? idxData : (idxData.pages || []);
      if (!list.length) return;
      var item = list[Math.floor(Math.random() * list.length)];
      location.href = item.u;
    });
  });
})();


/* ---------- 分类导航页：侧栏跟随当前分类 ---------- */
(function () {
  'use strict';

  function initNavSync() {
    var blocks = Array.prototype.slice.call(document.querySelectorAll('.cat-block'));
    if (!blocks.length) return;

    var sb = document.getElementById('sidebar');
    if (!sb) return;

    var groups = Array.prototype.slice.call(sb.querySelectorAll('.nav-group'));
    var current = -1;

    function docTop(el) {
      return el.getBoundingClientRect().top + window.pageYOffset;
    }

    function mark(block) {
      var first = block.querySelector('.cat-link');
      if (!first) return;
      var href = first.getAttribute('href');
      var link = sb.querySelector('.nav-link[href="' + href + '"]');
      if (!link) return;

      var g = link.closest('.nav-group');
      if (!g) return;

      groups.forEach(function (x) { x.classList.remove('synced'); });
      g.classList.add('synced');

      var top = g.getBoundingClientRect().top - sb.getBoundingClientRect().top + sb.scrollTop - sb.clientHeight / 3;
      sb.scrollTop = Math.max(0, top);
      try { sessionStorage.setItem('navScroll', String(sb.scrollTop)); } catch (e) {}
    }

    function onScroll() {
      var pos = window.pageYOffset + 170;
      var idx = 0;
      for (var i = 0; i < blocks.length; i++) {
        if (docTop(blocks[i]) <= pos) idx = i;
      }
      if (idx !== current) {
        current = idx;
        mark(blocks[idx]);
      }
    }

    var last = 0;
    function schedule() {
      var now = Date.now();
      if (now - last < 40) return;
      last = now;
      onScroll();
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      var block = document.getElementById(id);
      if (block) setTimeout(schedule, 80);
    });

    onScroll();
    window.__navSync = onScroll;
  }

  document.addEventListener('DOMContentLoaded', initNavSync);
})();


/* ---------- 侧栏自己的「回到顶部」 ---------- */
(function () {
  'use strict';

  function initSidebarTop() {
    var sb = document.getElementById('sidebar');
    if (!sb) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sb-top';
    btn.innerHTML = '<span class="ar">↑</span><span class="lb">顶部</span>';
    btn.title = '侧栏回到顶部';
    sb.appendChild(btn);

    function check() {
      btn.classList.toggle('on', sb.scrollTop > 120);
    }

    btn.addEventListener('click', function () {
      sb.scrollTo({ top: 0, behavior: 'smooth' });
    });

    sb.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    check();
    window.__sbTop = check;
  }

  document.addEventListener('DOMContentLoaded', initSidebarTop);
})();
