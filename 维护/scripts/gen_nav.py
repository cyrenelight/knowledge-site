#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""生成分类导航页 nav.html"""
import sys
from pathlib import Path

WS = Path(r"C:\Users\cs549\Documents\deepseek-harness\default-workspace")
sys.path.insert(0, str(WS))
import build_site as bs  # noqa

BASE = Path(r"D:\学习电脑\网站")
PMAP = {p[0]: p for p in bs.PAGES}

# ---------- 排序表统一来自 build_site.CATALOG ----------
CATALOG = bs.CATALOG
COURSE_BIG = {"py", "vuec", "routec", "linuxc", "dbc", "gitc"}


def _bigs(domain_key):
    """从 CATALOG 展开成 (big_id, 名称, 图标, 说明, [页面 id])"""
    out = []
    for dkey, dtitle, bigs in CATALOG:
        if dkey != domain_key:
            continue
        for bigid, name, icon, desc, gids in bigs:
            ids = [p[0] for p in bs.PAGES if p[1] in gids]
            if ids:
                out.append((bigid, name, icon, desc, ids))
    return out


COMP = _bigs("computer")
REFS = _bigs("ref")
LIFE = _bigs("life")
BIG = COMP + REFS + LIFE
total = sum(len(i[4]) for i in BIG)


def _tiles(items):
    out = []
    for cid, name, icon, desc, ids in items:
        kind = ("课程", "is-course") if cid in COURSE_BIG else ("知识", "is-kb")
        out.append(
            f'<a class="cat-tile {kind[1]}" href="#{cid}"><span class="ci">{icon}</span>'
            f'<span class="cn">{name}<span class="kind">{kind[0]}</span></span>'
            f'<span class="cc">{len(ids)} 篇</span></a>'
        )
    return "".join(out)


tiles = ('<p class="domain-label">💻 计算机</p><div class="cat-tiles">' + _tiles(COMP) + '</div>'
         + '<p class="domain-label">📖 参考</p><div class="cat-tiles">' + _tiles(REFS) + '</div>'
         + '<p class="domain-label">🌱 生活与成长</p><div class="cat-tiles">' + _tiles(LIFE) + '</div>')


def _blocks(items):
    return "".join(
        f'<section class="cat-block" id="{cid}">'
        f'<div class="cat-head"><span class="ci">{icon}</span>'
        f'<div><h2>{name}<span class="kind">{"课程" if cid in COURSE_BIG else "知识"}</span></h2>'
        f'<p>{desc}</p></div>'
        f'<span class="cc">{len(ids)} 篇</span></div>'
        f'<div class="cat-links">'
        + "".join(
            f'<a class="cat-link" href="pages/{pid}.html">'
            f'<b>{PMAP[pid][2]}</b><span>{PMAP[pid][3]}</span></a>'
            for pid in ids)
        + '</div></section>'
        for cid, name, icon, desc, ids in items
    )


blocks = ('<h2 class="domain-head" id="domain-computer">💻 计算机</h2>' + _blocks(COMP)
          + '<h2 class="domain-head" id="domain-ref">📖 参考</h2>' + _blocks(REFS)
          + '<h2 class="domain-head" id="domain-life">🌱 生活与成长</h2>' + _blocks(LIFE))

html = f"""<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>分类导航 · 拾页知识库</title>
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/theme.css">
</head>
<body>
<div class="overlay" id="overlay"></div>
<div class="layout">
  <aside class="sidebar" id="sidebar">
    <a class="brand" href="index.html">
      <span class="logo">学</span>
      <span class="brand-txt"><span class="t">拾页知识库</span><span class="s">计算机 · 生活 · 随手查</span></span>
    </a>
    <a class="nav-link nav-cat" href="nav.html">🗂 分类导航</a>
    {bs.build_nav("", "")}
  </aside>

  <main class="main">
    <div class="wrap">
      <div class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn" title="菜单">☰</button>
        <div class="crumb"><a href="index.html">首页</a><span class="sep">/</span><b>分类导航</b></div>
        <div class="search-box">
          <span class="mag">⌕</span>
          <input id="searchInput" type="text" placeholder="搜索知识点…" autocomplete="off">
          <kbd>/</kbd>
          <div class="results" id="searchResults"></div>
        </div>
        <button class="icon-btn" id="themeBtn" title="切换主题">◐</button>
      </div>

      <h1 style="font-size:30px;margin:10px 0 6px">分类导航</h1>
      <p style="color:var(--muted);margin:0 0 24px">
        共 <b style="color:var(--accent)">{total}</b> 篇，按大类分组。点大类跳到对应区块，点条目直接打开。
      </p>

      {tiles}

      {blocks}

      <footer class="foot">最后更新 · 分类导航 ｜ 双击 index.html 即可离线打开</footer>
    </div>
  </main>
</div>

<div class="tip-pop" id="tipPop"></div>
<script src="assets/terms.js"></script>
<script src="assets/search-index.js"></script>
<script src="assets/app.js"></script>
<script src="assets/demos.js"></script>
</body>
</html>
"""

(BASE / "nav.html").write_text(html, encoding="utf-8")
print("nav.html 已生成，共", total, "篇")
print("分类数:", len(BIG))

# ---------- CSS ----------
css = BASE / "assets" / "theme.css"
c = css.read_text(encoding="utf-8")
if ".cat-tile" not in c:
    c += """
/* 分类导航 */
.cat-tiles {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px; margin-bottom: 34px;
}
.cat-tile {
  display: flex; flex-direction: column; gap: 4px;
  padding: 16px; border-radius: 16px;
  background: linear-gradient(180deg, #fff, #fff8f1);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
  color: var(--text); transition: .18s;
}
html[data-theme="dark"] .cat-tile { background: linear-gradient(180deg, #2a231b, #241e17); }
.cat-tile:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: var(--accent); text-decoration: none; }
.cat-tile .ci { font-size: 20px; }
.cat-tile .cn { font-weight: 700; font-size: 14.5px; }
.cat-tile .cc { font-size: 11.5px; color: var(--muted); }

.cat-block { margin-bottom: 40px; scroll-margin-top: 20px; }
.cat-head {
  display: flex; align-items: center; gap: 14px;
  padding-bottom: 12px; margin-bottom: 14px;
  border-bottom: 1px dashed var(--line);
}
.cat-head .ci { font-size: 24px; }
.cat-head h2 { margin: 0; font-size: 20px; border: 0; padding: 0; }
.cat-head h2::before { display: none; }
.cat-head p { margin: 2px 0 0; font-size: 13px; color: var(--muted); }
.cat-head .cc {
  margin-left: auto; font-size: 12px; color: var(--accent);
  background: var(--accent-soft); border-radius: 999px; padding: 3px 10px; font-weight: 600;
}

.cat-links { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 10px; }
.cat-link {
  display: block; padding: 12px 15px;
  border-radius: 13px; border: 1px solid var(--line);
  background: var(--panel); color: var(--text);
  transition: .16s;
}
html[data-theme="dark"] .cat-link { background: #2a231b; }
.cat-link:hover { border-color: var(--accent); background: var(--accent-soft); text-decoration: none; transform: translateX(2px); }
.cat-link b { display: block; font-size: 14.5px; }
.cat-link span { display: block; font-size: 12.5px; color: var(--muted); margin-top: 2px; }
"""
    css.write_text(c, encoding="utf-8")
    print("导航样式已写入")
