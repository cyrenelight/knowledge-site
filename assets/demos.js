/* ==========================================================
   页面演示组件（按页面自动注入）
   ========================================================== */
(function () {
  'use strict';

  var page = location.pathname.split('/').pop().replace('.html', '');

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function demoBox(title, tag, body) {
    var box = el('div', 'demo');
    box.appendChild(el('div', 'demo-head',
      '<span>✨</span><span>' + title + '</span><span class="tag">' + tag + '</span>'));
    var b = el('div', 'demo-body');
    b.appendChild(body);
    box.appendChild(b);
    return box;
  }

  function insertAfterHeading(article, keyword, node) {
    var heads = article.querySelectorAll('h2');
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].textContent.indexOf(keyword) >= 0) {
        heads[i].parentNode.insertBefore(node, heads[i].nextSibling);
        return true;
      }
    }
    article.appendChild(node);
    return false;
  }

  /* ---------------- OSI 探索器 ---------------- */
  function osiDemo() {
    var data = [
      ['7', '应用层', '你真正要做的事', 'HTTP FTP DNS'],
      ['6', '表示层', '数据格式、加密', 'SSL TLS'],
      ['5', '会话层', '建立与维持会话', 'RPC'],
      ['4', '传输层', '端到端可靠传输', 'TCP UDP'],
      ['3', '网络层', '跨网络找路', 'IP ICMP'],
      ['2', '数据链路层', '同一局域网内传输', 'Ethernet MAC'],
      ['1', '物理层', '电信号与网线', '—']
    ];
    var wrap = el('div', 'osi');
    data.forEach(function (d) {
      var item = el('div', 'osi-item' + (d[0] === '4' ? ' open' : ''),
        '<span class="num">' + d[0] + '</span>' +
        '<span class="name">' + d[1] + '</span>' +
        '<span class="desc">' + d[2] + '</span>' +
        '<span class="proto">' + d[3] + '</span>');
      item.addEventListener('click', function () {
        wrap.querySelectorAll('.osi-item').forEach(function (x) { x.classList.remove('open'); });
        item.classList.add('open');
      });
      wrap.appendChild(item);
    });
    return demoBox('点一层，看它管什么', '交互', wrap);
  }

  /* ---------------- 子网计算器 ---------------- */
  function subnetDemo() {
    var box = el('div');
    var row = el('div', 'calc-row');
    row.innerHTML =
      '<div><label>IP 地址</label><input id="scIp" value="192.168.1.10"></div>' +
      '<div><label>前缀长度</label><select id="scPre">' +
      Array.from({ length: 25 }, function (_, i) { return i + 8; })
        .map(function (n) { return '<option value="' + n + '"' + (n === 24 ? ' selected' : '') + '>/' + n + '</option>'; })
        .join('') + '</select></div>';
    var out = el('div', 'calc-out');
    out.id = 'scOut';
    box.appendChild(row);
    box.appendChild(out);

    function toInt(ip) {
      var p = ip.split('.').map(Number);
      if (p.length !== 4 || p.some(function (x) { return isNaN(x) || x < 0 || x > 255; })) return null;
      return ((p[0] << 24) >>> 0) + (p[1] << 16) + (p[2] << 8) + p[3];
    }
    function toIp(n) {
      n = n >>> 0;
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    }
    function bin(n) {
      return n.toString(2).padStart(32, '0').replace(/(.{8})(?=.)/g, '$1.');
    }

    function run() {
      var ipEl = box.querySelector('#scIp');
      var preEl = box.querySelector('#scPre');
      var ip = toInt(ipEl.value.trim());
      var pre = parseInt(preEl.value, 10);
      if (ip === null) {
        out.innerHTML = '<div class="calc-item"><div class="k">提示</div><div class="v">IP 格式不对</div></div>';
        return;
      }
      var mask = pre === 0 ? 0 : (0xFFFFFFFF << (32 - pre)) >>> 0;
      var net = (ip & mask) >>> 0;
      var bcast = (net | (~mask >>> 0)) >>> 0;
      var hosts = Math.max(0, Math.pow(2, 32 - pre) - 2);
      var range = pre >= 31 ? toIp(net) + ' ~ ' + toIp(bcast) : toIp(net + 1) + ' ~ ' + toIp(bcast - 1);
      out.innerHTML =
        item('网络地址', toIp(net)) +
        item('广播地址', toIp(bcast)) +
        item('可用范围', range) +
        item('可用主机数', hosts.toLocaleString()) +
        item('子网掩码', toIp(mask)) +
        item('反掩码', toIp(~mask >>> 0)) +
        item('网络位 / 主机位', pre + ' / ' + (32 - pre)) +
        item('二进制', bin(net));
    }
    function item(k, v) {
      return '<div class="calc-item"><div class="k">' + k + '</div><div class="v">' + v + '</div></div>';
    }

    box.addEventListener('input', run);
    setTimeout(run, 0);
    return demoBox('子网划分计算器 · 改改看', '可交互', box);
  }

  /* ---------------- 命令拆解器 ---------------- */
  function cmdDemo() {
    var parts = [
      ['sudo', '前缀：以管理员身份执行这一条'],
      ['docker', '程序名：调用 Docker 这个工具'],
      ['run', '子命令：创建并运行一个容器'],
      ['-d', '短选项 detach：后台运行，不占住终端'],
      ['--name mysql', '长选项：给容器起个名字叫 mysql'],
      ['-e MYSQL_ROOT_PASSWORD=123456', '环境变量：把 root 密码塞进容器'],
      ['-p 3306:3306', '端口映射：主机 3306 → 容器 3306'],
      ['mysql', '对象：用哪个镜像']
    ];
    var wrap = el('div');
    var bar = el('div', 'cmd-split');
    var hint = el('div', 'cmd-hint', '点上面的任意一段，看它是什么。');
    parts.forEach(function (p) {
      var s = el('span', 'cmd-part', p[0]);
      s.addEventListener('click', function () {
        bar.querySelectorAll('.cmd-part').forEach(function (x) { x.classList.remove('active'); });
        s.classList.add('active');
        hint.innerHTML = '<b>' + p[0] + '</b> —— ' + p[1];
      });
      bar.appendChild(s);
    });
    wrap.appendChild(bar);
    wrap.appendChild(hint);
    return demoBox('一条命令，拆开看', '交互', wrap);
  }

  /* ---------------- 虚拟机 vs 容器 ---------------- */
  function vmContainerDemo() {
    var svg = [
      '<svg viewBox="0 0 720 300" width="100%" style="max-width:720px;display:block;margin:0 auto">',
      '<defs>',
      '<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3b489"/><stop offset="1" stop-color="#dd7a4e"/></linearGradient>',
      '<linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fd3c6"/><stop offset="1" stop-color="#3f9d8f"/></linearGradient>',
      '</defs>',
      '<text x="150" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#dd7a4e">虚拟机</text>',
      '<text x="540" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#3f9d8f">容器</text>',
      // 左：虚拟机
      '<rect x="40" y="44" width="220" height="70" rx="12" fill="url(#g1)" opacity="0.9"/>',
      '<text x="150" y="74" text-anchor="middle" font-size="12" fill="#fff">应用 + 完整系统</text>',
      '<text x="150" y="94" text-anchor="middle" font-size="10" fill="#fff" opacity=".85">（自带内核）</text>',
      '<rect x="40" y="124" width="220" height="70" rx="12" fill="url(#g1)" opacity="0.55"/>',
      '<text x="150" y="154" text-anchor="middle" font-size="12" fill="#fff">应用 + 完整系统</text>',
      '<text x="150" y="174" text-anchor="middle" font-size="10" fill="#fff" opacity=".85">（自带内核）</text>',
      '<rect x="30" y="206" width="240" height="34" rx="9" fill="#e9dccb"/>',
      '<text x="150" y="228" text-anchor="middle" font-size="11" fill="#8a6a4c">Hypervisor（虚拟化层）</text>',
      '<rect x="30" y="248" width="240" height="30" rx="9" fill="#e5d3bd"/>',
      '<text x="150" y="268" text-anchor="middle" font-size="11" fill="#8a6a4c">物理硬件</text>',
      // 右：容器
      '<rect x="420" y="44" width="80" height="60" rx="11" fill="url(#g2)"/>',
      '<rect x="510" y="44" width="80" height="60" rx="11" fill="url(#g2)" opacity=".8"/>',
      '<rect x="600" y="44" width="80" height="60" rx="11" fill="url(#g2)" opacity=".65"/>',
      '<text x="460" y="79" text-anchor="middle" font-size="11" fill="#fff">应用</text>',
      '<text x="550" y="79" text-anchor="middle" font-size="11" fill="#fff">应用</text>',
      '<text x="640" y="79" text-anchor="middle" font-size="11" fill="#fff">应用</text>',
      '<rect x="410" y="112" width="280" height="34" rx="9" fill="#cfe8e3"/>',
      '<text x="550" y="134" text-anchor="middle" font-size="11" fill="#2f7a70">容器引擎（Docker）</text>',
      '<rect x="410" y="154" width="280" height="34" rx="9" fill="#bfe0da"/>',
      '<text x="550" y="176" text-anchor="middle" font-size="11" fill="#2f7a70">共用宿主内核</text>',
      '<rect x="410" y="206" width="280" height="34" rx="9" fill="#e5d3bd"/>',
      '<text x="550" y="228" text-anchor="middle" font-size="11" fill="#8a6a4c">操作系统</text>',
      '<rect x="410" y="248" width="280" height="30" rx="9" fill="#dbc6ab"/>',
      '<text x="550" y="268" text-anchor="middle" font-size="11" fill="#8a6a4c">物理硬件</text>',
      '</svg>'
    ].join('');
    var wrap = el('div');
    wrap.innerHTML = svg;
    var cap = el('p', '', '左边每个虚拟机都拖着整套系统，几 GB 起步；右边容器共用宿主内核，只打包应用和依赖，几 MB 就能跑。');
    cap.style.cssText = 'font-size:13px;color:var(--muted);margin:12px 0 0;text-align:center';
    wrap.appendChild(cap);
    return demoBox('一张图看懂：虚拟机 vs 容器', '图解', wrap);
  }

  /* ---------------- VLAN 隔离演示 ---------------- */
  function vlanDemo() {
    var wrap = el('div');
    var bar = el('div', 'calc-row');
    bar.innerHTML = '<div><label>当前模式</label><select id="vlanMode">' +
      '<option value="on">已划分 VLAN（隔离）</option>' +
      '<option value="off">未划分 VLAN（同一网络）</option>' +
      '</select></div>';
    var stage = el('div');
    stage.style.cssText = 'margin-top:16px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap';
    var msg = el('div', 'cmd-hint', '');

    function render() {
      var on = bar.querySelector('#vlanMode').value === 'on';
      stage.innerHTML = [1, 2, 3, 4].map(function (i) {
        var color = on ? (i <= 2 ? '#f3b489' : '#8fd3c6') : '#d9cdbb';
        var label = on ? (i <= 2 ? 'VLAN 10' : 'VLAN 20') : '同一网段';
        return '<div style="flex:0 0 120px;text-align:center">' +
          '<div style="height:64px;border-radius:12px;background:' + color +
          ';display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700">电脑 ' + i + '</div>' +
          '<div style="font-size:11px;color:var(--muted);margin-top:6px">' + label + '</div></div>';
      }).join('');
      msg.innerHTML = on
        ? '电脑 1、2 属于 <b>VLAN 10</b>，3、4 属于 <b>VLAN 20</b>。两组之间**不能直接通信**，就像两台独立的交换机。'
        : '所有电脑在同一个广播域里。<b>任何一台发广播，四台都收到</b>——这就是要划分 VLAN 的原因。';
      msg.innerHTML = msg.innerHTML.replace(/\*\*/g, '');
    }
    bar.addEventListener('change', render);
    wrap.appendChild(bar);
    wrap.appendChild(stage);
    wrap.appendChild(msg);
    setTimeout(render, 0);
    return demoBox('VLAN 到底隔离了什么', '可交互', wrap);
  }

  /* ---------------- 注入 ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var article = document.querySelector('article');
    if (!article) return;

    if (page === '17-network') {
      insertAfterHeading(article, 'OSI 七层模型', osiDemo());
      insertAfterHeading(article, '子网掩码', subnetDemo());
    } else if (page === '06-terminal') {
      insertAfterHeading(article, '一行命令是怎么执行的', cmdDemo());
    } else if (page === '04-vm') {
      insertAfterHeading(article, '和真机的区别', vmContainerDemo());
    } else if (page === '18-vlan') {
      insertAfterHeading(article, 'VLAN：把一台交换机切成几台', vlanDemo());
    }
  });
})();

/* ---------- 首页插图 ---------- */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var hero = document.querySelector('.hero');
    if (!hero || document.querySelector('article')) return;

    var svg = `
<svg viewBox="0 0 320 240" width="320" height="240" aria-hidden="true"
     style="position:absolute;right:24px;bottom:-22px;pointer-events:none">
  <g fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round">
    <!-- 笔记本 -->
    <rect x="36" y="58" width="188" height="120" rx="12" stroke-width="3" opacity=".92"/>
    <rect x="50" y="72" width="160" height="92" rx="7" stroke-width="2" opacity=".55"/>
    <path d="M62 92h58" stroke-width="4" opacity=".9"/>
    <path d="M62 108h96" stroke-width="4" opacity=".62"/>
    <path d="M62 124h74" stroke-width="4" opacity=".5"/>
    <path d="M62 140h42" stroke-width="4" opacity=".4"/>
    <path d="M104 178h52" stroke-width="3" opacity=".7"/>
    <path d="M86 190h88" stroke-width="2.5" opacity=".45"/>
    <!-- 咖啡杯 -->
    <path d="M250 138h44v30a14 14 0 0 1-14 14h-16a14 14 0 0 1-14-14z" stroke-width="3" opacity=".9"/>
    <path d="M294 148h10a9 9 0 0 1 0 18h-10" stroke-width="3" opacity=".75"/>
    <path d="M260 122c4-8 0-14 4-22" stroke-width="2.5" opacity=".45"/>
    <path d="M274 120c4-8 0-14 4-22" stroke-width="2.5" opacity=".35"/>
    <!-- 小植物 -->
    <path d="M264 100c0-12 10-22 22-22" stroke-width="2.5" opacity=".45"/>
    <path d="M264 100c0-12-10-22-22-22" stroke-width="2.5" opacity=".35"/>
    <circle cx="264" cy="104" r="4" fill="#ffffff" stroke="none" opacity=".5"/>
    <!-- 点缀 -->
    <circle cx="212" cy="40" r="3" fill="#ffffff" stroke="none" opacity=".55"/>
    <circle cx="300" cy="72" r="2.4" fill="#ffffff" stroke="none" opacity=".4"/>
    <circle cx="24" cy="150" r="2.4" fill="#ffffff" stroke="none" opacity=".35"/>
  </g>
</svg>`;

    hero.insertAdjacentHTML('beforeend', svg);
  });
})();
