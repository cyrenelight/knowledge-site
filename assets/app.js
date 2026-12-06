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
    var index = window.SEARCH_INDEX || [];

    function render(list, q) {
      if (!list.length) {
        box.innerHTML = '<div class="empty">没有找到「' + q + '」，换个词试试（比如 vlan、ref、快照）</div>';
        box.classList.add('show');
        return;
      }
      box.innerHTML = list.slice(0, 8).map(function (it) {
        return '<a class="item" href="' + it.u + '"><b>' + it.t + '</b><span>' + it.s + '</span></a>';
      }).join('');
      box.classList.add('show');
    }

    function search(q) {
      q = q.trim().toLowerCase();
      if (!q) { box.classList.remove('show'); return; }
      var hits = [];
      index.forEach(function (it) {
        var hay = (it.t + ' ' + it.s + ' ' + (it.k || '')).toLowerCase();
        var pos = hay.indexOf(q);
        if (pos >= 0) hits.push({ it: it, score: pos });
      });
      hits.sort(function (a, b) { return a.score - b.score; });
      render(hits.map(function (h) { return h.it; }), q);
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
      var list = window.SEARCH_INDEX || [];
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
