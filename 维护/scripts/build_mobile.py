#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把整个站点打包成一个手机单文件 HTML"""
import re
import sys
from pathlib import Path

WS = Path(r"C:\Users\cs549\Documents\deepseek-harness\default-workspace")
SITE = Path(r"D:\学习电脑\网站")
sys.path.insert(0, str(WS))
import build_site as bs

# ---------- 1. 收集数据 ----------
img_cache = {}


def img_data_uri(path: Path) -> str:
    key = str(path)
    if key not in img_cache:
        import base64
        raw = path.read_bytes()
        img_cache[key] = "data:image/svg+xml;base64," + base64.b64encode(raw).decode()
    return img_cache[key]


gname_map = dict(bs.GROUPS)

# 分组顺序：按 CATALOG
order_groups = []
domain_of = {}
for dkey, dtitle, bigs in bs.CATALOG:
    for _bigid, _bigname, _icon, _desc, gids in bigs:
        for g in gids:
            if g in gname_map and g not in order_groups:
                order_groups.append(g)
                domain_of[g] = (dkey, dtitle)

pages = []
for pid, gid, title, summary in bs.PAGES:
    html_file = SITE / "pages" / f"{pid}.html"
    if not html_file.exists():
        continue
    raw = html_file.read_text(encoding="utf-8")
    m = re.search(r"<article>(.*?)</article>", raw, re.S)
    body = m.group(1) if m else ""

    # 图片 → data URI
    def repl_img(mm):
        alt, src = mm.group(1), mm.group(2)
        p = (SITE / "pages" / src).resolve()
        if p.exists() and p.suffix == ".svg":
            return f'<figure class="fig"><img alt="{alt}" src="{img_data_uri(p)}"></figure>'
        return ""

    body = re.sub(r'<figure class="fig"><img src="([^"]+)" alt="([^"]*)"[^>]*>(?:<figcaption>(.*?)</figcaption>)?</figure>',
                  lambda mm: (f'<figure class="fig"><img src="{img_data_uri((SITE / "pages" / mm.group(1)).resolve())}" alt="{mm.group(2)}">'
                              + (f'<figcaption>{mm.group(3)}</figcaption>' if mm.group(3) else "")
                              + '</figure>') if (SITE / "pages" / mm.group(1)).resolve().exists() else "",
                  body)

    # 站内链接 → hash 路由
    body = re.sub(r'href="([\w\-]+)\.html"', r'href="#p/\1"', body)

    plain = re.sub(r"<[^>]+>", " ", body)
    plain = re.sub(r"\s+", " ", plain).strip()[:1200]

    pages.append({
        "id": pid,
        "g": gid,
        "t": title,
        "s": summary,
        "b": body,
        "k": plain,
    })

# 分组 → 页面
groups = []
for g in order_groups:
    items = [p for p in pages if p["g"] == g]
    if items:
        groups.append({"id": g, "n": gname_map[g], "d": domain_of[g][1], "items": [p["id"] for p in items]})

data_js = {
    "groups": groups,
    "pages": {p["id"]: p for p in pages},
}

print("页面数:", len(pages), "分组:", len(groups))

import json
payload = json.dumps(data_js, ensure_ascii=False, separators=(",", ":"))

HTML = """<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#37ab77">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="知识站">
<title>拾页知识库 · 手机版</title>
<style>
:root{
  --bg:#f5fbf7;--panel:#fff;--line:#e6f4ec;--text:#3f362c;--muted:#8d8172;
  --accent:#37ab77;--accent2:#1f8a5e;--accent-soft:#eafaf3;
  --tip-bg:#f1faf6;--tip-line:#d8ece2;--warn-bg:#fdf7e8;--warn-line:#e9f7ef;
  --danger-bg:#fdeeee;--danger-line:#f2d0cd;--next-bg:#f0f7f1;--next-line:#d5e8d8;
  --code-bg:#3a3126;--code-fg:#edf8f2;
  --shadow:0 8px 24px rgba(120,90,50,.10);
}
html[data-theme="dark"]{
  --bg:#1c1814;--panel:#26211a;--line:#3a3128;--text:#e6f4ec;--muted:#a3958a;
  --accent:#5fd0a0;--accent2:#41b586;--accent-soft:#332619;
  --tip-bg:#22283a;--tip-line:#333c55;--warn-bg:#2e2718;--warn-line:#463a22;
  --danger-bg:#2f2020;--danger-line:#483030;--next-bg:#1e2a22;--next-line:#2e4436;
  --code-bg:#0f1a15;--code-fg:#f0e6d8;
  --shadow:0 8px 24px rgba(0,0,0,.35);
}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{
  margin:0;background:var(--bg);color:var(--text);
  font:16px/1.85 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;
  padding-bottom:calc(28px + env(safe-area-inset-bottom));
}
a{color:var(--accent2);text-decoration:none}
header{
  position:sticky;top:0;z-index:30;
  background:color-mix(in srgb,var(--bg) 88%,transparent);
  backdrop-filter:blur(12px);border-bottom:1px solid var(--line);
  padding:calc(8px + env(safe-area-inset-top)) 12px 8px;
  display:flex;align-items:center;gap:8px;
}
header .ttl{font-weight:800;font-size:15px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
header button{
  border:1px solid var(--line);background:var(--panel);color:var(--text);
  border-radius:10px;padding:7px 10px;font:inherit;font-size:13px;font-weight:700;
}
header button:active{background:var(--accent-soft)}
.wrap{max-width:760px;margin:0 auto;padding:14px 16px}
h1{font-size:24px;line-height:1.35;margin:6px 0 6px}
h2{font-size:19px;margin:26px 0 10px;padding-left:10px;border-left:4px solid var(--accent)}
h3{font-size:16.5px;margin:20px 0 8px}
p{margin:10px 0}
ul,ol{padding-left:22px;margin:10px 0}
li{margin:5px 0}
hr{border:0;border-top:1px solid var(--line);margin:22px 0}
code{background:var(--accent-soft);padding:1px 5px;border-radius:5px;font-size:.92em}
pre{background:var(--code-bg);color:var(--code-fg);padding:14px;border-radius:12px;overflow-x:auto;font-size:13px;line-height:1.7}
pre code{background:none;padding:0;color:inherit}
blockquote{
  margin:14px 0;padding:10px 14px;border-left:4px solid var(--accent);
  background:var(--accent-soft);border-radius:0 10px 10px 0;font-size:15px;
}
table{width:100%;border-collapse:collapse;margin:14px 0;font-size:14px;display:block;overflow-x:auto}
th,td{border:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}
th{background:var(--accent-soft);font-weight:700;white-space:nowrap}
.callout{background:var(--tip-bg);border:1px solid var(--tip-line);border-radius:12px;padding:12px 14px;margin:14px 0}
.callout.warn{background:var(--warn-bg);border-color:var(--warn-line)}
.callout.danger{background:var(--danger-bg);border-color:var(--danger-line)}
.callout.next{background:var(--next-bg);border-color:var(--next-line)}
.callout .ct{font-weight:800;color:var(--accent2);margin-right:6px}
.callout.murmur{background:transparent;border:1px dashed var(--warn-line);color:var(--muted)}
.callout p{margin:6px 0}
.term{border-bottom:1px dashed var(--accent);cursor:pointer}
figure.fig{margin:16px 0;text-align:center}
figure.fig img{width:100%;max-width:100%;border-radius:14px;border:1px solid var(--line)}
figure.fig figcaption{font-size:12.5px;color:var(--muted);margin-top:6px}
nav.crumb{font-size:13px;color:var(--muted);margin:2px 0 10px}
.card{
  display:block;background:var(--panel);border:1px solid var(--line);border-radius:14px;
  padding:13px 15px;margin:10px 0;box-shadow:var(--shadow);
}
.card:active{background:var(--accent-soft)}
.card b{display:block;font-size:15.5px;color:var(--text)}
.card span{font-size:12.5px;color:var(--muted)}
.sect{margin:22px 0 8px;font-weight:800;color:var(--accent);font-size:15px}
.pager{display:flex;gap:10px;margin:26px 0 8px}
.pager a{flex:1;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:11px 12px;font-size:13.5px}
.pager small{display:block;color:var(--muted);font-size:11.5px}
.search{width:100%;padding:11px 14px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--text);font:inherit;font-size:15px;margin:10px 0}
.totop{
  position:fixed;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:40;
  border:1px solid var(--line);background:var(--panel);color:var(--accent);
  border-radius:999px;padding:11px 15px;font:inherit;font-size:13px;font-weight:800;
  box-shadow:var(--shadow);opacity:0;pointer-events:none;transition:.18s;
}
.totop.on{opacity:1;pointer-events:auto}
.empty{color:var(--muted);text-align:center;padding:40px 0}
.tagrow{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.tagrow a{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:6px 13px;font-size:13px}
</style>
</head>
<body>
<header>
  <button id="back" style="display:none">‹ 返回</button>
  <div class="ttl" id="ttl">拾页知识库</div>
  <button id="theme">🌙</button>
</header>
<div class="wrap" id="app"></div>
<button class="totop" id="totop">↑ 顶部</button>

<script>
var DATA = __PAYLOAD__;
var PAGES = DATA.pages, GROUPS = DATA.groups;
var app = document.getElementById('app');
var ttlEl = document.getElementById('ttl');
var backBtn = document.getElementById('back');
var G = {}; GROUPS.forEach(function(g){ G[g.id] = g; });

function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

function home(){
  var html = '<h1>拾页知识库</h1><p style="color:var(--muted);font-size:14px">' + Object.keys(PAGES).length + ' 篇 · 计算机 · 生活 · 随手查 · 离线可用</p>';
  var last = localStorage.getItem('lastPage');
  if (last && PAGES[last]) html += '<a class="card" href="#p/'+last+'"><b>继续阅读：' + esc(PAGES[last].t) + '</b><span>' + esc(G[PAGES[last].g].n) + '</span></a>';
  html += '<div class="callout"><span class="ct">📱 怎么用</span>'
       + '<p>· 顶部搜索框：标题和正文都能搜</p>'
       + '<p>· 点分类 → 点文章；文章底部有「上一篇 / 下一篇」</p>'
       + '<p>· 全站离线，飞行模式也能看；右上角 ◐ 可切深色</p>'
       + '<p>· 想放桌面：浏览器菜单 →「添加到主屏幕」</p></div>';
  html += '<input class="search" id="q" placeholder="搜索知识点…（标题、正文都能搜）"><div id="res"></div>';
  var doms = {}, order = [];
  GROUPS.forEach(function(g){ if(!doms[g.d]){doms[g.d]=[];order.push(g.d);} doms[g.d].push(g); });
  order.forEach(function(d){
    html += '<div class="sect">' + esc(d) + '</div>';
    doms[d].forEach(function(g){
      html += '<a class="card" href="#g/'+g.id+'"><b>' + esc(g.n) + '</b><span>' + g.items.length + ' 篇</span></a>';
    });
  });
  app.innerHTML = html;
  ttlEl.textContent = '拾页知识库';
  backBtn.style.display = 'none';
  var q = document.getElementById('q'), res = document.getElementById('res');
  q.addEventListener('input', function(){
    var v = q.value.trim();
    if (!v) { res.innerHTML = ''; return; }
    var hits = [];
    Object.keys(PAGES).forEach(function(id){
      var p = PAGES[id];
      if (p.t.indexOf(v) >= 0 || p.k.indexOf(v) >= 0) hits.push(p);
    });
    res.innerHTML = hits.length
      ? '<div class="sect">找到 ' + hits.length + ' 篇</div>' + hits.slice(0,60).map(function(p){
          return '<a class="card" href="#p/'+p.id+'"><b>'+esc(p.t)+'</b><span>'+esc(G[p.g].n)+'</span></a>';
        }).join('')
      : '<div class="empty">没找到，换个词试试</div>';
  });
}

function group(gid){
  var g = G[gid];
  if (!g) return home();
  var html = '<nav class="crumb">' + esc(g.d) + '</nav><h1>' + esc(g.n) + '</h1><p style="color:var(--muted);font-size:13px">' + g.items.length + ' 篇</p>';
  g.items.forEach(function(id){
    var p = PAGES[id];
    html += '<a class="card" href="#p/'+id+'"><b>'+esc(p.t)+'</b><span>'+esc(p.s)+'</span></a>';
  });
  app.innerHTML = html;
  ttlEl.textContent = g.n;
  backBtn.style.display = '';
  window.scrollTo(0,0);
}

function page(pid){
  var p = PAGES[pid];
  if (!p) return home();
  var g = G[p.g];
  var html = '<nav class="crumb">' + esc(g.d) + ' / ' + esc(g.n) + '</nav>' + p.b;
  var items = g.items, i = items.indexOf(pid);
  var prev = i > 0 ? PAGES[items[i-1]] : null;
  var next = i < items.length-1 ? PAGES[items[i+1]] : null;
  html += '<div class="pager">'
    + (prev ? '<a href="#p/'+prev.id+'"><small>上一篇</small>'+esc(prev.t)+'</a>' : '<span style="flex:1"></span>')
    + (next ? '<a href="#p/'+next.id+'" style="text-align:right"><small>下一篇</small>'+esc(next.t)+'</a>' : '<span style="flex:1"></span>')
    + '</div>';
  app.innerHTML = html;
  ttlEl.textContent = p.t;
  backBtn.style.display = '';
  localStorage.setItem('lastPage', pid);
  document.title = p.t;
  window.scrollTo(0,0);
}

function route(){
  var h = location.hash.replace(/^#\/?/, '');
  if (h.indexOf('p/') === 0) return page(h.slice(2));
  if (h.indexOf('g/') === 0) return group(h.slice(2));
  return home();
}

document.getElementById('back').addEventListener('click', function(){ location.hash = ''; });
window.addEventListener('hashchange', route);

// 主题
var saved = localStorage.getItem('theme');
if (saved) document.documentElement.setAttribute('data-theme', saved);
var themeBtn = document.getElementById('theme');
function syncThemeBtn(){
  themeBtn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
}
themeBtn.addEventListener('click', function(){
  var cur = document.documentElement.getAttribute('data-theme');
  var nxt = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', nxt);
  localStorage.setItem('theme', nxt);
  syncThemeBtn();
});
syncThemeBtn();

// 回到顶部
var tt = document.getElementById('totop');
window.addEventListener('scroll', function(){
  tt.classList.toggle('on', window.pageYOffset > 320);
}, {passive:true});
tt.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });

// 术语点击：显示释义
document.addEventListener('click', function(e){
  var t = e.target.closest('.term');
  if (!t) return;
  var d = t.getAttribute('data-def') || t.title;
  if (d) alert(t.textContent + '\\n\\n' + d);
});

route();
</script>
</body>
</html>
"""

out = HTML.replace("__PAYLOAD__", payload)
target = Path(r"D:\学习电脑\手机版知识站.html")
target.write_text(out, encoding="utf-8")
size_mb = target.stat().st_size / 1024 / 1024
print("已生成:", target)
print("大小: %.1f MB" % size_mb)
