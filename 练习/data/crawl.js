window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['crawl'] = {
 "title": "爬虫入门",
 "sub": "20 题 · 请求 / 解析 / 反爬 / 合规",
 "items": [
  {
   "id": "cr-01",
   "lv": 1,
   "type": "choice",
   "title": "爬虫是什么",
   "options": [
    "用程序自动请求网页并提取需要的数据",
    "一种病毒",
    "浏览器的插件",
    "数据库备份工具"
   ],
   "correct": 0,
   "task": "「网络爬虫」是什么？",
   "explain": "爬虫本质是「自动化的浏览器」：发请求、拿 HTML、解析出数据、存下来。",
   "hints": [
    {
     "t": "第 1 层 · 三个步骤",
     "where": "请求 → 解析 → 保存",
     "why": "几乎所有爬虫都是这三步。"
    },
    {
     "t": "第 2 层 · 和浏览器的区别",
     "where": "浏览器给人看，爬虫给程序用",
     "why": "爬虫不需要渲染，只要数据。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "记住这不是黑客工具，是数据采集。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用自己的话说三步",
     "why": "能说出「请求 → 解析 → 保存」就说明理解框架了；说不出来往往会在写代码时迷路。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别以为爬虫就是「偷数据」",
     "why": "公开数据 + 遵守规则 + 控制频率是常规做法；越界的是绕过登录、拖垮服务这类行为。"
    }
   ],
   "terms": [
    {
     "cn": "爬虫",
     "en": "crawler / spider",
     "what": "自动抓取网页数据的程序。",
     "use": "采集商品/文章"
    },
    {
     "cn": "请求",
     "en": "request",
     "what": "向服务器要网页。",
     "use": "第一步"
    },
    {
     "cn": "解析",
     "en": "parse",
     "what": "从 HTML 里提取数据。",
     "use": "第二步"
    }
   ],
   "topic": "入门与规则",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "cr-02",
   "lv": 1,
   "type": "choice",
   "title": "先看规则",
   "options": [
    "robots.txt（网站声明的抓取规则）",
    "index.html",
    "package.json",
    "README.md"
   ],
   "correct": 0,
   "task": "写爬虫前，应该先看网站的哪个文件？",
   "explain": "robots.txt 声明了哪些路径允许/禁止抓取、以及爬取频率建议。遵守它是基本礼貌，也可能影响合法性。",
   "hints": [
    {
     "t": "第 1 层 · 位置",
     "where": "网站根目录 /robots.txt",
     "why": "例：https://example.com/robots.txt。"
    },
    {
     "t": "第 2 层 · 内容",
     "where": "User-agent / Disallow / Crawl-delay",
     "why": "告诉爬虫能抓什么、多久抓一次。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "不看就抓，是新手最常见的失礼。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打开目标站 /robots.txt",
     "why": "能看到 User-agent 和 Disallow 段；如果里面明确禁止你要抓的路径，就该停手或换方案。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "robots 不是法律但要看",
     "why": "它不能替代法律判断，但能说明站方意愿；无视它既失礼也增加风险。"
    }
   ],
   "terms": [
    {
     "cn": "抓取规则",
     "en": "robots.txt",
     "what": "网站对爬虫的声明。",
     "use": "先读再抓"
    },
    {
     "cn": "禁止路径",
     "en": "Disallow",
     "what": "不允许抓的路径。",
     "use": "别硬闯"
    },
    {
     "cn": "频率建议",
     "en": "Crawl-delay",
     "what": "建议的抓取间隔。",
     "use": "别把网站拖垮"
    }
   ],
   "topic": "入门与规则",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "cr-03",
   "lv": 1,
   "type": "fill",
   "title": "发请求",
   "task": "用 Python 的 requests 库请求 https://example.com 并打印状态码，代码怎么写？（一行即可）",
   "answer": [
    "print(requests.get('https://example.com').status_code)",
    "r = requests.get('https://example.com'); print(r.status_code)",
    "import requests; print(requests.get('https://example.com').status_code)"
   ],
   "explain": "requests.get 返回响应对象，.status_code 是状态码，200 表示成功。",
   "tip": "答案示例：`import requests; print(requests.get('https://example.com').status_code)`",
   "hints": [
    {
     "t": "第 1 层 · 两个东西",
     "where": "先 import requests",
     "why": "第三方库，需要先装 pip install requests。"
    },
    {
     "t": "第 2 层 · 拿响应",
     "where": "r = requests.get(url)",
     "why": "返回的是响应对象，不是文本。"
    },
    {
     "t": "第 3 层 · 状态码",
     "where": "r.status_code",
     "why": "200 才是成功。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印出来应是 200",
     "why": "拿到 200 说明请求成功；拿到 403 说明被拒（多半是 UA），拿到 404 说明地址写错。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别忘 import",
     "why": "没写 import requests 会报 NameError；而且请求要加超时，否则可能一直卡住。"
    }
   ],
   "terms": [
    {
     "cn": "请求库",
     "en": "requests",
     "what": "Python 最常用的 HTTP 库。",
     "use": "抓网页"
    },
    {
     "cn": "响应",
     "en": "Response",
     "what": "服务器返回的对象。",
     "use": "取状态码/内容"
    },
    {
     "cn": "状态码",
     "en": "status_code",
     "what": "200 成功、404 不存在。",
     "use": "判断是否成功"
    }
   ],
   "topic": "请求与状态码",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "cr-04",
   "lv": 2,
   "type": "choice",
   "title": "状态码判断",
   "options": [
    "200 表示请求成功",
    "404 表示成功",
    "500 表示成功",
    "302 表示永久删除"
   ],
   "correct": 0,
   "task": "爬虫里看到响应状态码 200 意味着什么？",
   "explain": "200 OK 表示服务器正常返回了内容；404 资源不存在，403 被拒，500 服务端错误，3xx 是重定向。",
   "hints": [
    {
     "t": "第 1 层 · 2 开头",
     "where": "200 系列是成功",
     "why": "2xx 都算成功类。"
    },
    {
     "t": "第 2 层 · 常见几个",
     "where": "200/301/403/404/500",
     "why": "记住这五个够用。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "爬虫应该先检查状态码再解析。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "按首位数字记",
     "why": "2xx 成功、3xx 跳转、4xx 我方问题、5xx 对方问题——一位数就能定位方向。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别只看状态码",
     "why": "有些站返回 200 但内容是「请登录」；还要检查返回内容是否符合预期。"
    }
   ],
   "terms": [
    {
     "cn": "成功",
     "en": "200",
     "what": "请求正常返回。",
     "use": "可以解析"
    },
    {
     "cn": "重定向",
     "en": "301/302",
     "what": "跳到别的地址。",
     "use": "requests 默认跟随"
    },
    {
     "cn": "被拒绝",
     "en": "403",
     "what": "服务器不让访问。",
     "use": "检查 UA"
    }
   ],
   "topic": "请求与状态码",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "cr-05",
   "lv": 2,
   "type": "choice",
   "title": "UA 是什么",
   "options": [
    "User-Agent，告诉服务器你是什么浏览器",
    "网址",
    "数据库名",
    "加密方式"
   ],
   "correct": 0,
   "task": "爬虫里设置 User-Agent 头是为了什么？",
   "explain": "服务器会看 UA 判断请求方。默认的 python-requests UA 很容易被拒，设成常见浏览器的 UA 能提高成功率（但别用来伪装做坏事）。",
   "hints": [
    {
     "t": "第 1 层 · 它是什么",
     "where": "请求头里的一个字段",
     "why": "说明「我是谁」。"
    },
    {
     "t": "第 2 层 · 为什么会被拒",
     "where": "默认 UA 一看就是脚本",
     "why": "很多站点会直接 403。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "设置 UA 是礼貌也是技巧。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比设置前后的结果",
     "why": "默认 UA 常被 403，换浏览器 UA 后能拿到 200；这个对比最能说明问题。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别伪装身份做坏事",
     "why": "改 UA 只为通过正常的访问检查；伪装成他人或绕安全策略是另一回事。"
    }
   ],
   "terms": [
    {
     "cn": "用户代理",
     "en": "User-Agent",
     "what": "声明请求方身份的请求头。",
     "use": "提高成功率"
    },
    {
     "cn": "请求头",
     "en": "headers",
     "what": "随请求发送的元信息。",
     "use": "UA/Referer 都在里面"
    },
    {
     "cn": "被拒绝",
     "en": "403",
     "what": "服务器拒绝访问。",
     "use": "检查 UA"
    }
   ],
   "topic": "请求与状态码",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "cr-06",
   "lv": 2,
   "type": "fill",
   "title": "取文本内容",
   "task": "用 lxml 的 XPath 取页面里所有 h2 的文字，代码片段怎么写？",
   "answer": [
    "tree.xpath('//h2/text()')",
    "html.xpath('//h2/text()')",
    "tree.xpath(\"//h2/text()\")"
   ],
   "explain": "//h2 选中所有 h2，/text() 取文字内容，返回一个列表。",
   "tip": "答案示例：`tree.xpath('//h2/text()')`",
   "hints": [
    {
     "t": "第 1 层 · // 的含义",
     "where": "//h2 表示任意层级的 h2",
     "why": "两个斜杠是「后代选择」。"
    },
    {
     "t": "第 2 层 · 取文字",
     "where": "/text()",
     "why": "不加 text() 拿到的是元素对象。"
    },
    {
     "t": "第 3 层 · 结果是列表",
     "where": "返回 list，需要遍历",
     "why": "别忘了 for 循环。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印结果看类型",
     "why": "xpath 返回的是列表，长度应是页面里 h2 的个数；为空说明路径没匹配上。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别忘 text()",
     "why": "不加 /text() 得到的是元素对象，打印出来是 <Element h2 at ...>，不是文字。"
    }
   ],
   "terms": [
    {
     "cn": "XPath",
     "en": "//h2",
     "what": "按路径选元素。",
     "use": "定位节点"
    },
    {
     "cn": "取文本",
     "en": "/text()",
     "what": "拿元素的文字。",
     "use": "提取内容"
    },
    {
     "cn": "lxml",
     "en": "Python 库",
     "what": "高性能 HTML/XML 解析库。",
     "use": "配合 XPath"
    }
   ],
   "topic": "解析提取",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "cr-07",
   "lv": 2,
   "type": "choice",
   "title": "为什么要 sleep",
   "options": [
    "避免请求过快给服务器造成压力、也避免被封 IP",
    "让代码好看",
    "必须的语法",
    "加快速度"
   ],
   "correct": 0,
   "task": "爬虫里为什么常写 time.sleep(1)？",
   "explain": "限速是基本礼貌，也是自保：高频请求容易触发风控或封禁。",
   "hints": [
    {
     "t": "第 1 层 · 礼貌",
     "where": "别把人家网站打垮",
     "why": "你和对方共享带宽和 CPU。"
    },
    {
     "t": "第 2 层 · 自保",
     "where": "太快会被封 IP",
     "why": "封了之后整个项目都跑不动。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "常见做法是 0.5~2 秒随机间隔。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看耗时",
     "why": "抓 10 个页面如果 1 秒内跑完，说明基本没限速；正常应该几秒到十几秒。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "固定间隔也有特征",
     "why": "每隔正好 1.000 秒一次很容易被识别；用 random.uniform(0.8, 2.0) 更自然。"
    }
   ],
   "terms": [
    {
     "cn": "限速",
     "en": "rate limit",
     "what": "控制请求频率。",
     "use": "time.sleep"
    },
    {
     "cn": "封 IP",
     "en": "ban",
     "what": "服务器拒绝你的地址。",
     "use": "太快会被封"
    },
    {
     "cn": "随机间隔",
     "en": "random.uniform",
     "what": "不固定的等待时间。",
     "use": "更像真人"
    }
   ],
   "topic": "综合",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "cr-08",
   "lv": 3,
   "type": "fill",
   "title": "存成 CSV",
   "task": "把列表 books 写进 books.csv（utf-8-sig 编码），用 csv 模块，代码片段怎么写？",
   "answer": [
    "with open('books.csv','w',newline='',encoding='utf-8-sig') as f: csv.writer(f).writerows(books)",
    "with open('books.csv', 'w', newline='', encoding='utf-8-sig') as f:\n    csv.writer(f).writerows(books)"
   ],
   "explain": "utf-8-sig 带 BOM，Excel 打开中文不乱码；newline='' 避免多出空行。",
   "tip": "关键点：`open(..., encoding='utf-8-sig', newline='')` + `csv.writer(f).writerows(rows)`",
   "hints": [
    {
     "t": "第 1 层 · 为什么要 sig",
     "where": "utf-8-sig 带 BOM",
     "why": "Excel 靠 BOM 判断编码，否则中文乱码。"
    },
    {
     "t": "第 2 层 · newline",
     "where": "newline=''",
     "why": "不加会在 Windows 上多出空行。"
    },
    {
     "t": "第 3 层 · 写入",
     "where": "csv.writer(f).writerows(rows)",
     "why": "一次写多行，比循环 writerow 快。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用 Excel 打开看中文",
     "why": "中文不乱码说明 utf-8-sig 生效；如果出现乱码，就是编码参数写错了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "写入的是列表还是字符串",
     "why": "writerows 需要「行的列表」；传一整个字符串会被逐字符拆开，看起来像一堆单字。"
    }
   ],
   "terms": [
    {
     "cn": "CSV",
     "en": ".csv",
     "what": "逗号分隔的表格文本。",
     "use": "给 Excel 看"
    },
    {
     "cn": "BOM",
     "en": "utf-8-sig",
     "what": "文件开头的编码标记。",
     "use": "中文不乱码"
    },
    {
     "cn": "csv 模块",
     "en": "csv.writer",
     "what": "标准库写 CSV。",
     "use": "避免手拼逗号"
    }
   ],
   "topic": "保存与翻页",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "cr-09",
   "lv": 3,
   "type": "choice",
   "title": "反爬的常见手段",
   "options": [
    "检查 UA、限制频率、要求登录、动态渲染、验证码",
    "只允许 GET 请求",
    "只允许 HTTP/1.0",
    "禁止使用浏览器"
   ],
   "correct": 0,
   "task": "下面哪些是常见的反爬手段？",
   "explain": "反爬是「提高抓取成本」：识别脚本、限速、要求身份、把数据放到 JS 动态渲染、加验证码。",
   "hints": [
    {
     "t": "第 1 层 · 目标",
     "where": "让对方抓起来更费劲",
     "why": "不是绝对防住，而是提高成本。"
    },
    {
     "t": "第 2 层 · 常见几类",
     "where": "身份、频率、渲染、验证",
     "why": "四个方向。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "遇到动态渲染，就要考虑接口或浏览器自动化。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "遇到 403 先想这几类",
     "why": "UA 被识别、频率太快、需要登录、数据在 JS 里——按这四条排查基本能定位。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别一上来就上代理",
     "why": "大部分 403 是 UA 或频率问题；不先排查就换 IP，等于掩盖症状。"
    }
   ],
   "terms": [
    {
     "cn": "反爬",
     "en": "anti-scraping",
     "what": "阻止或增加抓取难度的措施。",
     "use": "UA/限速/验证码"
    },
    {
     "cn": "动态渲染",
     "en": "JS rendered",
     "what": "HTML 里没有数据，JS 执行后才出现。",
     "use": "需抓接口"
    },
    {
     "cn": "验证码",
     "en": "captcha",
     "what": "人机验证。",
     "use": "别硬破"
    }
   ],
   "topic": "入门与规则",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "cr-10",
   "lv": 3,
   "type": "choice",
   "title": "动态渲染怎么办",
   "options": [
    "找页面请求的 API 接口直接拿 JSON",
    "一直刷新页面",
    "把浏览器字体调大",
    "删掉 JS"
   ],
   "correct": 0,
   "task": "页面数据是 JS 动态加载的，直接 requests 拿不到，最合理的做法是？",
   "explain": "打开开发者工具 Network，找返回 JSON 的接口，直接请求接口；接口有签名时再用浏览器自动化（Playwright/Selenium）。",
   "hints": [
    {
     "t": "第 1 层 · 数据从哪来",
     "where": "F12 → Network → XHR/Fetch",
     "why": "数据一定是通过某个请求拿到的。"
    },
    {
     "t": "第 2 层 · 直接要接口",
     "where": "复制请求头，用 requests 复现",
     "why": "比渲染整个页面省资源。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "能抓接口就别用浏览器自动化。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "按 F12 看 Network",
     "why": "滚动页面时刷新出的 XHR/Fetch 请求里就有数据；能直接请求接口就不用模拟浏览器。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "接口有签名怎么办",
     "why": "签名参数通常由 JS 生成，复现成本高；这时候才考虑 Playwright 之类的自动化。"
    }
   ],
   "terms": [
    {
     "cn": "接口",
     "en": "API",
     "what": "返回数据的地址。",
     "use": "动态页面的数据源"
    },
    {
     "cn": "开发者工具",
     "en": "F12 / Network",
     "what": "看请求和响应。",
     "use": "找接口"
    },
    {
     "cn": "浏览器自动化",
     "en": "Playwright",
     "what": "用程序控制浏览器。",
     "use": "接口有签名时"
    }
   ],
   "topic": "动态页面",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "cr-11",
   "lv": 3,
   "type": "fill",
   "title": "提取链接",
   "task": "用 XPath 取页面里所有 a 标签的 href 属性，怎么写？",
   "answer": [
    "tree.xpath('//a/@href')",
    "tree.xpath(\"//a/@href\")"
   ],
   "explain": "@href 取属性值；返回的是属性字符串列表。",
   "tip": "答案示例：`tree.xpath('//a/@href')`",
   "hints": [
    {
     "t": "第 1 层 · 属性语法",
     "where": "@ 表示属性",
     "why": "@href 就是 href 属性。"
    },
    {
     "t": "第 2 层 · 对比 text()",
     "where": "/text() 取文字，/@href 取属性",
     "why": "两者别混。"
    },
    {
     "t": "第 3 层 · 相对链接",
     "where": "拿到的可能是 /about",
     "why": "需要拼上域名补全。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印前几个链接看格式",
     "why": "完整地址以 http 开头；如果全是 /xxx 这种，说明需要 urljoin 补域名。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "相对路径直接请求会失败",
     "why": "requests 需要完整 URL；用 urllib.parse.urljoin(域名, 路径) 拼接。"
    }
   ],
   "terms": [
    {
     "cn": "属性选择",
     "en": "@href",
     "what": "取元素的属性值。",
     "use": "抓链接"
    },
    {
     "cn": "相对地址",
     "en": "/about",
     "what": "不带域名的路径。",
     "use": "需拼接"
    },
    {
     "cn": "拼接",
     "en": "urljoin",
     "what": "把域名和路径合成完整地址。",
     "use": "补全链接"
    }
   ],
   "topic": "解析提取",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "cr-12",
   "lv": 4,
   "type": "choice",
   "title": "爬虫的合法性",
   "options": [
    "只抓公开数据、遵守 robots、不绕过登录和付费墙、控制频率",
    "只要不卖钱就可以随便抓",
    "技术能做到就合法",
    "抓少量没关系"
   ],
   "correct": 0,
   "task": "下面哪种做法是相对稳妥的？",
   "explain": "合法边界看：是否公开、是否遵守声明、是否绕过技术保护、是否影响对方服务、是否侵犯个人信息。踩线风险很高。",
   "hints": [
    {
     "t": "第 1 层 · 公开 vs 私有",
     "where": "需要登录才能看的别抓",
     "why": "绕过登录可能构成侵入。"
    },
    {
     "t": "第 2 层 · 频率",
     "where": "别影响正常服务",
     "why": "高并发可能被认定为破坏。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**不确定就不抓，问一句比赌一次好。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "问自己三个问题",
     "why": "需要登录吗？robots 允许吗？频率会不会影响对方？三个都是「否」才比较稳妥。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "「技术能做到」不是理由",
     "why": "绕过付费墙、抓个人信息、高频压测都可能违法；不确定就先问，别赌。"
    }
   ],
   "terms": [
    {
     "cn": "公开数据",
     "en": "public",
     "what": "无需登录即可访问的内容。",
     "use": "可以抓（仍要守规则）"
    },
    {
     "cn": "付费墙",
     "en": "paywall",
     "what": "付费才能看的内容。",
     "use": "别绕过"
    },
    {
     "cn": "个人信息",
     "en": "PII",
     "what": "能识别到具体人的信息。",
     "use": "敏感，慎碰"
    }
   ],
   "topic": "入门与规则",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "cr-13",
   "lv": 4,
   "type": "fill",
   "title": "翻页",
   "task": "列表页地址形如 /books/page/2.html，要抓前 5 页，用 for 循环怎么拼地址？",
   "answer": [
    "for i in range(1, 6): url = f'https://example.com/books/page/{i}.html'",
    "for i in range(1,6):\n    url = f'https://example.com/books/page/{i}.html'"
   ],
   "explain": "range(1, 6) 生成 1~5，用 f-string 把页码插进地址。",
   "tip": "关键：`for i in range(1, 6): url = f'.../page/{i}.html'`",
   "hints": [
    {
     "t": "第 1 层 · 页码范围",
     "where": "range(1, 6)",
     "why": "含头不含尾，正好 1~5。"
    },
    {
     "t": "第 2 层 · 拼地址",
     "where": "f-string 插变量",
     "why": "比字符串加号清楚。"
    },
    {
     "t": "第 3 层 · 加延时",
     "where": "每页之间 sleep",
     "why": "别连续猛抓。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印每个 URL",
     "why": "应依次出现 page/1 到 page/5；如果出现 page/0，说明 range 起点写错。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "页码不一定从 1 开始",
     "why": "有些站第一页没有页码（就是根路径）；先手动看第 1、2 页的地址规律。"
    }
   ],
   "terms": [
    {
     "cn": "翻页",
     "en": "pagination",
     "what": "分多页展示数据。",
     "use": "逐页抓"
    },
    {
     "cn": "循环",
     "en": "for range",
     "what": "按页码依次请求。",
     "use": "抓 1~5 页"
    },
    {
     "cn": "f-string",
     "en": "f'…{i}…'",
     "what": "把变量插进字符串。",
     "use": "拼 URL"
    }
   ],
   "topic": "保存与翻页",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "cr-14",
   "lv": 4,
   "type": "choice",
   "title": "数据去重",
   "options": [
    "用集合（set）记录已抓过的 URL，抓之前先判断",
    "每次都重新抓",
    "随机抓",
    "抓完再删"
   ],
   "correct": 0,
   "task": "爬虫怎么避免重复抓同一个链接？",
   "explain": "维护一个已访问 URL 集合，抓之前检查；规模大时用数据库唯一索引或布隆过滤器。",
   "hints": [
    {
     "t": "第 1 层 · 记住抓过谁",
     "where": "seen = set()",
     "why": "集合查重是 O(1)。"
    },
    {
     "t": "第 2 层 · 判断",
     "where": "if url in seen: continue",
     "why": "抓过就跳过。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "没去重的爬虫会无限循环。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看总请求数",
     "why": "如果跑十分钟还在增加、且数字远超页面数，说明去重没生效。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "URL 参数顺序不同算两条",
     "why": "?a=1&b=2 和 ?b=2&a=1 是同一页；必要时先规范化再存进集合。"
    }
   ],
   "terms": [
    {
     "cn": "去重",
     "en": "dedupe",
     "what": "避免重复处理。",
     "use": "URL 集合"
    },
    {
     "cn": "集合",
     "en": "set",
     "what": "元素不重复的容器。",
     "use": "记录已抓"
    },
    {
     "cn": "布隆过滤器",
     "en": "bloom filter",
     "what": "省空间的存在判断结构。",
     "use": "超大规模去重"
    }
   ],
   "topic": "动态页面",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "cr-15",
   "lv": 4,
   "type": "fill",
   "title": "异常与重试",
   "task": "请求可能失败，用 try/except 捕获 requests 的异常，写一段请求+重试 3 次的思路（伪代码即可）。",
   "answer": [
    "for i in range(3): try: r = requests.get(url); break except: continue",
    "for i in range(3):\n    try:\n        r = requests.get(url)\n        break\n    except Exception:\n        continue"
   ],
   "explain": "循环 3 次，成功就 break，失败就 sleep 后重试；注意别无限重试。",
   "tip": "关键：`for ...: try: requests.get ... break except: continue`",
   "hints": [
    {
     "t": "第 1 层 · 为什么要重试",
     "where": "网络抖动很常见",
     "why": "一次失败不代表抓不到。"
    },
    {
     "t": "第 2 层 · 控制次数",
     "where": "range(3)",
     "why": "必须有上限，否则卡死。"
    },
    {
     "t": "第 3 层 · 退避",
     "where": "每次等待时间加长",
     "why": "指数退避更友好。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印每次重试",
     "why": "能看到「第 1 次失败，重试」这样的日志，说明逻辑生效；一直成功反而看不出。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别吞掉所有异常",
     "why": "except: pass 会让你永远不知道为什么不成功；至少打印错误类型。"
    }
   ],
   "terms": [
    {
     "cn": "重试",
     "en": "retry",
     "what": "失败后再试。",
     "use": "网络抖动"
    },
    {
     "cn": "异常捕获",
     "en": "try/except",
     "what": "捕获错误不中断程序。",
     "use": "包住请求"
    },
    {
     "cn": "退避",
     "en": "backoff",
     "what": "重试间隔逐次加长。",
     "use": "减轻对方压力"
    }
   ],
   "topic": "请求与状态码",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "cr-16",
   "lv": 3,
   "type": "choice",
   "title": "BeautifulSoup 和 lxml",
   "options": [
    "BeautifulSoup 更容易上手，lxml 更快；都可配合解析 HTML",
    "两者只能选一个且不能混用",
    "BeautifulSoup 不能解析 HTML",
    "lxml 只能解析 XML"
   ],
   "correct": 0,
   "task": "BeautifulSoup 和 lxml 的关系是？",
   "explain": "BeautifulSoup 是友好的解析接口，底层可以用 lxml 做解析器；lxml 本身也支持 XPath，速度快。",
   "hints": [
    {
     "t": "第 1 层 · 定位",
     "where": "一个是接口，一个是引擎",
     "why": "BeautifulSoup(html, 'lxml') 就是组合用法。"
    },
    {
     "t": "第 2 层 · 怎么选",
     "where": "新手用 BS4，追求速度用 lxml",
     "why": "都能完成任务。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "不是二选一的敌对关系。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "两者各写一行试试",
     "why": "BeautifulSoup(html, 'lxml') 是组合用法；只装了一个时另一个会报 ImportError。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "XPath 只有 lxml 支持",
     "why": "BS4 主要用 CSS 选择器；要用 XPath 就配 lxml，别在 BS4 上找 xpath 方法。"
    }
   ],
   "terms": [
    {
     "cn": "解析库",
     "en": "BeautifulSoup",
     "what": "易用的 HTML 解析接口。",
     "use": "新手友好"
    },
    {
     "cn": "引擎",
     "en": "lxml",
     "what": "高性能解析器，支持 XPath。",
     "use": "速度快"
    },
    {
     "cn": "组合",
     "en": "BS4 + lxml",
     "what": "用 lxml 当解析后端。",
     "use": "兼顾易用与速度"
    }
   ],
   "topic": "解析提取",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "cr-17",
   "lv": 5,
   "type": "fill",
   "title": "提取价格并清洗",
   "task": "XPath 拿到 ['￥23.50', '￥7.00']，怎么用 Python 转成数字列表 [23.5, 7.0]？",
   "answer": [
    "[float(p.replace('￥','')) for p in prices]",
    "[float(p.strip('￥')) for p in prices]"
   ],
   "explain": "先去掉货币符号，再 float() 转数字；列表推导式最简洁。",
   "tip": "答案示例：`[float(p.replace('￥', '')) for p in prices]`",
   "hints": [
    {
     "t": "第 1 层 · 去掉符号",
     "where": "replace 或 strip",
     "why": "float 不认 ￥。"
    },
    {
     "t": "第 2 层 · 转数字",
     "where": "float(x)",
     "why": "字符串 '23.50' → 23.5。"
    },
    {
     "t": "第 3 层 · 一次搞定",
     "where": "列表推导式",
     "why": "比 for 循环加 append 短。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打印每个转换结果",
     "why": "应得到 23.5 和 7.0 两个数字；如果报 ValueError，说明还有符号没去掉。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "千分位和空格",
     "why": "「￥1,234.00」里的逗号也要去掉；只 replace 货币符号是不够的。"
    }
   ],
   "terms": [
    {
     "cn": "清洗",
     "en": "clean",
     "what": "把原始文本处理成想要的格式。",
     "use": "去符号"
    },
    {
     "cn": "浮点数",
     "en": "float",
     "what": "带小数的数字类型。",
     "use": "价格"
    },
    {
     "cn": "列表推导式",
     "en": "[f(x) for x in list]",
     "what": "一行生成新列表。",
     "use": "批量转换"
    }
   ],
   "topic": "解析提取",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "cr-18",
   "lv": 4,
   "type": "choice",
   "title": "抓太多会被封",
   "options": [
    "降低频率、加随机延时、分散请求、必要时用代理",
    "重启电脑",
    "换浏览器",
    "把代码写短一点"
   ],
   "correct": 0,
   "task": "发现自己 IP 被封了（一直返回 403），下面哪个应对合理？",
   "explain": "先降速并检查是否违反 robots；长期高频可用合规代理池，但绕过封禁本身要谨慎，别用于恶意目的。",
   "hints": [
    {
     "t": "第 1 层 · 先反思频率",
     "where": "是不是太快了",
     "why": "多数封禁是频率触发。"
    },
    {
     "t": "第 2 层 · 加延时",
     "where": "sleep 随机 1~3 秒",
     "why": "更像正常访问。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**先调整行为，再谈技术手段。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看错误码变化",
     "why": "403 变成 200 说明调整有效；还是 403 可能是 UA 或需要 Cookie。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "换 IP 不是万能药",
     "why": "如果对方封的是账号或指纹，换 IP 也没用；先从行为上降速。"
    }
   ],
   "terms": [
    {
     "cn": "封禁",
     "en": "ban",
     "what": "拒绝你的请求。",
     "use": "403/429"
    },
    {
     "cn": "代理",
     "en": "proxy",
     "what": "通过另一台机器发请求。",
     "use": "合规场景"
    },
    {
     "cn": "随机延时",
     "en": "random sleep",
     "what": "不固定间隔。",
     "use": "降低特征"
    }
   ],
   "topic": "入门与规则",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "cr-19",
   "lv": 5,
   "type": "fill",
   "title": "保存为 JSON",
   "task": "把字典列表 data 存成 data.json（中文不转义），用 json 模块，代码怎么写？",
   "answer": [
    "json.dump(data, open('data.json','w',encoding='utf-8'), ensure_ascii=False, indent=2)",
    "json.dump(data, open('data.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)"
   ],
   "explain": "ensure_ascii=False 保留中文，indent=2 让文件可读；用 with open 更规范。",
   "tip": "关键：`json.dump(data, f, ensure_ascii=False, indent=2)`",
   "hints": [
    {
     "t": "第 1 层 · dump vs dumps",
     "where": "dump 写文件，dumps 返回字符串",
     "why": "别混。"
    },
    {
     "t": "第 2 层 · 中文",
     "where": "ensure_ascii=False",
     "why": "不然中文变成 \\u4f60 这种。"
    },
    {
     "t": "第 3 层 · 可读",
     "where": "indent=2",
     "why": "格式化输出，方便查看。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "打开文件看中文",
     "why": "中文应为正常汉字而不是 \\u4f60 这种转义；说明 ensure_ascii=False 生效。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "dump 和 dumps 别混",
     "why": "dump 需要文件对象（要 open），dumps 返回字符串；传错会报参数错误。"
    }
   ],
   "terms": [
    {
     "cn": "JSON",
     "en": ".json",
     "what": "结构化文本格式。",
     "use": "存数据"
    },
    {
     "cn": "写文件",
     "en": "json.dump",
     "what": "把对象写进文件。",
     "use": "保存结果"
    },
    {
     "cn": "中文不转义",
     "en": "ensure_ascii=False",
     "what": "保留中文字符。",
     "use": "可读输出"
    }
   ],
   "topic": "保存与翻页",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "cr-20",
   "lv": 5,
   "type": "choice",
   "title": "一个爬虫项目的完整流程",
   "options": [
    "确认目标与规则 → 分析页面/接口 → 请求+解析 → 清洗入库 → 限速与重试 → 校验数据",
    "直接狂抓 → 存文件",
    "先写报告 → 再抓",
    "抓完再说"
   ],
   "correct": 0,
   "task": "下面哪个流程最接近真实的爬虫项目？",
   "explain": "真实项目里，最花时间的不是写请求，而是：确认合法性、分析数据结构、处理异常、校验完整性。",
   "hints": [
    {
     "t": "第 1 层 · 先想清楚",
     "where": "目标是什么、允许抓吗",
     "why": "方向错了代码白写。"
    },
    {
     "t": "第 2 层 · 分析",
     "where": "页面结构、是否有接口",
     "why": "决定用哪种方式抓。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "**写代码只占 20%，其余是判断与校验。**"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "回顾时间花在哪",
     "why": "真实项目里写请求代码可能只占两成，其余都在确认规则、分析结构、处理异常和校验数据。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "跳过校验直接入库",
     "why": "抓到的脏数据会污染整个库；至少检查字段非空、数量合理、格式正确。"
    }
   ],
   "terms": [
    {
     "cn": "数据校验",
     "en": "validation",
     "what": "检查抓到的数据是否完整正确。",
     "use": "最后一步"
    },
    {
     "cn": "清洗",
     "en": "cleaning",
     "what": "统一格式、去噪。",
     "use": "入库前"
    },
    {
     "cn": "限速",
     "en": "rate limit",
     "what": "控制请求频率。",
     "use": "贯穿全程"
    }
   ],
   "topic": "综合",
   "topicKey": "t-5",
   "group": "t-5"
  }
 ]
};
