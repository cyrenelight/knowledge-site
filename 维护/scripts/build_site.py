#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 content/*.md 生成静态学习网站（可直接双击 index.html 打开）"""
import html
import re
from pathlib import Path

BASE = Path(r"D:\学习电脑\网站")
CONTENT = BASE / "content"
PAGES_DIR = BASE / "pages"
ASSETS = BASE / "assets"

# ============================================================
# 唯一排序表：改这里，侧栏和分类导航页同时生效
#   (big_id, 名称, 图标, 一句话说明, [这一组包含哪些 group])
# ============================================================
CATALOG = [
    ("computer", "💻 计算机", [
        ("tiku", "题库", "📚", "按科目和主题刷题，由易到难", ["tiku"]),
        ("me", "关于我", "🙋", "作品集、技能、项目经历", ["start"]),
        ("byox", "自己造", "🛠", "从零实现你天天在用的东西", ["byox"]),
        ("basic", "计算机基础", "🧮", "从零开始的计算机常识", ["basic", "system"]),
        ("py", "Python 课程", "🐍", "九课，从装环境到写程序", ["pycourse"]),
        ("vuec", "Vue 课程", "💚", "十课，从网页开始", ["vuecourse"]),
        ("routec", "路由交换课程", "🛰", "十课，全程动手实验", ["routecourse"]),
        ("linuxc", "Linux 课程", "🐧", "八课，从小蓝小紫开始", ["linuxcourse"]),
        ("dbc", "数据库课程", "🗃", "五课，从建表到程序读写", ["dbcourse"]),
        ("gitc", "Git 课程", "🌿", "五课，从备份到协作", ["gitcourse"]),
        ("shell", "终端与系统操作", "⌨️", "命令行、脚本、权限", ["shell", "script"]),
        ("web", "网页与前端", "🌐", "HTML/CSS/JS 到 Vue", ["vue", "frontend"]),
        ("net", "网络与路由交换", "🔗", "协议、设备、排错", ["net", "netplus", "debug"]),
        ("backend", "后端与数据", "🗄", "服务端、数据库、部署", ["tools", "devops", "backend"]),
        ("github", "GitHub 与开源", "🐙", "从建仓库到参与开源", ["github"]),
        ("code", "编程与工程", "🧩", "语言、算法、代码规范", ["coding"]),
        ("safe", "安全", "🛡", "漏洞与防护", ["security"]),
        ("kalic", "Kali 与渗透测试", "🐉", "装好到会用，588 个工具速查", ["kalic"]),
        ("pcqcat", "计算机问题", "🩺", "100 条故障排查", ["pcq"]),
    ]),
    ("ref", "📖 参考", [
        ("terms", "术语与资料", "📖", "术语表、文件后缀、格式转换", ["refd"]),
        ("refg", "报错与指南", "🧭", "报错速查、使用指南", ["ref"]),
    ]),
    ("life", "🌱 生活与成长", [
        ("lifec", "生活常识", "🩹", "急救、看病、心理、运动、金融、居家", ["lifekb"]),
        ("life", "生活与硬件", "🏠", "电脑、手机、租房、出行", ["life"]),
        ("office", "办公与效率", "📄", "Office、写作、效率工具", ["office"]),
        ("growth", "求职与成长", "🚀", "简历、面试、沟通", ["career"]),
        ("fun", "拓展", "✨", "AI 工具、计算机简史", ["fun"]),
        ("exam", "学习与计划", "📚", "你自己的学习节奏与方法", ["study"]),
        ("lifeqcat", "生活问题", "🆘", "100 条生活突发状况", ["lifeq"]),
    ]),
]

# 课程类分组（给它们加「课程」标签）
COURSE_GROUPS = {"pycourse", "vuecourse", "routecourse", "linuxcourse", "dbcourse", "gitcourse"}

GROUPS = [
    ("byox", "自己造"),
    ("tiku", "题库"),
    ("start", "开始"),
    ("basic", "计算机基础"),
    ("system", "系统与底层"),
    ("linuxcourse", "Linux 课程"),
    ("shell", "终端"),
    ("script", "脚本"),
    ("vuecourse", "Vue 课程"),
    ("vue", "网页与 Vue"),
    ("frontend", "前端进阶"),
    ("routecourse", "路由交换课程"),
    ("net", "网络与路由交换"),
    ("netplus", "网络进阶"),
    ("debug", "排错与协议"),
    ("gitcourse", "Git 课程"),
    ("tools", "工具与环境"),
    ("github", "GitHub"),
    ("devops", "建站与运维"),
    ("dbcourse", "数据库课程"),
    ("backend", "后端与数据"),
    ("pcq", "计算机问题"),
    ("lifeq", "生活问题"),
    ("kalic", "Kali 与渗透测试"),
    ("security", "安全"),
    ("pycourse", "Python 课程"),
    ("coding", "编程世界"),
    ("office", "办公与英语"),
    ("life", "生活与硬件"),
    ("lifekb", "生活常识"),
    ("career", "求职与成长"),
    ("fun", "拓展"),
    ("study", "学习与计划"),
    ("refd", "术语与资料"),
    ("ref", "报错与指南"),
]

# (文件名, 组, 标题, 摘要)
PAGES = [
    ("00-portfolio", "start", "作品集", "我做的项目、技术栈和踩过的坑"),
    ("02-os", "basic", "操作系统是什么", "Windows、Linux、Ubuntu 到底谁是谁"),
    ("03-linux", "basic", "Linux 与发行版", "为什么 Linux 有几百个版本"),
    ("04-vm", "basic", "虚拟机与快照", "装一台可以随便炸的电脑"),
    ("05-desktop", "basic", "桌面环境", "XFCE 和 GNOME 的区别"),
    ("05b-cmdline", "basic", "第一次用命令行", "Windows 上打开、会用、不害怕"),
    ("linux00-track", "linuxcourse", "Linux 学习路线", "八课，从小蓝/小紫开始"),
    ("linux01-intro", "linuxcourse", "第 1 课：认识 Linux", "终端、pwd、ls、cd、读报错"),
    ("linux02-files", "linuxcourse", "第 2 课：文件与目录", "mkdir、cp、mv、rm、find"),
    ("linux03-commands", "linuxcourse", "第 3 课：常用命令", "管道、重定向、通配符、打包"),
    ("linux04-permission", "linuxcourse", "第 4 课：权限与用户", "rwx、chmod、chown、sudo"),
    ("linux05-software", "linuxcourse", "第 5 课：装软件", "apt、换源、deb、snap"),
    ("linux06-process", "linuxcourse", "第 6 课：进程与服务", "ps/kill、systemd、写 service"),
    ("linux07-network", "linuxcourse", "第 7 课：网络与远程", "ip/ss、SSH 免密、防火墙"),
    ("linux08-deploy", "linuxcourse", "第 8 课：实战搭网站", "nginx 跑起一个站点"),
    ("db00-track", "dbcourse", "数据库学习路线", "五课，从建表到程序读写"),
    ("db01-basic", "dbcourse", "第 1 课：数据库和表", "建库建表、数据类型、主键"),
    ("db02-query", "dbcourse", "第 2 课：查询", "SELECT、WHERE、排序、分页"),
    ("db03-change", "dbcourse", "第 3 课：增删改与统计", "UPDATE、GROUP BY、HAVING"),
    ("db04-design", "dbcourse", "第 4 课：设计表结构", "一对多、多对多、外键"),
    ("db05-python", "dbcourse", "第 5 课：用程序操作", "pymysql、参数化、事务"),
    ("git00-track", "gitcourse", "Git 学习路线", "五课，从备份到协作"),
    ("git01-basic", "gitcourse", "第 1 课：为什么需要版本管理", "init、add、commit、三个区域"),
    ("git02-history", "gitcourse", "第 2 课：历史与回退", "log、diff、restore、reflog"),
    ("git03-branch", "gitcourse", "第 3 课：分支与合并", "switch、merge、冲突"),
    ("git04-remote", "gitcourse", "第 4 课：远程仓库", "remote、push、clone、SSH"),
    ("git05-workflow", "gitcourse", "第 5 课：团队协作", "PR、提交规范、回滚"),
    ("kali00-track", "kalic", "Kali 学习路线", "九篇，从装好到会用"),
    ("kali01-install", "kalic", "第 2 篇：安装与环境", "VirtualBox 装 Kali 实录"),
    ("kali02-basics", "kalic", "第 3 篇：基本使用", "终端、sudo、换源、快照"),
    ("kali03-info", "kalic", "第 4 篇：信息收集", "ss / nmap / whatweb / searchsploit"),
    ("kali04-web", "kalic", "第 5 篇：Web 测试", "burp / ffuf / sqlmap / DVWA"),
    ("kali05-exploit", "kalic", "第 6 篇：漏洞利用", "searchsploit / metasploit"),
    ("kali06-password", "kalic", "第 7 篇：密码与哈希", "hashcat / john / hydra"),
    ("kali07-wireless", "kalic", "第 8 篇：无线测试", "aircrack-ng 与虚拟机限制"),
    ("kali08-forensics", "kalic", "第 9 篇：数字取证", "autopsy / volatility / binwalk"),
    ("kali09-tools", "kalic", "工具大全：588 个", "37 个分类，按功能查工具"),
    ("pcq00-track", "pcq", "计算机问题总目录", "100 条故障排查，按场景查"),
    ("pcq01-boot", "pcq", "开机与系统", "开不了机、蓝屏、变慢、忘密码"),
    ("pcq02-usb", "pcq", "U 盘与外设", "U 盘、硬盘、键鼠、显示器、打印机"),
    ("pcq03-net", "pcq", "网络与上网", "连不上、时断时续、能聊不能上网"),
    ("pcq04-soft", "pcq", "软件与权限", "装不上、闪退、卸不干净、缺 dll"),
    ("pcq05-perf", "pcq", "性能与卡顿", "变慢、发烫、掉帧、磁盘 100%"),
    ("pcq06-data", "pcq", "数据恢复与备份", "误删、格式化、坏道、进水"),
    ("pcq07-secure", "pcq", "病毒与安全", "劫持、弹窗、勒索、钓鱼"),
    ("pcq08-hardware", "pcq", "笔记本与硬件", "电池、充电、进水、异响、装机"),
    ("pcq09-office", "pcq", "办公与校园场景", "投影、打印、校园网、网课"),
    ("pcq10-thinking", "pcq", "二十个「为什么」", "重装还卡、换了 SSD 没快"),
    ("pcq11-reinstall-pc", "pcq", "真机重装系统", "U 盘 + PE 全流程，13 个步骤"),
    ("pcq12-reinstall-vm", "pcq", "虚拟机装系统", "VirtualBox 全流程，不用 U 盘"),
    ("pcq13-reinstall-nousb", "pcq", "不关机也能装系统", "四种方式与取舍"),
    ("lifeq00-track", "lifeq", "生活问题总目录", "100 条生活突发状况"),
    ("lifeq01-emergency", "lifeq", "身体突发状况", "发烧、腹痛、割伤、烫伤、中暑"),
    ("lifeq02-minor", "lifeq", "居家小病与用药", "感冒、咳嗽、腹泻、失眠、头痛"),
    ("lifeq03-food", "lifeq", "饮食与食物安全", "变质、存放、隔夜菜、砧板"),
    ("lifeq04-home", "lifeq", "家电与水电", "跳闸、漏水、马桶、燃气"),
    ("lifeq05-phone", "lifeq", "手机与数码生活", "变慢、存储满、发烫、换机"),
    ("lifeq06-travel", "lifeq", "出行与交通", "误点、丢证件、航班、事故"),
    ("lifeq07-document", "lifeq", "证件与办事", "社保、合同、居住证、索赔"),
    ("lifeq08-people", "lifeq", "人际与情绪", "家人、室友、同事、亲密关系"),
    ("lifeq09-safety", "lifeq", "安全与应急", "火灾、地震、诈骗、溺水"),
    ("lifeq10-rights", "lifeq", "消费与个人信息", "快递、银行卡、个税、泄露"),
    ("33-computer", "system", "计算机是怎么组成的", "CPU、内存、硬盘、显卡各干什么"),
    ("34-data", "system", "二进制、编码与文件格式", "乱码、压缩、为什么硬盘会缩水"),
    ("35-os-deep", "system", "操作系统进阶", "进程、线程、内存管理、文件系统"),
    ("86-disk", "system", "磁盘与文件系统", "空间去哪了、怎么扩容"),
    ("87-monitor", "system", "系统监控", "卡的时候看哪里"),
    ("131-memory", "system", "内存管理", "虚拟内存、分页、缺页、泄漏"),
    ("132-schedule", "system", "进程调度", "上下文切换、五种调度算法"),
    ("133-fs-impl", "system", "文件系统实现", "inode、硬链接、日志、删除原理"),
    ("134-compile", "system", "从源码到运行", "编译、链接、解释、构建"),
    ("173-network-os", "system", "网络操作系统与服务", "systemd、防火墙、上线清单"),
    ("174-virt-cloud", "system", "虚拟化与云", "Type1/2、容器、K8s、成本"),
    ("06-terminal", "shell", "终端是什么", "一行命令是怎么被执行的"),
    ("07-commands", "shell", "常用命令", "够用 90% 的 20 条命令"),
    ("08-permission", "shell", "权限与 root", "sudo、# 和 $ 的意义"),
    ("09-errors", "shell", "报错怎么读", "看懂红字，别慌"),
    ("100-terminal", "shell", "终端美化", "主题、别名、tmux"),
    ("188-shell", "shell", "Shell 脚本入门", "变量、条件、循环、set -e"),
    ("10-bat", "script", "脚本是什么", "从一条命令到一串命令，前因后果"),
    ("10b-bat-syntax", "script", "bat 语法详解", "变量、判断、循环、参数、函数"),
    ("10c-bat-practice", "script", "bat 实战案例", "五个能直接用的脚本"),
    ("10d-powershell", "script", "PowerShell 入门", "对象、管道、JSON、错误处理"),
    ("vue00-track", "vuecourse", "Vue 学习路线", "从网页开始，十课走完"),
    ("vue01-html", "vuecourse", "第 1 课：网页是什么", "HTML 标签、结构、第一个页面"),
    ("vue02-css", "vuecourse", "第 2 课：样式 CSS", "选择器、盒子模型、居中、响应式"),
    ("vue03-js", "vuecourse", "第 3 课：JavaScript", "变量、函数、DOM、事件"),
    ("vue04-vue", "vuecourse", "第 4 课：Vue 是什么", "数据驱动界面、ref、第一个应用"),
    ("vue05-template", "vuecourse", "第 5 课：模板与指令", "插值、v-bind、v-model、v-for"),
    ("vue06-event", "vuecourse", "第 6 课：事件与列表进阶", "修饰符、增删改、computed 与 watch"),
    ("vue07-component", "vuecourse", "第 7 课：组件", "props、emit、插槽、切到 Vite"),
    ("vue08-router", "vuecourse", "第 8 课：路由", "router-view、跳转、守卫、懒加载"),
    ("vue09-request", "vuecourse", "第 9 课：请求与状态", "封装 axios、三态处理、Pinia"),
    ("vue10-project", "vuecourse", "第 10 课：项目实战", "从零做出一个后台管理"),
    ("11-web-basic", "vue", "网页三件套", "HTML / CSS / JavaScript 的最小必需"),
    ("12-vue", "vue", "Vue 是什么", "为什么前端要用框架"),
    ("13-vue-template", "vue", "模板与响应式", "{{ }}、ref、v-bind"),
    ("14-vue-event", "vue", "事件与列表", "@click、v-if、v-for"),
    ("15-vue-component", "vue", "组件", "把页面拆成积木"),
    ("16-vue-router", "vue", "路由与请求", "多页面 + 拿数据"),
    ("118-vue-composition", "vue", "组合式 API 深入", "ref/reactive、computed、composable"),
    ("119-vue-lifecycle", "vue", "生命周期", "四个阶段、必须清理的三样东西"),
    ("120-vue-state", "vue", "状态管理", "provide/inject、Pinia、持久化"),
    ("123-vue-router-deep", "vue", "路由深入", "两种模式、守卫、参数、懒加载"),
    ("124-vue-request", "vue", "请求封装与拦截器", "baseURL、token、统一错误"),
    ("125-vue-form", "vue", "表单与校验", "v-model、修饰符、规则校验"),
    ("126-vue-project", "vue", "项目实战：后台管理", "从零搭一个能讲的项目"),
    ("41-html-css", "frontend", "HTML 与 CSS 深入", "语义化、盒模型、Flex、响应式"),
    ("42-js", "frontend", "JavaScript 基础", "变量、数组、DOM、事件、异步"),
    ("43-devtools", "frontend", "浏览器开发者工具", "F12 的五个面板怎么用"),
    ("44-nodejs", "frontend", "Node.js 与 npm", "package.json、依赖、常见报错"),
    ("70-css-anim", "frontend", "CSS 动画与过渡", "transition、transform、关键帧"),
    ("71-build", "frontend", "前端工程化", "打包、dist、环境变量"),
    ("72-cors", "frontend", "接口联调与跨域", "CORS、代理、反代"),
    ("73-ui-lib", "frontend", "UI 组件库", "Element Plus 怎么用"),
    ("74-performance", "frontend", "前端性能优化", "Lighthouse、懒加载、缓存"),
    ("108-css-selectors", "frontend", "CSS 选择器与优先级", "权重怎么算、为什么样式不生效"),
    ("109-css-box", "frontend", "盒模型与尺寸", "margin 合并、单位、居中、overflow"),
    ("110-css-layout", "frontend", "Flex 与 Grid", "一维/二维布局、position、z-index"),
    ("111-css-responsive", "frontend", "响应式设计", "媒体查询、流式布局、移动优先"),
    ("163-typescript", "frontend", "TypeScript 入门", "类型、接口、泛型、在 Vue 里用"),
    ("164-multi-env", "frontend", "多环境配置", ".env、构建注入、密钥管理"),
    ("165-cicd", "frontend", "Git Hooks 与 CI/CD", "husky、GitHub Actions、自动部署"),
    ("166-frontend-debug", "frontend", "前端排错实战", "白屏、样式、接口、打包后"),
    ("193-mobile", "frontend", "移动端适配", "viewport、安全区、1px、常见坑"),
    ("194-miniprogram", "frontend", "小程序入门", "WXML、setData、跨端方案"),
    ("route00-track", "routecourse", "路由交换学习路线", "十课，全程动手实验"),
    ("route01-basic", "routecourse", "第 1 课：网络是什么", "两台电脑 ping 通、IP 与掩码"),
    ("route02-switch", "routecourse", "第 2 课：交换机与 IP 配置", "MAC 表、ARP、广播域"),
    ("route03-subnet", "routecourse", "第 3 课：子网划分", "块大小法、借位、判同网段"),
    ("route04-vlan", "routecourse", "第 4 课：VLAN 与 Trunk", "逻辑隔离、跨交换机、排查"),
    ("route05-route", "routecourse", "第 5 课：路由基础", "网关、路由器、直连路由"),
    ("route06-static", "routecourse", "第 6 课：静态路由", "下一跳、默认路由、管理距离"),
    ("route07-ospf", "routecourse", "第 7 课：动态路由 RIP 与 OSPF", "跳数 vs 开销、邻居、区域"),
    ("route08-acl", "routecourse", "第 8 课：ACL", "标准/扩展、反掩码、顺序与方向"),
    ("route09-nat", "routecourse", "第 9 课：NAT 与 DHCP", "DORA、PAT、端口映射"),
    ("route10-lab", "routecourse", "第 10 课：综合实验", "VLAN+路由+NAT+ACL+DHCP 全套"),
    ("tiku00", "tiku", "题库总览", "10 科 364 题，按主题分组，由易到难"),
    ("byox00", "byox", "自己造一个", "50+ 个从零实现的项目教程"),
    ("byox01", "byox", "值得先学的 10 条", "挑出真正能长本事的项目，附学习顺序"),
    ("17-network", "net", "网络基础", "OSI、IP、子网，考试必考"),
    ("18-vlan", "net", "交换机与 VLAN", "把一个交换机切成多个网"),
    ("19-route", "net", "路由基础", "路由器怎么知道往哪走"),
    ("20-dynamic", "net", "RIP 与 OSPF", "动态路由的两种思路"),
    ("21-acl-nat", "net", "ACL、NAT、DHCP", "放行、上网、自动分配 IP"),
    ("22-pt", "net", "思科命令速查", "Packet Tracer 实验对着敲"),
    ("115-subnet", "net", "子网划分详解", "借位、块大小、VLSM、掩码速查"),
    ("116-stp", "net", "STP 生成树详解", "选举四步、端口状态、RSTP"),
    ("117-ospf", "net", "OSPF 详解", "邻居状态、DR/BDR、区域、开销"),
    ("127-nat", "net", "NAT 深入", "三种 NAT、PAT、端口映射"),
    ("128-acl", "net", "ACL 深入", "反掩码、匹配顺序、方向"),
    ("129-dhcp", "net", "DHCP 深入", "DORA、租期、中继、欺骗防护"),
    ("130-pt-lab", "net", "Packet Tracer 综合实验", "VLAN+路由+NAT+ACL+DHCP 全套"),
    ("159-tcp", "net", "TCP 深入", "三次握手、四次挥手、拥塞控制"),
    ("160-http2", "net", "HTTP/2、HTTP/3 与 WebSocket", "多路复用、QUIC、实时推送"),
    ("161-dns", "net", "DNS 深入", "递归/迭代、记录类型、TTL、劫持"),
    ("162-ipv6", "net", "IPv6 入门", "地址格式、SLAAC、过渡技术"),
    ("54-network-hardware", "netplus", "网络硬件", "光猫、路由器、交换机、网线"),
    ("65-wireshark", "netplus", "抓包入门", "亲眼看一次真实的数据传输"),
    ("66-lan-lab", "netplus", "局域网实验", "四个命令查清网络问题"),
    ("67-wifi", "netplus", "无线网络", "2.4G/5G、信道、干扰"),
    ("68-home-network", "netplus", "家庭网络搭建", "IP 规划、Mesh、安全设置"),
    ("31-http", "debug", "一次网页访问的完整过程", "DNS、TCP、TLS、HTTP 全链路"),
    ("30-troubleshoot-web", "debug", "网页打不开怎么查", "七种原因，一张流程图"),
    ("112-http-cache", "debug", "HTTP 缓存", "强缓存、协商缓存、CDN 策略"),
    ("23-docker", "tools", "Docker", "容器是什么，为什么轻"),
    ("24-mysql", "tools", "MySQL", "数据库到底存什么"),
    ("48-db-advanced", "tools", "数据库进阶", "索引、事务、表设计、备份"),
    ("25-git", "tools", "Git 入门", "版本管理，写代码的第一道保险"),
    ("113-git-deep", "tools", "Git 深入", "rebase、stash、reflog、救火场景"),
    ("114-git-model", "tools", "分支模型与工作流", "主干开发、GitHub Flow、命名规范"),
    ("37-tools", "tools", "效率工具与技巧", "快捷键、压缩、PDF、搜索语法"),
    ("32-github", "github", "GitHub 入门", "注册、建仓库、README"),
    ("32b-github-find", "github", "在 GitHub 上找东西", "搜索语法、判断项目质量"),
    ("32c-github-download", "github", "下载与安装", "Releases、ZIP、clone、镜像"),
    ("32d-github-workflow", "github", "分支与 Pull Request", "提交流程、冲突、协作"),
    ("32e-github-extra", "github", "Actions、Pages 与协议", "自动化、免费建站、开源协议"),
    ("45-domain", "devops", "域名、DNS 与建站", "从本地能跑到别人能访问"),
    ("46-ssh", "devops", "SSH 远程连接", "免密登录、传文件、排错"),
    ("47-apt", "devops", "Linux 软件包管理", "apt、换源、第三方源"),
    ("79-deploy", "devops", "部署实战", "nginx、HTTPS、后台常驻"),
    ("88-cron", "devops", "定时任务", "cron 表达式、systemd timer"),
    ("147-nginx", "devops", "nginx 配置详解", "location、反代、HTTPS、502"),
    ("148-log", "devops", "日志分析", "访问日志、业务日志、命令统计"),
    ("149-backup", "devops", "备份与恢复演练", "3-2-1、数据库 dump、演练"),
    ("150-monitor", "devops", "服务监控与告警", "健康检查、四个黄金指标"),
    ("190-services", "devops", "Linux 常用服务搭建", "Samba、远程桌面、内网穿透"),
    ("75-api", "backend", "HTTP API 设计", "REST、返回格式、状态码"),
    ("76-backend", "backend", "后端入门", "Express / Flask 写接口"),
    ("77-db-design", "backend", "数据库设计实战", "从需求到表结构"),
    ("78-redis", "backend", "Redis 与缓存", "缓存、三大问题、安全"),
    ("139-express-middleware", "backend", "Express 中间件", "执行顺序、错误处理、鉴权"),
    ("140-jwt", "backend", "鉴权与 JWT", "会话 vs 令牌、签名、刷新"),
    ("141-upload", "backend", "文件上传", "multipart、安全、分片"),
    ("142-api-doc", "backend", "接口文档与测试", "Swagger、Postman、curl"),
    ("143-sql-advanced", "backend", "SQL 进阶查询", "窗口函数、CTE、JOIN 陷阱"),
    ("144-index", "backend", "索引原理", "B+树、最左前缀、索引失效"),
    ("145-transaction", "backend", "事务与隔离级别", "ACID、MVCC、死锁"),
    ("146-nosql", "backend", "NoSQL 与选型", "文档库、缓存、搜索该选谁"),
    ("189-mysql-config", "backend", "MySQL 配置与调优", "buffer pool、慢查询、备份"),
    ("191-rbac", "backend", "权限系统设计", "角色、数据级权限、审计"),
    ("192-api-version", "backend", "API 版本与兼容", "破坏性变更、废弃流程"),
    ("36-security", "security", "信息安全常识", "密码、钓鱼、勒索软件、备份"),
    ("69-net-security", "security", "网络安全进阶", "端口、注入、XSS、服务器加固"),
    ("91-digital-safety", "security", "数字安全习惯", "十分钟加固、识别诈骗"),
    ("175-crypto", "security", "密码学入门", "对称/非对称、哈希、签名"),
    ("176-web-security", "security", "Web 安全攻防", "XSS、CSRF、注入、越权"),
    ("177-compliance", "security", "等保与合规入门", "等级保护、PIPL、数据分级"),
    ("178-privacy", "security", "数据隐私与脱敏", "最小必要、掩码、日志红线"),
    ("sec-upload", "security", "文件上传漏洞", "前端绕过、黑白名单、DVWA 三关"),
    ("sec-webshell", "security", "WebShell 与后渗透", "原理、形态、检测与清除"),
    ("sec-arp", "security", "ARP 欺骗与局域网攻击", "为什么同一个 Wi-Fi 才会中招"),
    ("sec-wifi-public", "security", "公共 Wi-Fi 与热点安全", "邪恶热点、客户端隔离、各自热点"),
    ("38-languages", "coding", "编程语言地图", "每种语言被造出来解决什么"),
    ("39-algorithm", "coding", "算法与数据结构", "复杂度、栈队列、哈希、二分"),
    ("py00-track", "pycourse", "Python 学习路线", "从零到能写东西：八课地图"),
    ("py01-setup", "pycourse", "第 1 课：装环境跑第一个程序", "hello.py、print、input、读报错"),
    ("py02-types", "pycourse", "第 2 课：变量与数据类型", "int/float/str/bool/None、类型转换"),
    ("py03-flow", "pycourse", "第 3 课：条件与循环", "if/elif/else、for、while、break"),
    ("py04-function", "pycourse", "第 4 课：函数", "参数、返回值、作用域、lambda"),
    ("py05-container", "pycourse", "第 5 课：列表与字典", "增删改查、遍历、推导式"),
    ("py06-file", "pycourse", "第 6 课：文件与异常", "读写、pathlib、try/except"),
    ("py07-oop", "pycourse", "第 7 课：类与对象", "self、__init__、继承、组合"),
    ("py08-module", "pycourse", "第 8 课：模块、包与第三方库", "import、pip、venv、requirements"),
    ("py09-project", "pycourse", "第 9 课：实战记账工具", "把九课拼成一个能用的程序"),
    ("40-ai", "coding", "AI 怎么帮你写代码", "好问法、局限、把它当老师"),
    ("155-python-basic", "coding", "Python 基础语法", "列表字典、推导式、虚拟环境"),
    ("156-python-file", "coding", "Python 文件与异常", "读写、路径、CSV/JSON"),
    ("157-python-crawler", "coding", "爬虫入门", "requests、解析、分页、合规"),
    ("158-python-data", "coding", "数据处理 pandas", "筛选、分组、合并、导出"),
    ("80-debug", "coding", "调试与排错思维", "分层定位、二分法、复盘"),
    ("81-code-style", "coding", "代码规范与可读性", "命名、函数、注释、格式化"),
    ("82-patterns", "coding", "设计模式入门", "单例、工厂、观察者、策略"),
    ("83-testing", "coding", "测试入门", "单元测试、边界条件、E2E"),
    ("84-release", "coding", "版本与发布", "语义化版本、CHANGELOG、回滚"),
    ("85-linux-users", "coding", "Linux 用户与组", "用户、组、权限、安全习惯"),
    ("171-software-eng", "coding", "软件工程基础", "需求、模型、文档、上线"),
    ("172-distributed", "coding", "分布式系统入门", "CAP、负载均衡、消息队列"),
    ("187-regex", "coding", "正则表达式", "常用模式、分组、调试"),
    ("49-office", "office", "Office 实用技巧", "Word 样式、Excel 函数、PPT 设计"),
    ("60-excel", "office", "Excel 进阶", "VLOOKUP、透视表、条件格式"),
    ("61-word", "office", "Word 长文档排版", "样式、目录、分节符"),
    ("62-ppt", "office", "PPT 设计与演讲", "排版原则、演讲技巧"),
    ("63-pdf", "office", "PDF 与电子书", "转换、合并、加密、阅读"),
    ("64-workflow", "office", "效率工作流", "笔记、待办、番茄钟、复盘"),
    ("151-data-viz", "office", "数据可视化", "选图、配色、Excel 与 ECharts"),
    ("50-english", "office", "计算机英语词汇", "看懂报错和英文文档"),
    ("179-word-advanced", "office", "Word 长文档进阶", "样式集、多级列表、域、邮件合并"),
    ("180-excel-clean", "office", "Excel 数据清洗", "空格、类型、拆分、去重"),
    ("181-email", "office", "邮件写作与礼仪", "主题、结构、附件、抄送"),
    ("182-report", "office", "写报告与总结", "结论先行、数据呈现、周报模板"),
    ("195-office-auto", "office", "办公自动化", "批量重命名、转 PDF、发邮件"),
    ("52-windows", "life", "Windows 系统维护", "变慢、蓝屏、重装、备份"),
    ("53-hardware", "life", "电脑选购与硬件", "CPU/内存/显卡怎么挑"),
    ("55-digital-life", "life", "数字生活", "账号、邮箱、云盘、2FA"),
    ("56-software", "life", "软件安装与卸载", "来源、捆绑、卸载干净"),
    ("57-files", "life", "文件管理", "目录结构、命名、批量重命名"),
    ("58-print", "life", "打印与扫描", "连接、驱动、共享、故障"),
    ("59-ime", "life", "输入法与打字", "选型、设置、提速"),
    ("92-repair", "life", "电脑维修基础", "按现象定位、替换法"),
    ("93-migrate", "life", "装机与数据迁移", "换电脑怎么搬数据"),
    ("121-phone", "life", "手机使用与优化", "变慢、电池、权限、备份"),
    ("122-smart-home", "life", "智能家居与租房网络", "协议、隔离、摄像头安全"),
    ("135-rent", "life", "租房与合租", "看房、合同、宽带、退租"),
    ("136-appliance", "life", "家电使用与维修", "空调、洗衣机、热水器、用电安全"),
    ("137-travel", "life", "出行与交通", "火车、飞机、网约车、安全"),
    ("138-health", "life", "作息与用眼健康", "坐姿、20-20-20、睡眠、运动"),
    ("152-money", "life", "理财与记账", "三账户法、应急金、防骗"),
    ("154-legal", "life", "生活法律常识", "劳动合同、租房、消费维权"),
    ("167-cooking", "life", "做饭入门", "基本功、五道菜、安全、省钱"),
    ("168-diet", "life", "健康饮食", "餐盘法、外卖怎么点、三个少吃"),
    ("169-social", "life", "社交与人际", "见面、拒绝、帮忙、维系关系"),
    ("170-time", "life", "时间管理与拖延", "任务拆解、时间块、减少干扰"),
    ("183-photography", "life", "手机摄影基础", "构图、光线、人像、后期"),
    ("184-music", "life", "音乐与耳机", "音质、蓝牙编码、听力保护"),
    ("185-pets", "life", "养宠入门", "成本、疫苗、绝育、常见病"),
    ("186-travel-plan", "life", "旅行规划", "预算、行程、订票、安全"),
    ("201-first-aid", "lifekb", "急救常识", "CPR、窒息、出血、烫伤、中暑"),
    ("202-medical", "lifekb", "看病与用药", "挂科、描述症状、用药铁律"),
    ("203-mental", "lifekb", "心理健康与情绪", "焦虑、抑郁信号、求助方式"),
    ("204-fitness", "lifekb", "运动与体能", "有氧/力量、入门安排、防受伤"),
    ("205-sleep", "lifekb", "睡眠科学", "睡眠周期、失眠、睡前流程"),
    ("206-finance", "lifekb", "金融常识", "征信、信用卡、贷款、保险"),
    ("207-home-repair", "lifekb", "居家维修", "跳闸、漏水、堵塞、换灯"),
    ("208-organize", "lifekb", "收纳与清洁", "断舍离、分区、除污除味"),
    ("209-relationship", "lifekb", "亲密关系与边界", "沟通模板、吵架、什么时候该走"),
    ("210-parenting", "lifekb", "育儿常识", "喂养、发烧、安全、立规矩"),
    ("211-legal-advanced", "lifekb", "法律实操", "劳动仲裁、消费维权、交通事故"),
    ("212-pet-health", "lifekb", "宠物健康与就医", "异常信号、疫苗、忌口"),
    ("213-car", "lifekb", "汽车常识", "选车、保养、事故、高速保命"),
    ("214-gardening", "lifekb", "园艺入门", "光照浇水、换盆、常见病"),
    ("215-cooking-advanced", "lifekb", "烹饪进阶", "火候、调味、五道拿手菜"),
    ("216-travel-advanced", "lifekb", "旅行进阶", "四步规划、住宿、安全"),
    ("217-family-finance", "lifekb", "家庭财务规划", "预算、应急金、保险顺序、夫妻管钱"),
    ("218-care-elderly", "lifekb", "照顾长辈", "防跌倒、陪诊、用药、异地"),
    ("219-secondhand", "lifekb", "二手交易与防坑", "定价、验货、面交、骗局"),
    ("220-home-service", "lifekb", "请人上门服务", "保洁、维修、搬家、防套路"),
    ("221-neighbors", "lifekb", "邻里与物业", "噪音、装修、报修、漏水责任"),
    ("222-laundry", "lifekb", "洗衣与衣物护理", "水洗标、去渍、晾晒收纳"),
    ("223-skin", "lifekb", "护肤常识", "三步流程、防晒、别被忽悠"),
    ("224-gifting", "lifekb", "送礼与人情往来", "按对象选、红包、收礼回礼"),
    ("225-reading", "lifekb", "读书与选书", "怎么选、怎么记、读多少"),
    ("51-career", "career", "求职与简历", "简历怎么写、面试问什么"),
    ("51b-internship", "career", "实习生存指南", "做什么、不会怎么办、时间怎么争、AI 能不能用"),
    ("89-ask", "career", "提问的艺术", "怎么问才有人愿意答"),
    ("90-search", "career", "信息检索", "搜索语法、判断信息质量"),
    ("95-docs", "career", "文档写作", "README、接口文档、笔记"),
    ("96-team", "career", "团队协作", "Git 协作、代码评审、沟通"),
    ("97-plan", "career", "职业规划", "三年路线、技术栈选择"),
    ("153-comm", "career", "沟通与表达", "先说结论、汇报、拒绝、向上沟通"),
    ("197-presentation", "career", "演讲与答辩", "开场、结构、答不上来怎么办"),
    ("198-interview", "career", "技术面试准备", "必背题、STAR、反问"),
    ("199-certs", "career", "证书到底有没有用", "四问判断法 + 各类证书对照，不劝你考证"),
    ("199-side-project", "career", "做项目与接单", "作品、报价、防骗、交付"),
    ("94-ai-tools", "fun", "AI 工具清单", "能干什么、用在哪、底线"),
    ("98-history", "fun", "计算机简史", "图灵、冯诺依曼、摩尔定律"),
    ("99-opensource", "fun", "开源文化", "协议、贡献、社区"),
    ("101-future", "fun", "未来技术", "云原生、AI、边缘计算"),
    ("26-plan", "study", "30 天备考计划", "两门课，一个月，每天三小时"),
    ("27-method", "study", "学习方法", "卡在「没思路」怎么办"),
    ("196-learning", "study", "高效学习法", "费曼、间隔重复、项目驱动"),
    ("28-glossary", "refd", "计算机术语大全", "硬件到安全，一百多个词"),
    ("ref07-pronounce", "refd", "术语怎么读", "英文术语的中文近似读音，附常见误读"),
    ("ref08-stack", "refd", "技术栈是什么", "前端/后端/数据/部署四层，附你自己的项目为例"),
    ("ref09-english", "refd", "计算机英语核心词表", "200 词 + 50 条报错 + 50 个缩写，查得到就够"),
    ("ref02-ext", "refd", "文件后缀大全", "看到陌生后缀先查这里"),
    ("ref03-convert", "refd", "文件格式转换", "图片/音频/视频/文档怎么转"),
    ("ref04-garbled", "refd", "乱码是怎么来的", "UTF-8/GBK/BOM/CRLF，一眼认出来"),
    ("ref05-wsl-pycharm", "ref", "PyCharm 弹出 WSL 更新提示", "跑 Python 卡在 wsl.exe，附两种修法"),
    ("ref06-pycharm-interpreter", "ref", "PyCharm 解释器怎么选", "venv/Conda/WSL 怎么挑，装错环境怎么修"),
    ("ref10-troubleshoot", "ref", "电脑排错方法论", "症状分类、自启清单、五步排查，附体检脚本"),
    ("29-trouble", "ref", "常见报错速查", "红了先查这里"),
    ("200-guide", "ref", "使用指南与总索引", "按目的找、怎么加内容"),
]

# 术语词典：用于正文 [[术语]] 的悬浮解释
TERMS = {
    "操作系统": "管理硬件和软件的系统软件，比如 Windows、Linux、macOS。",
    "内核": "操作系统的核心，负责调度 CPU、管理内存、驱动硬件。用户看不到它，但一切靠它。",
    "发行版": "基于同一个 Linux 内核，打包出来的不同「版本」，如 Ubuntu、Debian、Fedora。",
    "虚拟机": "用软件模拟出来的另一台电脑，有自己的硬盘和内存，坏了不影响宿主。",
    "宿主机": "你真正的那台电脑（跑虚拟机的那台）。",
    "快照": "把虚拟机某一刻的完整状态冻结，随时可以退回来。",
    "WSL": "Windows Subsystem for Linux，微软做的「在 Windows 里跑 Linux」的机制。",
    "桌面环境": "画出任务栏、菜单、窗口边框的那一层软件，如 XFCE、GNOME、KDE。",
    "终端": "一个只能打字、用命令指挥电脑的窗口。",
    "shell": "终端里解释你命令的那个程序，比如 bash。",
    "命令": "一条指令，格式是「程序名 + 参数」。",
    "参数": "附加在命令后面、告诉程序「怎么做」的东西。",
    "路径": "文件在磁盘上的位置，比如 /home/cs549/。",
    "目录": "文件夹。Linux 里所有东西都从根目录 / 开始。",
    "权限": "谁能读、谁能写、谁能执行某个文件的规则。",
    "root": "Linux 里的最高权限用户（管理员），提示符以 # 结尾。",
    "sudo": "以管理员身份执行「这一条」命令。",
    "进程": "正在运行的程序实例。",
    "端口": "一台机器上区分不同服务的编号，比如 80 是网页、3306 是 MySQL。",
    "服务": "在后台一直运行、等待别人来访问的程序，比如网站服务器。",
    "脚本": "把一串命令写进文件，按顺序执行。",
    "变量": "给一个值起名字，后面用它代替那个值。",
    "函数": "一段可以重复使用的代码，给个输入、还个输出。",
    "循环": "让一段代码重复执行，比如把列表里的每一项都处理一遍。",
    "数组": "一列按顺序排列的数据，JS 里叫数组，Python 里叫列表。",
    "对象": "一组「键 + 值」的数据，比如 {name: '张三', age: 18}。",
    "组件": "前端里可复用的一块界面，比如一个卡片、一个按钮组。",
    "响应式": "数据变了，界面自动跟着变，不用手动改 HTML。",
    "模板": "带占位符的 HTML，Vue 会把占位符替换成真实数据。",
    "路由": "决定「访问哪个地址、显示哪个页面」的规则。",
    "接口": "程序之间说话的方式，通常是一个网址，返回数据。",
    "JSON": "一种数据格式，长得像 JS 的对象，前后端传数据常用。",
    "前端": "用户看得见、点得到的那部分，跑在浏览器里。",
    "后端": "用户看不见的那部分，跑在服务器上，比如数据库操作。",
    "IP 地址": "一台设备在网络里的门牌号，比如 192.168.1.10。",
    "子网掩码": "告诉你「哪几位是网络、哪几位是主机」的一串数字。",
    "网关": "出口，不知道往哪发的数据都先交给它。",
    "路由": "决定数据包往哪里走的规则表。",
    "交换机": "局域网里连接多台设备的盒子，靠 MAC 地址转发数据。",
    "路由器": "连接不同网络的设备，靠 IP 地址转发数据。",
    "VLAN": "把一个物理交换机切成多个逻辑网络，互相隔离。",
    "Trunk": "交换机之间传多个 VLAN 数据的通道。",
    "ACL": "访问控制列表，规定「谁能访问谁」。",
    "NAT": "网络地址转换，让内网多台电脑共用一个公网 IP 上网。",
    "DHCP": "自动给设备分配 IP 地址的服务。",
    "MAC 地址": "网卡的物理地址，出厂就固定，全球唯一。",
    "OSI": "把网络通信分成七层的参考模型，考试必背。",
    "容器": "比虚拟机更轻的隔离方式，共用宿主内核，只打包程序和环境。",
    "镜像": "容器的模板，只读；容器是它跑起来的实例。",
    "数据库": "专门用来存和查数据的软件，比如 MySQL。",
    "SQL": "操作数据库的语言，SELECT / INSERT / UPDATE / DELETE。",
    "版本管理": "记录代码每次改动，能回退、能对比，如 Git。",
}

TERMS.update({
    "哈希": "把任意内容算成一段固定长度字符串，内容变一点就完全不同。",
    "编码": "把字符映射成数字的规则，如 UTF-8、GBK。",
    "虚拟内存": "让每个程序都以为自己独占内存的机制。",
    "缓存": "把常用数据放在更快的地方，换速度。",
    "CDN": "把文件放到离用户最近的服务器上，加快访问。",
    "HTTPS": "加密的 HTTP，靠证书验证服务器身份。",
    "证书": "证明「这个服务器确实是它声称的那个」的电子文件。",
    "DNS": "把域名翻译成 IP 地址的服务。",
    "TCP": "可靠的传输协议，有确认和重传。",
    "UDP": "快速的传输协议，不保证送达。",
    "线程": "进程里真正干活的最小单位，共享同一块内存。",
})


def md_to_html(text: str) -> str:
    lines = text.split("\n")
    out = []
    i = 0
    n = len(lines)
    in_list = None

    def close_list():
        nonlocal in_list
        if in_list:
            out.append(f"</{in_list}>")
            in_list = None

    def inline(s: str) -> str:
        # 转义先做，避免标签被吃
        s = html.escape(s, quote=False)
        # 行内代码
        s = re.sub(r"`([^`]+)`", lambda m: f"<code>{m.group(1)}</code>", s)
        # 粗体
        s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
        # 图片（必须放在链接前面，否则 ![x](y) 会被当成链接）
        s = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)",
                   r'<img class="md-img" src="\2" alt="\1" loading="lazy">', s)
        # 链接
        s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
        # 术语 [[xx]]
        def rep(m):
            key = m.group(1)
            return f'<span class="term" data-term="{key}">{key}</span>'
        s = re.sub(r"\[\[([^\]]+)\]\]", rep, s)
        return s

    while i < n:
        line = lines[i]
        stripped = line.strip()

        # 科目卡片块：::: subjects 下面每行 - [标题](链接) 说明
        if stripped.startswith("::: subjects"):
            close_list()
            i += 1
            cards = []
            while i < n and lines[i].strip() != ":::":
                m = re.match(r"\s*-\s*\[([^\]]+)\]\(([^)]+)\)\s*(.*)", lines[i])
                if m:
                    title, url, desc = m.group(1), m.group(2), m.group(3).strip()
                    cards.append(
                        f'<a class="subj-card" href="{url}">'
                        f'<span class="sc-title">{html.escape(title)}</span>'
                        f'<span class="sc-desc">{html.escape(desc)}</span>'
                        f'<span class="sc-go">开始 →</span></a>')
                i += 1
            i += 1
            out.append('<div class="subj-grid">' + "".join(cards) + "</div>")
            continue

        # 入口卡片块：::: quick 下面每行 - [标题](链接) 说明
        if stripped.startswith("::: quick"):
            close_list()
            i += 1
            cards = []
            while i < n and lines[i].strip() != ":::":
                m = re.match(r"\s*-\s*\[([^\]]+)\]\(([^)]+)\)\s*(.*)", lines[i])
                if m:
                    title, url, desc = m.group(1), m.group(2), m.group(3).strip()
                    label = html.escape(title)
                    if desc:
                        label += ' · ' + html.escape(desc)
                    cards.append(f'<a data-href="{url}">{label}</a>')
                i += 1
            i += 1
            out.append('<div class="quick">' + "".join(cards) + "</div>")
            continue

        # callout
        if stripped.startswith("::: "):
            close_list()
            parts = stripped[4:].split(" ", 1)
            kind = parts[0].strip()
            title = parts[1].strip() if len(parts) > 1 else ""
            i += 1
            buf = []
            while i < n and lines[i].strip() != ":::":
                buf.append(lines[i])
                i += 1
            i += 1
            body = "\n".join(buf)
            body_html = md_to_html(body)
            t = f'<span class="ct">{inline(title)}</span>' if title else ""
            out.append(f'<div class="callout {kind}">{t}{body_html}</div>')
            continue

        # 代码块
        if stripped.startswith("```"):
            close_list()
            i += 1
            buf = []
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            code = html.escape("\n".join(buf))
            out.append(f"<pre><code>{code}</code></pre>")
            continue

        # 表格
        if stripped.startswith("|") and i + 1 < n and re.match(r"^\|[\s\-:|]+\|$", lines[i + 1].strip()):
            close_list()
            header = [c.strip() for c in stripped.strip("|").split("|")]
            i += 2
            rows = []
            while i < n and lines[i].strip().startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            th = "".join(f"<th>{inline(c)}</th>" for c in header)
            trs = "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows)
            out.append(f'<div class="table-wrap"><table><thead><tr>{th}</tr></thead><tbody>{trs}</tbody></table></div>')
            continue

        # 标题
        m = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if m:
            close_list()
            level = len(m.group(1))
            txt = inline(m.group(2))
            anchor = re.sub(r"[^\w\u4e00-\u9fa5]+", "-", m.group(2)).strip("-").lower()
            if level == 1:
                out.append(f'<h1 id="{anchor}">{txt}</h1>')
            elif level == 3:
                # 问题条目：### 11 · xxx  →  id="q-11"（稳定、好记、能直接搜）
                mq = re.match(r"^(\d+)\s*·", m.group(2))
                qid = f"q-{int(mq.group(1))}" if mq else anchor
                out.append(f'<h3 id="{qid}">{txt}</h3>')
            else:
                out.append(f'<h{level} id="{anchor}">{txt}</h{level}>')
            i += 1
            continue

        # 分割线
        if stripped in ("---", "***"):
            close_list()
            out.append("<hr>")
            i += 1
            continue

        # 引用（当作导语）
        if stripped.startswith("> "):
            close_list()
            out.append(f'<p class="lead">{inline(stripped[2:])}</p>')
            i += 1
            continue

        # 无序列表
        if re.match(r"^[-*]\s+", stripped):
            if in_list != "ul":
                close_list()
                out.append("<ul>")
                in_list = "ul"
            out.append(f"<li>{inline(stripped[2:].strip())}</li>")
            i += 1
            continue

        # 有序列表
        m = re.match(r"^\d+\.\s+(.*)$", stripped)
        if m:
            if in_list != "ol":
                close_list()
                out.append("<ol>")
                in_list = "ol"
            out.append(f"<li>{inline(m.group(1))}</li>")
            i += 1
            continue

        # 空行
        if not stripped:
            close_list()
            i += 1
            continue

        # 普通段落
        m_img = re.match(r"^!\[([^\]]*)\]\(([^)]+)\)$", stripped)
        if m_img:
            close_list()
            alt, src = m_img.group(1), m_img.group(2)
            out.append(
                f'<figure class="fig"><img src="{src}" alt="{html.escape(alt)}" loading="lazy">'
                f'<figcaption>{inline(alt)}</figcaption></figure>'
            )
            i += 1
            continue

        close_list()
        out.append(f"<p>{inline(stripped)}</p>")
        i += 1

    close_list()
    return "\n".join(out)


def build_nav(active_id: str, depth: str) -> str:
    parts = []
    for _dkey, dtitle, bigs in CATALOG:
        block = []
        for _bigid, _bigname, _icon, _desc, gids in bigs:
            for gid in gids:
                items = [p for p in PAGES if p[1] == gid]
                if not items:
                    continue
                gname = dict(GROUPS).get(gid, gid)
                links = []
                for pid, _, title, _s in items:
                    cls = "nav-link active" if pid == active_id else "nav-link"
                    links.append(f'<a class="{cls}" href="{depth}pages/{pid}.html">{title}</a>')
                tag = '<span class="g-tag">课程</span>' if gid in COURSE_GROUPS else ''
                block.append(
                    f'<div class="nav-group"><div class="g-title"><span class="dot"></span>{gname}{tag}'
                    f'<span class="g-count">{len(items)}</span></div>{"".join(links)}</div>'
                )
        if block:
            parts.append(f'<div class="nav-domain">{dtitle}</div>' + "".join(block))
    return "\n".join(parts)


TEMPLATE = """<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#dd7a4e">
<meta name="description" content="{summary}">
<link rel="manifest" href="{depth}manifest.webmanifest">
<link rel="icon" href="{depth}assets/img/icon.svg">
<title>{title} · 拾页知识库</title>
<link rel="stylesheet" href="{depth}assets/style.css">
<link rel="stylesheet" href="{depth}assets/theme.css">
</head>
<body>
<div id="top"></div>
<div class="progress" id="progress"></div>
<div class="overlay" id="overlay"></div>
<div class="layout">
  <aside class="sidebar" id="sidebar">
    <a class="brand" href="{depth}index.html">
      <span class="logo">学</span>
      <span class="brand-txt"><span class="t">拾页知识库</span><span class="s">计算机 · 生活 · 随手查</span></span>
    </a>
    <a class="nav-link nav-cat" href="{depth}nav.html">🗂 分类导航</a>
    {nav}
  </aside>

  <main class="main">
    <div class="wrap">
      <div class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn" title="菜单">☰</button>
        <div class="crumb">{crumb}</div>
        <div class="search-box">
          <span class="mag">⌕</span>
          <input id="searchInput" type="text" placeholder="搜索知识点…" autocomplete="off">
          <kbd>/</kbd>
          <div class="results" id="searchResults"></div>
        </div>
        <button class="icon-btn" id="themeBtn" title="切换主题">◐</button>
      </div>

      <article>
{content}
      </article>

      {pager}
      <footer class="foot">
        <a class="to-top-link" href="#top">↑ 回到顶部</a>
        <span class="foot-note">双击 index.html 即可离线打开 · 手机可添加到主屏幕</span>
      </footer>
    </div>
  </main>
</div>

<div class="tip-pop" id="tipPop"></div>
<button id="askBtn" title="问一问（本地 AI，离线）">🤖<span>问一问</span></button>
<div id="askPanel">
  <div class="ap-head"><b>问一问</b><span>本地模型 · 只答知识库内容</span>
    <button id="askClose" title="关闭">×</button></div>
  <div class="ap-log" id="askLog">
    <div class="ap-hint">比如：U 盘插上没反应怎么办？<br>.exe 是什么？风扇很吵？</div>
  </div>
  <div class="ap-input">
    <input id="askInput" placeholder="问点什么…" autocomplete="off">
    <button id="askSend">问</button>
  </div>
</div>

<script src="{depth}assets/terms.js"></script>
<script src="{depth}assets/search-index.js"></script>
<script src="{depth}assets/app.js"></script>
<script src="{depth}assets/demos.js"></script>
</body>
</html>
"""


# 哪些知识页挂了练习：页面 id → (练习文件, 按钮文案)
EXERCISES = {
    "41-html-css": ("练习/play.html?subject=html", "HTML 与 CSS：20 道题，由易到难"),
    "11-web-basic": ("练习/play.html?subject=html", "HTML 与 CSS：20 道题，由易到难"),
    "42-js": ("练习/play.html?subject=js", "JavaScript：20 道题，由易到难"),
    "12-vue": ("练习/play.html?subject=vue", "Vue 3：20 道题，由易到难"),
    "vue04-vue": ("练习/play.html?subject=vue&group=vue04", "本课课后练习"),
    "py02-types": ("练习/play.html?subject=py&group=py02", "本课课后练习"),
    "py03-flow": ("练习/play.html?subject=py&group=py03", "本课课后练习"),
    "py04-function": ("练习/play.html?subject=py&group=py04", "本课课后练习"),
    "py05-container": ("练习/play.html?subject=py&group=py05", "本课课后练习"),
    "py06-file": ("练习/play.html?subject=py&group=py06", "本课课后练习"),
    "py07-oop": ("练习/play.html?subject=py&group=py07", "本课课后练习"),
    "py08-module": ("练习/play.html?subject=py&group=py08", "本课课后练习"),
    "py09-project": ("练习/play.html?subject=py&group=py09", "本课课后练习"),
    "155-python-basic": ("练习/play.html?subject=py", "Python：20 道题，由易到难"),
    "py01-setup": ("练习/play.html?subject=py&group=py01", "本课课后练习"),
    "linux03-commands": ("练习/play.html?subject=linux&group=linux03", "本课课后练习"),
    "06-terminal": ("练习/play.html?subject=linux", "Linux 命令：20 道题"),
    "17-network": ("练习/play.html?subject=net", "网络基础：20 道题"),
    "115-subnet": ("练习/play.html?subject=net", "网络基础：20 道题"),
    "git02-history": ("练习/play.html?subject=py&group=git02", "本课课后练习"),
    "git03-branch": ("练习/play.html?subject=py&group=git03", "本课课后练习"),
    "git04-remote": ("练习/play.html?subject=py&group=git04", "本课课后练习"),
    "git05-workflow": ("练习/play.html?subject=py&group=git05", "本课课后练习"),
    "git01-basic": ("练习/play.html?subject=py&group=git01", "本课课后练习"),
    "db02-query": ("练习/play.html?subject=db&group=db02", "本课课后练习"),
    "db00-track": ("练习/play.html?subject=db", "整科练习"),
    "kali03-info": ("练习/play.html?subject=kali", "Kali：20 道题"),
    "kali00-track": ("练习/play.html?subject=kali", "Kali：20 道题"),
    "157-python-crawler": ("练习/play.html?subject=crawl", "爬虫：20 道题"),
    "04-vm": ("练习/vm-01.html", "虚拟机：用命令查出开放的端口"),
    "db01-basic": ("练习/play.html?subject=db&group=db01", "本课课后练习"),
    "db03-change": ("练习/play.html?subject=db&group=db03", "本课课后练习"),
    "db04-design": ("练习/play.html?subject=db&group=db04", "本课课后练习"),
    "db05-python": ("练习/play.html?subject=db&group=db05", "本课课后练习"),
    "git00-track": ("练习/play.html?subject=py", "整科练习"),
    "linux00-track": ("练习/play.html?subject=py", "整科练习"),
    "linux01-intro": ("练习/play.html?subject=linux&group=linux01", "本课课后练习"),
    "linux02-files": ("练习/play.html?subject=linux&group=linux02", "本课课后练习"),
    "linux04-permission": ("练习/play.html?subject=linux&group=linux04", "本课课后练习"),
    "linux05-software": ("练习/play.html?subject=linux&group=linux05", "本课课后练习"),
    "linux06-process": ("练习/play.html?subject=linux&group=linux06", "本课课后练习"),
    "linux07-network": ("练习/play.html?subject=linux&group=linux07", "本课课后练习"),
    "linux08-deploy": ("练习/play.html?subject=linux", "整科练习"),
    "py00-track": ("练习/play.html?subject=py", "整科练习"),
    "vue00-track": ("练习/play.html?subject=py", "整科练习"),
    "vue01-html": ("练习/play.html?subject=vue&group=vue01", "本课课后练习"),
    "vue02-css": ("练习/play.html?subject=vue&group=vue02", "本课课后练习"),
    "vue03-js": ("练习/play.html?subject=vue&group=vue03", "本课课后练习"),
    "vue05-template": ("练习/play.html?subject=vue&group=vue05", "本课课后练习"),
    "vue06-event": ("练习/play.html?subject=vue&group=vue06", "本课课后练习"),
    "vue07-component": ("练习/play.html?subject=vue&group=vue07", "本课课后练习"),
    "vue08-router": ("练习/play.html?subject=vue&group=vue08", "本课课后练习"),
    "vue09-request": ("练习/play.html?subject=vue&group=vue09", "本课课后练习"),
    "vue10-project": ("练习/play.html?subject=vue", "整科练习"),
}


def build():
    PAGES_DIR.mkdir(parents=True, exist_ok=True)
    search_items = []
    entry_items = []

    for idx, (pid, gid, title, summary) in enumerate(PAGES):
        md_file = CONTENT / f"{pid}.md"
        if not md_file.exists():
            print("!! 缺少内容:", md_file.name)
            continue
        body = md_to_html(md_file.read_text(encoding="utf-8"))

        # 面包屑
        gname = dict(GROUPS).get(gid, "")
        crumb = f'<a href="../index.html">首页</a> / {gname} / <b>{title}</b>'

        # 上下页
        prev_p = PAGES[idx - 1] if idx > 0 else None
        next_p = PAGES[idx + 1] if idx < len(PAGES) - 1 else None
        pager = '<div class="pager">'
        if prev_p:
            pager += f'<a href="{prev_p[0]}.html"><span class="dir">← 上一篇</span><span class="ttl">{prev_p[2]}</span></a>'
        if next_p:
            pager += f'<a class="next" href="{next_p[0]}.html"><span class="dir">下一篇 →</span><span class="ttl">{next_p[2]}</span></a>'
        pager += "</div>"

        # 有练习的页面：文末加「做题练练」按钮 + 弹出面板
        if pid in EXERCISES:
            ex_file, ex_label = EXERCISES[pid]
            body += f'''
<div class="practice-cta">
  <div class="pc-txt"><b>✍️ 练一练</b><span>{ex_label}</span></div>
  <button class="pc-btn" data-ex="../{ex_file}">开始做题 →</button>
</div>
<div id="practicePanel" class="practice-panel">
  <div class="pp-head"><b>练一练</b><span>{ex_label}</span>
    <button id="ppClose" title="关闭">×</button></div>
  <iframe id="ppFrame" title="练习"></iframe>
</div>
'''

        html_out = TEMPLATE.format(
            title=title,
            summary=summary,
            depth="../",
            nav=build_nav(pid, "../"),
            crumb=crumb,
            content=body,
            pager=pager,
        )
        (PAGES_DIR / f"{pid}.html").write_text(html_out, encoding="utf-8")

        # 搜索索引：标题 + 摘要 + 正文纯文本
        plain = re.sub(r"[#*`>|\-]", " ", md_file.read_text(encoding="utf-8"))
        plain = re.sub(r"\s+", " ", plain)[:600]
        search_items.append({
            "t": title,
            "s": f"{gname} · {summary}",
            "u": f"pages/{pid}.html",
            "k": plain,
        })

        # 抽条目：### 11 · U 盘插上没反应
        raw_md = md_file.read_text(encoding="utf-8")
        for mq in re.finditer(r"^### (\d+)\s*·\s*(.+)$", raw_md, re.M):
            qn, qtitle = mq.group(1), mq.group(2).strip()
            seg_start = mq.end()
            nxt = raw_md.find("\n### ", seg_start)
            seg = raw_md[seg_start: nxt if nxt != -1 else len(raw_md)]
            sym = re.search(r"\*\*(?:症状|情况)\*\*[:：]\s*(.+)", seg)
            kws = " ".join([
                qtitle,
                sym.group(1) if sym else "",
                re.sub(r"[#*`>|\[\]()（）]", " ", seg)[:500],
            ])
            entry_items.append({
                "t": qtitle,
                "n": qn,
                "pg": title,
                "s": gname,
                "u": f"pages/{pid}.html#q-{qn}",
                "k": re.sub(r"\s+", " ", kws).strip(),
            })
        print("  page:", pid, "->", title)

    # 首页
    cards = []
    for gid, gname in GROUPS:
        items = [p for p in PAGES if p[1] == gid]
        if not items:
            continue
        items_html = "".join(
            f'<a class="card" href="pages/{p[0]}.html"><h3>{p[2]}</h3><p>{p[3]}</p></a>'
            for p in items
        )
        _tag = '<span class="kind is-course">课程</span>' if gid in COURSE_GROUPS else ''
        cards.append(
            f'<div class="section-title">{gname}{_tag}</div>'
            f'<div class="cards">{items_html}</div>'
        )

    index_html = f"""<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="#dd7a4e">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="assets/img/icon.svg">
<title>拾页知识库 · 计算机 · 生活 · 随手查</title>
<link rel="stylesheet" href="assets/style.css">
<link rel="stylesheet" href="assets/theme.css">
</head>
<body>
<div class="overlay" id="overlay"></div>
<div class="layout">
  <aside class="sidebar" id="sidebar">
    <a class="brand" href="index.html" style="text-decoration:none">
      <span class="logo">学</span>
      <span>
        <span class="t">拾页知识库</span>
        <span class="s">计算机 · 生活 · 随手查</span>
      </span>
    </a>
    <a class="nav-link nav-cat" href="nav.html">🗂 分类导航</a>
    {build_nav("", "")}
    <div style="padding:18px 12px;color:var(--muted);font-size:12px;line-height:1.7">
      共 {len(PAGES)} 个知识点<br>双击 index.html 即可打开
    </div>
  </aside>

  <main class="main">
    <div class="wrap">
      <div class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn" title="菜单">☰</button>
        <div class="crumb">首页</div>
        <div class="search-box">
          <span class="mag">⌕</span>
          <input id="searchInput" type="text" placeholder="搜索知识点…" autocomplete="off">
          <kbd>/</kbd>
          <div class="results" id="searchResults"></div>
        </div>
        <button class="icon-btn" id="themeBtn" title="切换主题">◐</button>
      </div>

      <div class="hero">
        <h1>计算机与生活，随手可查</h1>
        <p>331 个知识点，分「计算机」和「生活」两大部分——急救、看病、心理、理财、居家，遇到问题先来这里翻一翻。</p>
        <div class="meta">
          <span class="pill">{len(PAGES)} 个知识点</span>
          <span class="pill">面向零基础</span>
          <span class="pill">术语随点随看</span>
          <span class="pill">可离线打开</span>
          <a href="#" id="randomBtn" class="pill pill-random">🎲 随便看看</a>
        </div>
      </div>

      <div class="quick">
        <span class="quick-label">常用入口</span>
        <a href="pages/ref03-convert.html">🔄 格式转换</a>
        <a href="pages/ref02-ext.html">📄 文件后缀</a>
        <a href="pages/28-glossary.html">📖 术语表</a>
        <a href="pages/29-trouble.html">🚨 报错速查</a>
        <a href="pages/pcq00-track.html">🩺 电脑故障</a>
        <a href="pages/lifeq00-track.html">🆘 生活问题</a>
      </div>

      {"".join(cards)}
    </div>
  </main>
</div>

<div class="tip-pop" id="tipPop"></div>
<button id="askBtn" title="问一问（本地 AI，离线）">🤖<span>问一问</span></button>
<div id="askPanel">
  <div class="ap-head"><b>问一问</b><span>本地模型 · 只答知识库内容</span>
    <button id="askClose" title="关闭">×</button></div>
  <div class="ap-log" id="askLog">
    <div class="ap-hint">比如：U 盘插上没反应怎么办？<br>.exe 是什么？风扇很吵？</div>
  </div>
  <div class="ap-input">
    <input id="askInput" placeholder="问点什么…" autocomplete="off">
    <button id="askSend">问</button>
  </div>
</div>

<script src="assets/terms.js"></script>
<script src="assets/search-index.js"></script>
<script src="assets/app.js"></script>
<script src="assets/demos.js"></script>
</body>
</html>
"""
    (BASE / "index.html").write_text(index_html, encoding="utf-8")

    # 术语词典 & 搜索索引
    (ASSETS / "terms.js").write_text(
        "window.TERMS = " + __import__("json").dumps(TERMS, ensure_ascii=False, indent=1) + ";\n",
        encoding="utf-8",
    )
    SYNONYMS = {
        "开不了机": ["开机", "没反应", "黑屏", "无法启动", "电源", "bootable"],
        "蓝屏": ["蓝屏", "bsod", "重启"],
        "卡": ["卡顿", "变慢", "无响应", "延迟", "掉帧"],
        "慢": ["变慢", "卡顿", "延迟", "提速"],
        "上不了网": ["网络", "断网", "连不上", "dns", "网关"],
        "断网": ["上不了网", "网络", "时断时续", "连不上"],
        "u盘": ["u盘", "usb", "移动硬盘", "闪存"],
        "移动硬盘": ["硬盘", "u盘", "外接"],
        "不认": ["无法识别", "不显示", "没反应", "不能识别"],
        "没声音": ["声音", "音频", "音响", "麦克风"],
        "发热": ["发烫", "温度", "风扇", "过热"],
        "风扇响": ["风扇", "噪音", "异响", "发热"],
        "电池": ["电池", "续航", "充电", "不耐用"],
        "充电": ["充电", "电池", "接口", "电源"],
        "删不掉": ["占用", "删除", "权限", "文件"],
        "丢失": ["丢", "误删", "恢复", "备份"],
        "恢复": ["恢复", "找回", "备份", "误删"],
        "病毒": ["病毒", "木马", "杀毒", "勒索", "弹窗"],
        "弹出广告": ["弹窗", "广告", "病毒", "劫持"],
        "改格式": ["格式", "转换", "转码"],
        "转格式": ["格式", "转换", "转码", "ffmpeg"],
        "图片转换": ["格式", "图片", "jpg", "png", "webp"],
        "音频转换": ["格式", "音频", "mp3", "flac", "ffmpeg"],
        "视频转换": ["格式", "视频", "mp4", "ffmpeg", "handbrake"],
        "pdf转word": ["pdf", "word", "文档转换"],
        "后缀": ["后缀", "扩展名", "格式", "文件类型"],
        "术语": ["术语", "名词", "解释", "是什么"],
        "发烧": ["发烧", "体温", "退烧"],
        "烫伤": ["烫伤", "烧伤", "冷水"],
        "漏水": ["漏水", "水管", "渗水"],
        "跳闸": ["跳闸", "断电", "空开"],
        "诈骗": ["诈骗", "骗", "转账", "电话"],
        "维权": ["维权", "投诉", "12315", "退"],
        "丢东西": ["丢", "丢失", "找回", "报案"],
    }
    payload = {
        "pages": search_items,
        "entries": entry_items,
        "syn": SYNONYMS,
    }
    (ASSETS / "search-index.js").write_text(
        "window.SEARCH_INDEX = " + __import__("json").dumps(payload, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )

    print(f"\n完成：{len(PAGES)} 页 + 首页")
    print("入口：", BASE / "index.html")


if __name__ == "__main__":
    build()
