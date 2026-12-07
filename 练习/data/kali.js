window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['kali'] = {
 "title": "虚拟机与 Kali",
 "sub": "20 题 · 扫描 / 判读 / 合规 / 流程",
 "items": [
  {
   "id": "kal-01",
   "lv": 1,
   "type": "choice",
   "title": "Kali 是什么",
   "options": [
    "预装了大量安全测试工具的 Linux 发行版",
    "一种病毒",
    "一个防火墙品牌",
    "Windows 的杀毒软件"
   ],
   "correct": 0,
   "task": "Kali Linux 是什么？",
   "explain": "Kali 基于 Debian，预装了 nmap、Metasploit、Burp 等工具。它是工具箱，不是「黑客系统」。",
   "hints": [
    {
     "t": "第 1 层 · 它是发行版",
     "where": "基于 Debian",
     "why": "和 Ubuntu 是亲戚。"
    },
    {
     "t": "第 2 层 · 它的价值",
     "where": "工具都装好了",
     "why": "省去一个个装的时间。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "工具不等于能力，更不等于授权。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想「装了工具就能打吗」",
     "why": "不能。工具只是执行手段，判断目标、选择方法、解读结果才是能力。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "Kali 不适合日常使用",
     "why": "它默认权限宽松、服务多，当主力系统反而更不安全；放虚拟机里用最合适。"
    }
   ],
   "terms": [
    {
     "cn": "发行版",
     "en": "distribution",
     "what": "基于内核打包的系统。",
     "use": "Kali 是其一"
    },
    {
     "cn": "工具箱",
     "en": "toolset",
     "what": "预装的一批工具。",
     "use": "省安装时间"
    },
    {
     "cn": "渗透测试",
     "en": "pentest",
     "what": "授权下的安全测试。",
     "use": "Kali 的主场"
    }
   ],
   "topic": "认识 Kali",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "kal-02",
   "lv": 1,
   "type": "fill",
   "title": "扫自己",
   "task": "用 nmap 扫描本机（127.0.0.1）开放的端口和服务版本，命令怎么写？",
   "answer": [
    "nmap -sv 127.0.0.1",
    "nmap -sV 127.0.0.1",
    "nmap -sv localhost"
   ],
   "explain": "-sV 探测服务版本；不加就是只扫端口。",
   "tip": "答案是 `nmap -sV 127.0.0.1`。",
   "hints": [
    {
     "t": "第 1 层 · 基本命令",
     "where": "nmap 目标",
     "why": "最基础就是扫端口。"
    },
    {
     "t": "第 2 层 · 版本探测",
     "where": "-sV",
     "why": "大写 V，探服务版本。"
    },
    {
     "t": "第 3 层 · 为什么要版本",
     "where": "有版本才能查漏洞",
     "why": "否则只知道开了端口。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出里的端口列表",
     "why": "应看到本机监听的服务（如 22）。如果全 filtered，说明防火墙在拦。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "扫本机也可能被防火墙挡",
     "why": "本机防火墙同样会过滤；用 ss -tlnp 交叉验证更可靠。"
    }
   ],
   "terms": [
    {
     "cn": "端口扫描",
     "en": "nmap",
     "what": "探测开放端口和服务。",
     "use": "信息收集"
    },
    {
     "cn": "版本探测",
     "en": "-sV",
     "what": "识别服务名和版本。",
     "use": "查漏洞前提"
    },
    {
     "cn": "本机",
     "en": "127.0.0.1",
     "what": "永远指自己。",
     "use": "合法练手"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-03",
   "lv": 2,
   "type": "choice",
   "title": "open 和 filtered",
   "options": [
    "open 表示有服务应答；filtered 表示被防火墙拦了，看不出有没有服务",
    "两者一样",
    "filtered 表示服务正常",
    "open 表示端口关闭"
   ],
   "correct": 0,
   "task": "nmap 结果里 open 和 filtered 的区别是？",
   "explain": "open 有服务应答；closed 主机在但没服务；filtered 是被过滤（防火墙丢包），无法判断。",
   "hints": [
    {
     "t": "第 1 层 · 有没有回应",
     "where": "open 有回应",
     "why": "filtered 是没回应。"
    },
    {
     "t": "第 2 层 · 三种状态",
     "where": "open / closed / filtered",
     "why": "closed 是明确拒绝，filtered 是没消息。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "filtered 不代表安全，可能后面藏着服务。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "换端口再扫一次",
     "why": "同一台机器，开放的端口显示 open，被过滤的显示 filtered——对比就很清楚。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "filtered 不是「安全」",
     "why": "它只是没给你回应；服务可能藏在防火墙后面，需要别的探测方式。"
    }
   ],
   "terms": [
    {
     "cn": "开放",
     "en": "open",
     "what": "有服务在监听。",
     "use": "重点关注"
    },
    {
     "cn": "过滤",
     "en": "filtered",
     "what": "被防火墙拦截。",
     "use": "无法判断"
    },
    {
     "cn": "关闭",
     "en": "closed",
     "what": "端口没有服务。",
     "use": "主机在线"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-04",
   "lv": 2,
   "type": "fill",
   "title": "看本机监听端口",
   "task": "在 Kali 里查看哪些进程在监听端口（需要 root），命令是什么？",
   "answer": [
    "ss -tlnp",
    "sudo ss -tlnp",
    "netstat -tlnp"
   ],
   "explain": "-t TCP、-l 监听、-n 数字端口、-p 显示进程。",
   "tip": "答案是 `sudo ss -tlnp`。",
   "hints": [
    {
     "t": "第 1 层 · ss",
     "where": "ss 是新版工具",
     "why": "替代 netstat。"
    },
    {
     "t": "第 2 层 · 四个参数",
     "where": "t l n p",
     "why": "TCP/监听/数字/进程。"
    },
    {
     "t": "第 3 层 · 要 root",
     "where": "sudo",
     "why": "看进程需要权限。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "和 nmap 结果对照",
     "why": "ss 看到的监听端口，应该和 nmap 扫出来的 open 端口一致；不一致说明有防火墙。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "不看进程就下结论",
     "why": "端口开着不代表服务正常；-p 能看到是哪个进程，才能判断是什么服务。"
    }
   ],
   "terms": [
    {
     "cn": "套接字统计",
     "en": "ss",
     "what": "查看网络连接和监听。",
     "use": "查端口"
    },
    {
     "cn": "监听",
     "en": "-l",
     "what": "只看 LISTEN 状态。",
     "use": "找服务"
    },
    {
     "cn": "进程",
     "en": "-p",
     "what": "显示占用端口的进程。",
     "use": "要 root"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-05",
   "lv": 2,
   "type": "choice",
   "title": "五件套是什么",
   "options": [
    "ss、nmap、curl、whatweb、searchsploit",
    "Word、Excel、PPT、PDF、TXT",
    "ls、cd、pwd、cat、grep",
    "Photoshop、Illustrator、Figma、Sketch、Blender"
   ],
   "correct": 0,
   "task": "我们说的「信息收集五件套」是哪五个？",
   "explain": "先用 ss 看本机、nmap 从外部扫、curl 取响应头、whatweb 认技术栈、searchsploit 查漏洞。",
   "hints": [
    {
     "t": "第 1 层 · 顺序",
     "where": "先看自己，再看别人",
     "why": "ss → nmap。"
    },
    {
     "t": "第 2 层 · 拿到网页之后",
     "where": "curl 和 whatweb",
     "why": "一个看响应，一个认技术栈。"
    },
    {
     "t": "第 3 层 · 最后一步",
     "where": "searchsploit 查版本",
     "why": "有版本才能查漏洞。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "按顺序念一遍",
     "why": "ss（本机）→ nmap（外部）→ curl（响应）→ whatweb（技术栈）→ searchsploit（漏洞）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别跳过信息收集",
     "why": "直接上漏洞利用工具，成功率极低；先把目标摸清楚才是正路。"
    }
   ],
   "terms": [
    {
     "cn": "信息收集",
     "en": "recon",
     "what": "摸清目标情况。",
     "use": "第一步"
    },
    {
     "cn": "技术栈",
     "en": "tech stack",
     "what": "网站用的框架/服务器。",
     "use": "whatweb 识别"
    },
    {
     "cn": "漏洞库",
     "en": "Exploit-DB",
     "what": "公开漏洞与利用脚本。",
     "use": "searchsploit 查"
    }
   ],
   "topic": "认识 Kali",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "kal-06",
   "lv": 3,
   "type": "fill",
   "title": "查漏洞",
   "task": "nmap 发现目标跑 nginx 1.24.0，用 searchsploit 查它有没有公开漏洞，命令怎么写？",
   "answer": [
    "searchsploit nginx 1.24",
    "searchsploit nginx 1.24.0"
   ],
   "explain": "searchsploit 用关键词匹配本地漏洞库，版本号越精确越准。",
   "tip": "答案是 `searchsploit nginx 1.24`。",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "searchsploit 关键词",
     "why": "空格分隔多个词。"
    },
    {
     "t": "第 2 层 · 拿链接",
     "where": "-w",
     "why": "显示 Exploit-DB 网页地址。"
    },
    {
     "t": "第 3 层 · 下载利用脚本",
     "where": "-m 编号",
     "why": "复制到当前目录研究。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看搜到的条数和年份",
     "why": "有结果不代表可利用；要看版本是否精确匹配、利用条件是否满足。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "版本号要精确",
     "why": "搜 nginx 会出来一大堆无关结果；带上主次版本（1.24）才准。"
    }
   ],
   "terms": [
    {
     "cn": "漏洞搜索",
     "en": "searchsploit",
     "what": "查本地漏洞库。",
     "use": "按版本查"
    },
    {
     "cn": "Exploit-DB",
     "en": "漏洞库",
     "what": "公开漏洞与 PoC。",
     "use": "-w 看链接"
    },
    {
     "cn": "PoC",
     "en": "proof of concept",
     "what": "验证漏洞的脚本。",
     "use": "先在靶场试"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-07",
   "lv": 3,
   "type": "choice",
   "title": "合法边界",
   "options": [
    "只在自己虚拟机、靶场或书面授权的目标上测试",
    "只要不破坏就能扫任何网站",
    "扫一下不算测试",
    "朋友同意就行（没有书面）"
   ],
   "correct": 0,
   "task": "什么情况下使用 Kali 的工具是合法的？",
   "explain": "核心是「授权」：自己的靶场、CTF、漏洞赏金、书面授权的渗透测试。未授权扫描也可能违法。",
   "hints": [
    {
     "t": "第 1 层 · 判断标准",
     "where": "对方同意了吗",
     "why": "不是「有没有破坏」。"
    },
    {
     "t": "第 2 层 · 合法场景",
     "where": "靶场/CTF/授权测试",
     "why": "这三种可以放心练。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**技术没有颜色，用的人才有。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "三问自检",
     "why": "目标是我的吗？有书面授权吗？会影响别人吗？——三个都过才动手。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "口头同意不算数",
     "why": "朋友说「随便扫」也可能出事；正规测试一定有范围、时间和签字。"
    }
   ],
   "terms": [
    {
     "cn": "授权",
     "en": "authorization",
     "what": "明确许可的测试范围。",
     "use": "合法前提"
    },
    {
     "cn": "靶场",
     "en": "lab",
     "what": "专门给你打的练习环境。",
     "use": "DVWA 等"
    },
    {
     "cn": "CTF",
     "en": "夺旗赛",
     "what": "比赛形式的靶场。",
     "use": "合法练手"
    }
   ],
   "topic": "合规边界",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "kal-08",
   "lv": 3,
   "type": "fill",
   "title": "看服务响应头",
   "task": "用 curl 只看 http://127.0.0.1:8080 的响应头，命令怎么写？",
   "answer": [
    "curl -i http://127.0.0.1:8080",
    "curl -I http://127.0.0.1:8080",
    "curl -i -s http://127.0.0.1:8080"
   ],
   "explain": "-I 只请求头，-i 显示响应头加正文；能看出 Server、Content-Type 等。",
   "tip": "答案是 `curl -I http://127.0.0.1:8080`。",
   "hints": [
    {
     "t": "第 1 层 · 大小写不同",
     "where": "-I 只要头，-i 头+正文",
     "why": "别写错。"
    },
    {
     "t": "第 2 层 · 看什么",
     "where": "Server / Content-Type",
     "why": "能推测服务类型。"
    },
    {
     "t": "第 3 层 · 加 -v",
     "where": "-v 看完整请求过程",
     "why": "排查协议问题很有用。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比 -I 和 -i",
     "why": "-I 只返回头（没有正文），-i 头加正文；一眼就能看出区别。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "大写 I 和小写 i",
     "why": "写反了效果完全不同；curl 的参数区分大小写。"
    }
   ],
   "terms": [
    {
     "cn": "响应头",
     "en": "-I",
     "what": "只取 HTTP 头。",
     "use": "看服务器信息"
    },
    {
     "cn": "包含正文",
     "en": "-i",
     "what": "头加内容。",
     "use": "想看页面"
    },
    {
     "cn": "服务器字段",
     "en": "Server",
     "what": "服务器软件和版本。",
     "use": "指纹识别"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-09",
   "lv": 4,
   "type": "choice",
   "title": "为什么用虚拟机",
   "options": [
    "隔离风险：扫描/恶意样本都在虚拟机里跑，坏了删掉重来",
    "虚拟机更快",
    "虚拟机更安全上网",
    "虚拟机不需要授权"
   ],
   "correct": 0,
   "task": "练安全工具为什么推荐放虚拟机？",
   "explain": "虚拟机可快照、可回滚、与真机隔离；测恶意样本时断网也不会伤到主机。",
   "hints": [
    {
     "t": "第 1 层 · 隔离",
     "where": "坏了不影响真机",
     "why": "快照一键回滚。"
    },
    {
     "t": "第 2 层 · 测样本",
     "where": "断网跑",
     "why": "避免外传或感染局域网。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "虚拟机把「犯错」变成可撤销操作。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "拍个快照试试",
     "why": "在虚拟机里乱改一通，恢复快照就回到干净状态——这就是虚拟机的价值。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "网络模式选错",
     "why": "测恶意样本要用「仅主机」或断网，别用桥接，否则可能影响整个局域网。"
    }
   ],
   "terms": [
    {
     "cn": "虚拟机",
     "en": "VM",
     "what": "软件模拟的一台电脑。",
     "use": "隔离风险"
    },
    {
     "cn": "快照",
     "en": "snapshot",
     "what": "某个时刻的系统状态。",
     "use": "一键回滚"
    },
    {
     "cn": "隔离",
     "en": "isolation",
     "what": "与主机互不影响。",
     "use": "安全练习前提"
    }
   ],
   "topic": "认识 Kali",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "kal-10",
   "lv": 4,
   "type": "fill",
   "title": "识别网站技术栈",
   "task": "用 whatweb 识别 http://127.0.0.1:8080 用的什么服务器/框架，命令怎么写？",
   "answer": [
    "whatweb http://127.0.0.1:8080",
    "whatweb -v http://127.0.0.1:8080"
   ],
   "explain": "whatweb 会输出 CMS、框架、服务器、语言等信息，-v 更详细。",
   "tip": "答案是 `whatweb http://127.0.0.1:8080`。",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "whatweb URL",
     "why": "默认简洁输出。"
    },
    {
     "t": "第 2 层 · 详细模式",
     "where": "-v",
     "why": "显示更多插件匹配结果。"
    },
    {
     "t": "第 3 层 · 用途",
     "where": "决定下一步查什么漏洞",
     "why": "比如识别出 WordPress 就去查插件漏洞。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出里的关键词",
     "why": "能识别出服务器（nginx/Apache）、语言（PHP）、框架（WordPress）就有了下一步方向。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "识别结果可能不准",
     "why": "对方可以伪装 Server 头；把它当线索而不是结论。"
    }
   ],
   "terms": [
    {
     "cn": "技术栈识别",
     "en": "whatweb",
     "what": "识别网站用的技术。",
     "use": "决定攻击面"
    },
    {
     "cn": "指纹",
     "en": "fingerprint",
     "what": "能标识系统的特征。",
     "use": "whatweb 的输出"
    },
    {
     "cn": "详细模式",
     "en": "-v",
     "what": "更多信息。",
     "use": "深入分析"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-11",
   "lv": 3,
   "type": "choice",
   "title": "nmap -p- 是什么",
   "options": [
    "扫描全部 65535 个端口（慢但全）",
    "只扫 80 端口",
    "扫 100 个端口",
    "扫端口前 1024 个"
   ],
   "correct": 0,
   "task": "nmap 参数 -p- 是什么意思？",
   "explain": "-p- 表示全端口 1-65535；-p 80,443 扫指定端口；-p 1-1024 是范围。",
   "hints": [
    {
     "t": "第 1 层 · 数字范围",
     "where": "1-65535",
     "why": "TCP 端口一共这么多。"
    },
    {
     "t": "第 2 层 · 默认行为",
     "where": "nmap 默认只扫常用 1000 个",
     "why": "所以会漏掉非常用端口。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "全端口慢，但必要时必须扫。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看扫描耗时",
     "why": "-p- 扫全端口很慢（几分钟到几十分钟）；如果几秒就结束，多半只扫了默认端口。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "全端口扫描容易被发现",
     "why": "流量特征明显；真实测试里要评估是否值得，或分时段慢慢扫。"
    }
   ],
   "terms": [
    {
     "cn": "全端口",
     "en": "-p-",
     "what": "扫 1~65535。",
     "use": "找隐藏服务"
    },
    {
     "cn": "指定端口",
     "en": "-p 80,443",
     "what": "只扫列出的。",
     "use": "快速验证"
    },
    {
     "cn": "端口范围",
     "en": "-p 1-1024",
     "what": "扫一段。",
     "use": "折中方案"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-12",
   "lv": 4,
   "type": "fill",
   "title": "保存扫描结果",
   "task": "把 nmap 扫描结果同时输出到屏幕和文件 scan.txt，参数是什么？",
   "answer": [
    "nmap -sv -oN scan.txt 127.0.0.1",
    "nmap -sV -oN scan.txt 127.0.0.1",
    "-oN scan.txt"
   ],
   "explain": "-oN 输出普通文本，-oX 输出 XML，-oA 三种格式全存。",
   "tip": "答案是 `nmap -sV -oN scan.txt 127.0.0.1`。",
   "hints": [
    {
     "t": "第 1 层 · -oN",
     "where": "normal 格式",
     "why": "人能直接读。"
    },
    {
     "t": "第 2 层 · 其他格式",
     "where": "-oX XML / -oA 全部",
     "why": "XML 方便程序处理。"
    },
    {
     "t": "第 3 层 · 为什么要存",
     "where": "便于对比和写报告",
     "why": "扫描结果就是证据。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "ls 看文件生成了没",
     "why": "应出现 scan.txt 且内容非空；空文件说明 -oN 位置写错。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "-oN 会覆盖同名文件",
     "why": "多次扫描要换文件名，否则只剩最后一次的结果。"
    }
   ],
   "terms": [
    {
     "cn": "输出文件",
     "en": "-oN",
     "what": "普通文本结果。",
     "use": "留档"
    },
    {
     "cn": "全格式",
     "en": "-oA",
     "what": "同时输出三种格式。",
     "use": "报告/脚本"
    },
    {
     "cn": "证据",
     "en": "evidence",
     "what": "可复现的记录。",
     "use": "写报告"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-13",
   "lv": 4,
   "type": "choice",
   "title": "Metasploit 的四步",
   "options": [
    "search 模块 → use 模块 → set 参数 → run",
    "install → config → start → stop",
    "open → edit → save → close",
    "ping → scan → hack → done"
   ],
   "correct": 0,
   "task": "msfconsole 里的基本流程是？",
   "explain": "先搜模块，选中后 show options 看要填什么，set RHOSTS/LHOST 等参数，最后 run。",
   "hints": [
    {
     "t": "第 1 层 · 先找再选",
     "where": "search → use",
     "why": "模块很多，得先搜。"
    },
    {
     "t": "第 2 层 · 填参数",
     "where": "set RHOSTS/LHOST",
     "why": "目标地址和自己地址。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "记住「搜-选-设-跑」。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "show options 看必填项",
     "why": "RHOSTS、LHOST 这些没填就 run，会直接报错——先看选项再执行。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别对真实目标乱试",
     "why": "msf 的模块有些破坏性很强；只在靶场或授权范围内使用。"
    }
   ],
   "terms": [
    {
     "cn": "模块",
     "en": "module",
     "what": "一个漏洞利用或辅助脚本。",
     "use": "用 use 选中"
    },
    {
     "cn": "目标",
     "en": "RHOSTS",
     "what": "被测试的机器地址。",
     "use": "set RHOSTS"
    },
    {
     "cn": "本地",
     "en": "LHOST",
     "what": "反弹连接回连的地址。",
     "use": "set LHOST"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-14",
   "lv": 5,
   "type": "choice",
   "title": "拿到 shell 之后",
   "options": [
    "先看清权限和环境（whoami/id/uname），再决定下一步",
    "立刻删日志",
    "立刻横向到内网",
    "立刻装后门"
   ],
   "correct": 0,
   "task": "在靶场拿到 shell 之后，第一步该做什么？",
   "explain": "先摸清自己是谁（权限）、在什么系统上、能不能提权；盲目操作会留下痕迹也容易断。",
   "hints": [
    {
     "t": "第 1 层 · 先看清",
     "where": "whoami / id / uname -a",
     "why": "知道自己的权限和系统版本。"
    },
    {
     "t": "第 2 层 · 判断提权",
     "where": "看有没有 sudo/SUID",
     "why": "决定下一步走哪里。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**先观察，再行动。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "先跑三条信息命令",
     "why": "whoami、id、uname -a 能告诉你身份、权限、内核版本——后续所有判断都基于它们。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "急着提权",
     "why": "不了解环境就乱试提权脚本，容易把 shell 搞断；先观察再动手。"
    }
   ],
   "terms": [
    {
     "cn": "权限",
     "en": "whoami / id",
     "what": "当前用户和权限。",
     "use": "第一步"
    },
    {
     "cn": "提权",
     "en": "privesc",
     "what": "从普通用户到管理员。",
     "use": "拿 root"
    },
    {
     "cn": "系统信息",
     "en": "uname -a",
     "what": "内核和系统版本。",
     "use": "查对应漏洞"
    }
   ],
   "topic": "流程与报告",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "kal-15",
   "lv": 3,
   "type": "fill",
   "title": "抓包工具",
   "task": "在 Kali 命令行里抓 eth0 上 80 端口的包（文本显示），命令怎么写？",
   "answer": [
    "tcpdump -i eth0 port 80",
    "tcpdump -i eth0 tcp port 80",
    "sudo tcpdump -i eth0 port 80"
   ],
   "explain": "tcpdump -i 指定网卡，port 80 过滤端口；图形界面用 wireshark。",
   "tip": "答案是 `sudo tcpdump -i eth0 port 80`。",
   "hints": [
    {
     "t": "第 1 层 · -i",
     "where": "指定网卡",
     "why": "不指定会用默认网卡。"
    },
    {
     "t": "第 2 层 · 过滤",
     "where": "port 80",
     "why": "只看 HTTP 流量。"
    },
    {
     "t": "第 3 层 · 存文件",
     "where": "-w cap.pcap",
     "why": "之后用 wireshark 分析。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看有没有抓到包",
     "why": "有流量时屏幕会滚动输出；一片空白说明网卡选错或没有流量。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "HTTPS 抓不到明文",
     "why": "443 的流量是加密的；想解密需要密钥或在客户端导出会话密钥。"
    }
   ],
   "terms": [
    {
     "cn": "抓包",
     "en": "tcpdump",
     "what": "命令行抓网络包。",
     "use": "分析流量"
    },
    {
     "cn": "网卡",
     "en": "-i eth0",
     "what": "指定在哪张网卡抓。",
     "use": "别抓错"
    },
    {
     "cn": "过滤",
     "en": "port 80",
     "what": "只抓指定端口。",
     "use": "减少噪音"
    }
   ],
   "topic": "工具使用",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "kal-16",
   "lv": 3,
   "type": "choice",
   "title": "为什么扫描要慢",
   "options": [
    "太快会触发告警/封禁，也可能影响目标服务",
    "快扫结果不准（不是主要原因）",
    "必须慢才能扫到端口",
    "慢扫更省流量"
   ],
   "correct": 0,
   "task": "真实测试中，为什么常把 nmap 速度调低（-T2/-T3）？",
   "explain": "高速扫描流量特征明显，容易触发 IDS/WAF 告警甚至封禁；对生产系统也可能造成压力。",
   "hints": [
    {
     "t": "第 1 层 · 被发现的代价",
     "where": "告警后测试可能被终止",
     "why": "隐蔽性是渗透测试要素。"
    },
    {
     "t": "第 2 层 · 对目标的影响",
     "where": "老设备可能被扫挂",
     "why": "生产环境要谨慎。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "靶场可以快，真环境要慢。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想被发现的后果",
     "why": "告警一响，对方可能封 IP、断服务、甚至溯源；隐蔽性是测试的一部分。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "生产环境用 -T4",
     "why": "高速扫描可能把老设备打挂；生产环境一律降速，靶场另说。"
    }
   ],
   "terms": [
    {
     "cn": "扫描速度",
     "en": "-T0~-T5",
     "what": "nmap 的时间模板。",
     "use": "-T2 更隐蔽"
    },
    {
     "cn": "告警",
     "en": "alert",
     "what": "安全设备发出的警告。",
     "use": "快扫易触发"
    },
    {
     "cn": "隐蔽性",
     "en": "stealth",
     "what": "不引起对方注意。",
     "use": "真实测试的要求"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-17",
   "lv": 4,
   "type": "fill",
   "title": "查本机开放端口并解释",
   "task": "用一条命令列出本机 TCP 监听端口，并说明输出里 LISTEN 的含义。",
   "answer": [
    "ss -tln",
    "sudo ss -tlnp",
    "ss -tlnp"
   ],
   "explain": "LISTEN 表示该端口在等待别人连接（服务已就绪）；ESTAB 表示已建立连接。",
   "tip": "命令 `ss -tlnp`；LISTEN = 正在监听，等别人连进来。",
   "hints": [
    {
     "t": "第 1 层 · 命令",
     "where": "ss -tlnp",
     "why": "t/l/n/p 四个参数。"
    },
    {
     "t": "第 2 层 · 状态含义",
     "where": "LISTEN vs ESTAB",
     "why": "一个是等连接，一个是已连上。"
    },
    {
     "t": "第 3 层 · 用途",
     "where": "确认服务有没有起来",
     "why": "比如 22 端口在 LISTEN 说明 ssh 正常。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看 Local Address 列",
     "why": "0.0.0.0:22 表示所有网卡都监听；127.0.0.1:631 表示只有本机能访问。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "LISTEN 不代表服务正常",
     "why": "端口在听不等于业务能用；还要 curl 或连一下验证。"
    }
   ],
   "terms": [
    {
     "cn": "监听状态",
     "en": "LISTEN",
     "what": "等待连接。",
     "use": "服务已就绪"
    },
    {
     "cn": "已建立",
     "en": "ESTAB",
     "what": "连接已建立。",
     "use": "正在通信"
    },
    {
     "cn": "本地地址",
     "en": "Local Address",
     "what": "哪个网卡哪个端口。",
     "use": "0.0.0.0 是全部网卡"
    }
   ],
   "topic": "扫描与判读",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "kal-18",
   "lv": 4,
   "type": "choice",
   "title": "靶场推荐",
   "options": [
    "DVWA、Metasploitable2、VulnHub、TryHackMe、HackTheBox",
    "随便找个学校网站",
    "朋友的服务器",
    "公司内网"
   ],
   "correct": 0,
   "task": "下面哪些是合法练习环境？",
   "explain": "这些平台本身就是给人打的；靶机可以随便练，真实系统必须有授权。",
   "hints": [
    {
     "t": "第 1 层 · 靶场",
     "where": "DVWA / Metasploitable",
     "why": "本地虚拟机靶机。"
    },
    {
     "t": "第 2 层 · 在线平台",
     "where": "TryHackMe / HTB",
     "why": "注册就有引导和靶机。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "合法、安全、还有教程。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想「出事谁负责」",
     "why": "靶场出事只影响你自己；真实系统出事要担责——这就是分界线。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别用公司网络练手",
     "why": "公司网络有监控和策略，未授权扫描可能直接触发安全事件。"
    }
   ],
   "terms": [
    {
     "cn": "DVWA",
     "en": "靶场",
     "what": "故意做成有漏洞的 Web 应用。",
     "use": "练 Web 测试"
    },
    {
     "cn": "Metasploitable",
     "en": "靶机镜像",
     "what": "预置大量漏洞的虚拟机。",
     "use": "练漏洞利用"
    },
    {
     "cn": "HTB",
     "en": "平台",
     "what": "在线靶机平台。",
     "use": "挑战/排名"
    }
   ],
   "topic": "认识 Kali",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "kal-19",
   "lv": 5,
   "type": "choice",
   "title": "写报告要注意什么",
   "options": [
    "复现步骤、影响说明、修复建议、证据截图",
    "只写「有漏洞」",
    "只发截图不写步骤",
    "把利用脚本贴上就算完"
   ],
   "correct": 0,
   "task": "渗透测试报告里最重要的内容是什么？",
   "explain": "报告是交付物：要让人能复现问题、理解风险、知道怎么修。光有漏洞列表没有价值。",
   "hints": [
    {
     "t": "第 1 层 · 给谁看",
     "where": "开发和运维",
     "why": "他们要能看懂并修。"
    },
    {
     "t": "第 2 层 · 四要素",
     "where": "步骤/影响/证据/建议",
     "why": "缺一个都不完整。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**写报告比打通更有价值。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "让别人照着做一遍",
     "why": "如果同事按你的步骤复现不出来，报告就是不合格的。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "只写漏洞不写影响",
     "why": "开发不知道该不该马上修；写清「能拿到什么、影响谁」才有优先级。"
    }
   ],
   "terms": [
    {
     "cn": "复现步骤",
     "en": "reproduce",
     "what": "别人照着能重现。",
     "use": "报告必备"
    },
    {
     "cn": "影响",
     "en": "impact",
     "what": "能造成什么后果。",
     "use": "决定优先级"
    },
    {
     "cn": "修复建议",
     "en": "remediation",
     "what": "怎么改。",
     "use": "报告的落脚点"
    }
   ],
   "topic": "流程与报告",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "kal-20",
   "lv": 5,
   "type": "fill",
   "title": "综合：从零做一次本地测试",
   "task": "写出一条完整思路（命令顺序）：扫自己 → 看开放端口 → 确认服务版本 → 查漏洞库。",
   "answer": [
    "nmap -sv 127.0.0.1 → ss -tlnp → searchsploit 版本",
    "nmap -sV 127.0.0.1; ss -tlnp; searchsploit <版本>"
   ],
   "explain": "先外部扫（nmap）再内部核对（ss），拿到版本后查漏洞库，形成闭环。",
   "tip": "顺序：`nmap -sV 127.0.0.1` → `ss -tlnp` → `searchsploit 版本号`。",
   "hints": [
    {
     "t": "第 1 层 · 从外到内",
     "where": "先 nmap",
     "why": "攻击者视角。"
    },
    {
     "t": "第 2 层 · 核对",
     "where": "ss 看本机真实情况",
     "why": "确认 nmap 结果。"
    },
    {
     "t": "第 3 层 · 收尾",
     "where": "searchsploit",
     "why": "版本 → 漏洞 → 下一步。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "检查四步是否闭环",
     "why": "nmap 扫到端口 → ss 核对进程 → 拿到版本 → searchsploit 查漏洞，四步都有输出才算完整。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "扫完不核对",
     "why": "nmap 可能被防火墙误导；用本机 ss 交叉验证，结论才靠得住。"
    }
   ],
   "terms": [
    {
     "cn": "闭环",
     "en": "workflow",
     "what": "扫描-核对-查漏洞。",
     "use": "完整流程"
    },
    {
     "cn": "版本",
     "en": "version",
     "what": "决定查哪个漏洞。",
     "use": "关键信息"
    },
    {
     "cn": "靶场",
     "en": "lab",
     "what": "合法练手环境。",
     "use": "127.0.0.1"
    }
   ],
   "topic": "流程与报告",
   "topicKey": "t-3",
   "group": "t-3"
  }
 ]
};
