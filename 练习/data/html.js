window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['html'] = {
 "title": "HTML 与 CSS",
 "sub": "20 题 · 从零开始，由易到难",
 "items": [
  {
   "id": "html-01",
   "lv": 1,
   "type": "code",
   "title": "第一个标题",
   "task": "把这句话变成<b>一级标题</b>：用 <code>&lt;h1&gt;</code> 标签包住「你好，世界」。<br>初始代码里它还是普通文字。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>你好，世界</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 找标签",
     "where": "改 <code>&lt;p&gt;…&lt;/p&gt;</code> 这一行",
     "why": "HTML 用「标签」给文字规定身份。p 是段落，h1 是大标题。"
    },
    {
     "t": "第 2 层 · 换标签",
     "where": "把 p 换成 h1，两个都要换（开始和结束）",
     "why": "标签成对出现，<code>&lt;h1&gt;内容&lt;/h1&gt;</code>，漏掉结尾会连带影响后面的内容。"
    },
    {
     "t": "第 3 层 · 完整写法",
     "where": "整行变成 <code>&lt;h1&gt;你好，世界&lt;/h1&gt;</code>",
     "why": "h1~h6 是六级标题，数字越小字越大；一页通常只用一个 h1。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点「运行」后看预览",
     "why": "改对了的表现：文字明显变大变粗，上下各多出一段空白。如果大小没变，多半是标签没写对或漏了闭合。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "检查开始和结束标签是否成对",
     "why": "只改开头没改结尾、把 h1 写成 H1（浏览器能认但不规范）、或者在 <style> 里写 HTML 标签——这几种都会让页面看起来没变。"
    }
   ],
   "terms": [
    {
     "cn": "标题标签",
     "en": "<h1>…</h1>",
     "what": "一级标题，页面里最大的标题。",
     "use": "包住「你好，世界」"
    },
    {
     "cn": "段落标签",
     "en": "<p>…</p>",
     "what": "一段文字，前后会自动留空行。",
     "use": "初始代码用的就是它"
    },
    {
     "cn": "标签成对",
     "en": "<x>内容</x>",
     "what": "绝大多数标签要成对出现，一个开一个闭。",
     "use": "别只改开始标签"
    }
   ],
   "reference": "<h1>你好，世界</h1>\n<!-- h1 是一级标题：字更大更粗，一个页面通常只用一次 -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "把这里的 p 换成 h1"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-02",
   "lv": 1,
   "type": "code",
   "title": "两段文字，中间空一行",
   "task": "屏幕上有两句话，现在挤在一起。请让它们变成<b>两个独立段落</b>，中间自动空一行。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n你好，我是第一段。你好，我是第二段。\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 为什么会挤在一起",
     "where": "看 body 里的那一行",
     "why": "没有标签的文字属于「裸文本」，浏览器会当成一段连续内容。"
    },
    {
     "t": "第 2 层 · 用什么分开",
     "where": "分别用 <code>&lt;p&gt;</code> 包住两句话",
     "why": "p 是段落，浏览器会在段落前后自动加间距，不用自己敲空行。"
    },
    {
     "t": "第 3 层 · 别用 <br> 代替",
     "where": "两句话各包一个 p",
     "why": "<code>&lt;br&gt;</code> 只是换行，不产生段落间距；而且它不需要闭合。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "预览里看两句话之间有没有空行",
     "why": "段落之间会有可见的间距；如果还是紧紧贴在一起，说明你只用了 <br> 或根本没加标签。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别把两段包在同一个 p 里",
     "why": "<p>第一段<br>第二段</p> 只有换行没有分段，正确写法是两个独立的 p。"
    }
   ],
   "terms": [
    {
     "cn": "段落",
     "en": "<p>…</p>",
     "what": "一段文字，前后自带间距。",
     "use": "把两句话分开"
    },
    {
     "cn": "换行",
     "en": "<br>",
     "what": "只换行，不分段，不需要结束标签。",
     "use": "本题不要用它"
    },
    {
     "cn": "裸文本",
     "en": "plain text",
     "what": "没有标签包着的文字。",
     "use": "初始代码就是这种情况"
    }
   ],
   "reference": "<p>你好，我是第一段。</p>\n<p>你好，我是第二段。</p>\n<!-- 两个独立的 p，浏览器会自动在段落之间留空行 -->",
   "lineMap": [
    {
     "where": "你好，我是第一段",
     "line": "第 11 行",
     "what": "这行裸文本，拆成两个 p"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-03",
   "lv": 1,
   "type": "code",
   "title": "做一个能点的链接",
   "task": "把「点我去百度」变成链接，点击后打开 <code>https://www.baidu.com</code>。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>点我去百度</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 链接是哪个标签",
     "where": "把 p 换成 a",
     "why": "<code>&lt;a&gt;</code> 是 anchor（锚）的缩写，就是超链接。"
    },
    {
     "t": "第 2 层 · 地址写在哪",
     "where": "开始标签里加属性：<code>href=\"网址\"</code>",
     "why": "href 是 hypertext reference，告诉浏览器「点了去哪」。"
    },
    {
     "t": "第 3 层 · 完整写法",
     "where": "<code>&lt;a href=\"https://www.baidu.com\"&gt;点我去百度&lt;/a&gt;</code>",
     "why": "网址必须带 https://，否则浏览器会当成站内相对路径。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "运行后把鼠标移到文字上",
     "why": "变成蓝色带下划线、鼠标变手型、点下去能跳转——三个都对才算成功。只看颜色变了其实不算。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "网址必须完整",
     "why": "写 www.baidu.com 会被当成当前目录下的文件，必须写 https://www.baidu.com。"
    }
   ],
   "terms": [
    {
     "cn": "超链接",
     "en": "<a>",
     "what": "点一下就跳转的元素。",
     "use": "做「点我去百度」"
    },
    {
     "cn": "链接地址",
     "en": "href",
     "what": "href 属性写目标网址。",
     "use": "填 https://www.baidu.com"
    },
    {
     "cn": "新窗口打开",
     "en": "target=\"_blank\"",
     "what": "让链接在新标签页打开。",
     "use": "可选，本题不要求"
    }
   ],
   "reference": "<a href=\"https://www.baidu.com\">点我去百度</a>",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "这行整个换成 a 标签"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-04",
   "lv": 2,
   "type": "code",
   "title": "插入一张图片",
   "task": "用 <code>&lt;img&gt;</code> 插入一张图片，地址用 <code>https://picsum.photos/300/200</code>，并写上替代文字「示例图片」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>下面应该有一张图：</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · img 是自闭合的",
     "where": "在 p 后面加一行 <code>&lt;img&gt;</code>",
     "why": "图片没有内容，所以只有开始标签，不写 <code>&lt;/img&gt;</code>。"
    },
    {
     "t": "第 2 层 · 地址和替代文字",
     "where": "<code>src=\"网址\" alt=\"替代文字\"</code>",
     "why": "src 是图片来源；alt 在图片加载失败或读屏时显示，是必填项。"
    },
    {
     "t": "第 3 层 · 完整写法",
     "where": "<code>&lt;img src=\"https://picsum.photos/300/200\" alt=\"示例图片\"&gt;</code>",
     "why": "加了 width 属性还能限制大小，但本题只用 src 和 alt 就够。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "预览里出现一张 300×200 的图",
     "why": "如果显示的是一个破图标或「示例图片」四个字，说明 src 地址有误（断网也会这样）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "img 不要写结束标签",
     "why": "<img></img> 不规范；另外 alt 不是可有可无，图片加载失败时它就顶上来显示。"
    }
   ],
   "terms": [
    {
     "cn": "图片",
     "en": "<img>",
     "what": "自闭合标签，靠 src 指定来源。",
     "use": "插入示例图"
    },
    {
     "cn": "图片来源",
     "en": "src",
     "what": "source，图片地址。",
     "use": "https://picsum.photos/300/200"
    },
    {
     "cn": "替代文字",
     "en": "alt",
     "what": "图片加载失败时显示的文字，也是无障碍必填项。",
     "use": "示例图片"
    },
    {
     "cn": "自闭合标签",
     "en": "void element",
     "what": "没有结束标签的元素，如 img、br、input。",
     "use": "别写 </img>"
    }
   ],
   "reference": "<img src=\"https://picsum.photos/300/200\" alt=\"示例图片\">",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "在这一行后面加 img"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-05",
   "lv": 1,
   "type": "code",
   "title": "做一个购物清单（无序列表）",
   "task": "用无序列表列出三样东西：苹果、香蕉、牛奶。每条前面要有小圆点。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>我的购物清单：</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 列表是两个标签配合",
     "where": "外层 <code>&lt;ul&gt;</code>，里面每项 <code>&lt;li&gt;</code>",
     "why": "ul 是 unordered list（无序列表），li 是 list item（列表项）。"
    },
    {
     "t": "第 2 层 · 结构怎么写",
     "where": "<code>&lt;ul&gt;&lt;li&gt;苹果&lt;/li&gt;…&lt;/ul&gt;</code>",
     "why": "li 必须写在 ul 里面，不能直接放在 body 里。"
    },
    {
     "t": "第 3 层 · 三条项目",
     "where": "三个 li，分别写苹果、香蕉、牛奶",
     "why": "圆点是 ul 自带的样式，不用自己加符号。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "预览里应该看到三个带圆点的条目",
     "why": "如果圆点没了或挤成一行，检查 li 是不是写在 ul 外面。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "li 必须在 ul/ol 里面",
     "why": "直接把 li 放在 body 里，浏览器虽然能显示，但结构是错的，样式也会怪。"
    }
   ],
   "terms": [
    {
     "cn": "无序列表",
     "en": "<ul>",
     "what": "带圆点的列表，顺序不重要。",
     "use": "包住三个 li"
    },
    {
     "cn": "列表项",
     "en": "<li>",
     "what": "列表里的一条。",
     "use": "苹果 / 香蕉 / 牛奶"
    },
    {
     "cn": "有序列表",
     "en": "<ol>",
     "what": "带数字的列表，顺序重要。",
     "use": "下一题会用到"
    }
   ],
   "reference": "<ul>\n  <li>苹果</li>\n  <li>香蕉</li>\n  <li>牛奶</li>\n</ul>\n<!-- ul 里放 li；圆点是 ul 自带的，不用手写符号 -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "下面加 ul 和三个 li"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-06",
   "lv": 2,
   "type": "code",
   "title": "步骤清单（有序列表 + 嵌套）",
   "task": "做一个带编号的步骤：① 打开冰箱 ② 拿出牛奶 ③ 关上冰箱。<br>其中「关上冰箱」要缩进成第 2 步的子项（嵌套列表）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>做一件事的步骤：</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 编号用 ol",
     "where": "外层用 <code>&lt;ol&gt;</code> 而不是 ul",
     "why": "ol 是 ordered list，会自动编号 1、2、3。"
    },
    {
     "t": "第 2 层 · 嵌套怎么写",
     "where": "在「拿出牛奶」的 li 里面，再放一个 ol/ul",
     "why": "列表可以嵌套，子列表写在父 li 的内部（li 结束标签之前）。"
    },
    {
     "t": "第 3 层 · 结构顺序",
     "where": "<code>&lt;li&gt;拿出牛奶&lt;ul&gt;&lt;li&gt;关上冰箱&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;</code>",
     "why": "注意 li 的闭合位置：先闭合子列表，再闭合父 li。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "预览里应有 1、2、3 三个编号",
     "why": "第三项如果没缩进，说明子列表没有写在「拿出牛奶」这个 li 的内部。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "父子 li 的闭合顺序",
     "why": "先闭合子列表 </ul>，再闭合父 li </li>；顺序倒了浏览器会自己猜，结果往往错位。"
    }
   ],
   "terms": [
    {
     "cn": "有序列表",
     "en": "<ol>",
     "what": "自动编号的列表。",
     "use": "三个步骤"
    },
    {
     "cn": "列表项",
     "en": "<li>",
     "what": "列表中的一条，可以再装列表。",
     "use": "嵌套就靠它"
    },
    {
     "cn": "嵌套",
     "en": "nested list",
     "what": "列表里的列表，表示从属关系。",
     "use": "「关上冰箱」属于第二步"
    }
   ],
   "reference": "<ol>\n  <li>打开冰箱</li>\n  <li>拿出牛奶\n    <ul><li>关上冰箱</li></ul>\n  </li>\n</ol>\n<!-- ol 自动编号；子列表写在父 li 的内部，先闭合子列表再闭合父 li -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "下面换成 ol + 嵌套 ul"
    }
   ],
   "topic": "基础标签",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "html-07",
   "lv": 3,
   "type": "code",
   "title": "做一个两行两列的小表格",
   "task": "用 <code>&lt;table&gt;</code> 做一个表格：表头是「姓名 / 年龄」，两行数据是「小明 / 12」和「小红 / 11」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>学生表：</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 表格的三层结构",
     "where": "table 包 tr，tr 包 td",
     "why": "table 是表格，tr 是行（table row），td 是单元格（table data）。"
    },
    {
     "t": "第 2 层 · 表头用 th",
     "where": "第一行用 <code>&lt;th&gt;</code> 代替 td",
     "why": "th 是表头单元格，默认加粗居中，语义上表示「这一列是什么」。"
    },
    {
     "t": "第 3 层 · 行数要对",
     "where": "一共 3 个 tr：表头 1 行 + 数据 2 行",
     "why": "每行的 td/th 数量要一致，否则列会错位。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数一数预览里是 3 行 2 列",
     "why": "每行格子数必须一样；如果某行多一块，就是那一行的 td 数量写错了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "表头和数据行要分清",
     "why": "表头用 th、数据用 td；全用 td 也能显示，但语义和加粗效果就没了。"
    }
   ],
   "terms": [
    {
     "cn": "表格",
     "en": "<table>",
     "what": "表格容器。",
     "use": "整个表"
    },
    {
     "cn": "行",
     "en": "<tr>",
     "what": "table row，一行。",
     "use": "表头行 + 两个数据行"
    },
    {
     "cn": "单元格",
     "en": "<td>",
     "what": "table data，一个格子。",
     "use": "小明 / 12 等"
    },
    {
     "cn": "表头单元格",
     "en": "<th>",
     "what": "加粗居中的标题格。",
     "use": "姓名 / 年龄"
    }
   ],
   "reference": "<table border=\"1\">\n  <tr><th>姓名</th><th>年龄</th></tr>\n  <tr><td>小明</td><td>12</td></tr>\n  <tr><td>小红</td><td>11</td></tr>\n</table>\n<!-- table 包 tr，tr 包 td；第一行用 th 做表头 -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "下面加 table"
    }
   ],
   "topic": "表格与表单",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "html-08",
   "lv": 3,
   "type": "code",
   "title": "做一个输入框（带说明文字）",
   "task": "做一个输入框，前面有说明文字「你的名字：」。<br>要求点击说明文字也能聚焦到输入框（用 <code>&lt;label&gt;</code>）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>你的名字：<input></p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · label 的作用",
     "where": "用 <code>&lt;label&gt;</code> 包住「你的名字：」",
     "why": "label 关联输入框后，点文字就能聚焦输入框，对手机和读屏都更友好。"
    },
    {
     "t": "第 2 层 · 怎么关联",
     "where": "两种方式：包住整个 input，或用 <code>for=\"id\"</code> 对应 input 的 id",
     "why": "最省事的是把 input 放进 label 里面，不用写 id。"
    },
    {
     "t": "第 3 层 · 完整写法",
     "where": "<code>&lt;label&gt;你的名字：&lt;input type=\"text\"&gt;&lt;/label&gt;</code>",
     "why": "type=\"text\" 是单行文本输入框，也是 input 的默认类型。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点一下「你的名字：」这几个字",
     "why": "光标应该跳进输入框。点文字没反应，就是 label 没把 input 包住、或者 for 和 id 对不上。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "for 和 id 必须完全一致",
     "why": "<label for=\"name\"> 要配 <input id=\"name\">，大小写和拼写差一个字符都不行。"
    }
   ],
   "terms": [
    {
     "cn": "标签",
     "en": "<label>",
     "what": "输入框的说明文字，点了能聚焦。",
     "use": "包住「你的名字：」和 input"
    },
    {
     "cn": "输入框",
     "en": "<input>",
     "what": "自闭合标签，用 type 决定类型。",
     "use": "type=\"text\""
    },
    {
     "cn": "文本类型",
     "en": "type=\"text\"",
     "what": "单行文字输入。",
     "use": "名字输入框"
    }
   ],
   "reference": "<label>你的名字：<input type=\"text\"></label>\n<!-- input 放进 label 里，点文字就能聚焦输入框 -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "把这一行换成 label 包 input"
    }
   ],
   "topic": "表格与表单",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "html-09",
   "lv": 2,
   "type": "code",
   "title": "做一个下拉选择",
   "task": "做一个下拉框，能选「红色 / 绿色 / 蓝色」，默认显示红色。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  \n</style>\n</head>\n<body>\n<p>选一个颜色：</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 两个标签配合",
     "where": "外层 <code>&lt;select&gt;</code>，每个选项 <code>&lt;option&gt;</code>",
     "why": "select 是下拉框，option 是里面的选项。"
    },
    {
     "t": "第 2 层 · 默认值怎么设",
     "where": "在「红色」的 option 上加 <code>selected</code>",
     "why": "selected 表示「一开始就选它」，不写的话默认选第一个。"
    },
    {
     "t": "第 3 层 · 完整结构",
     "where": "<code>&lt;select&gt;&lt;option selected&gt;红色&lt;/option&gt;…&lt;/select&gt;</code>",
     "why": "option 的 value 属性可以单独设置，不写就用显示文字当值。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点开下拉框，应该有三个选项",
     "why": "默认显示红色；如果没有「selected」，浏览器通常默认选第一个，所以看起来一样——要改一下顺序才测得出来。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "option 要写在 select 里",
     "why": "写成并列的两个标签，选项就不会出现在下拉框里。"
    }
   ],
   "terms": [
    {
     "cn": "下拉框",
     "en": "<select>",
     "what": "点开出现选项列表。",
     "use": "包住三个 option"
    },
    {
     "cn": "选项",
     "en": "<option>",
     "what": "下拉框里的一项。",
     "use": "红 / 绿 / 蓝"
    },
    {
     "cn": "默认选中",
     "en": "selected",
     "what": "让某一项一开始就被选中。",
     "use": "加在「红色」上"
    }
   ],
   "reference": "<select>\n  <option selected>红色</option>\n  <option>绿色</option>\n  <option>蓝色</option>\n</select>\n<!-- select 包 option；selected 表示默认选中这一项 -->",
   "lineMap": [
    {
     "where": "&lt;p>",
     "line": "第 11 行",
     "what": "下面加 select"
    }
   ],
   "topic": "表格与表单",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "html-10",
   "lv": 2,
   "type": "choice",
   "title": "单选和复选，用哪个？",
   "task": "要做「选一个性别」和「选多个爱好」，分别该用哪种 input？",
   "options": [
    "性别用 radio，爱好用 checkbox",
    "性别用 checkbox，爱好用 radio",
    "两个都用 radio",
    "两个都用 checkbox"
   ],
   "correct": 0,
   "explain": "radio 是单选框（一组里只能选一个），checkbox 是复选框（能选多个）。",
   "hints": [
    {
     "t": "第 1 层 · 名字本身有提示",
     "where": "看两个英文词的差别",
     "why": "radio 来自老式收音机按钮：按下一个，其他的会弹起——互斥；checkbox 是打勾，可以勾很多个。"
    },
    {
     "t": "第 2 层 · 怎么让它们「一组」",
     "where": "同名的 <code>name</code> 属性让 radio 互斥",
     "why": "name 相同的 radio 属于同一组，选新的会取消旧的。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "性别互斥 → radio；爱好可多选 → checkbox。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "回到概念自问一遍",
     "why": "问自己：这三个性别能同时选中吗？如果能，那 radio 没设同名 name。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "radio 不同名就不互斥",
     "why": "两个 radio 都叫 gender 才会互斥；名字不同就是两组，各选一个。"
    }
   ],
   "terms": [
    {
     "cn": "单选框",
     "en": "input type=\"radio\"",
     "what": "一组里只能选一个。",
     "use": "选性别"
    },
    {
     "cn": "复选框",
     "en": "input type=\"checkbox\"",
     "what": "可以选多个。",
     "use": "选爱好"
    },
    {
     "cn": "分组名",
     "en": "name 属性",
     "what": "同名的 radio 属于同一组。",
     "use": "决定互斥范围"
    }
   ],
   "topic": "表格与表单",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "html-11",
   "lv": 2,
   "type": "code",
   "title": "用 class 给两段文字上色",
   "task": "页面上有两个 p，只给其中一个加 class=\"red\"，让它变红。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .red { color: red; }\n</style>\n</head>\n<body>\n<p class=\"red\">我是红色的</p>\n<p>我是普通颜色</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · class 是什么",
     "where": "看 CSS 里的 <code>.red { }</code>",
     "why": "点开头是 class 选择器，它只匹配 class=\\&quot;red\\&quot; 的元素。"
    },
    {
     "t": "第 2 层 · 检查哪里没对上",
     "where": "确认第一个 p 有 class=\"red\"，第二个没有",
     "why": "class 写在开始标签里，多个 class 用空格分隔。"
    },
    {
     "t": "第 3 层 · 结果",
     "where": "运行后第一行变红，第二行不变",
     "why": "这就是 class 的价值：同一批元素里，只挑你要改的那几个。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看预览里第一行是不是红色",
     "why": "第二行必须保持原色。如果两行都红，说明 CSS 写成了 p { }，而不是 .red { }。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "选择器的点是关键",
     "why": "p 是选所有段落，.red 才是选 class；漏掉那个点，整页都会变色。"
    }
   ],
   "terms": [
    {
     "cn": "类选择器",
     "en": ".red",
     "what": "匹配 class=\"red\" 的元素。",
     "use": "只给一段上色"
    },
    {
     "cn": "class 属性",
     "en": "class=\"red\"",
     "what": "给元素贴标签，可以被多条规则复用。",
     "use": "写在 p 的开始标签里"
    },
    {
     "cn": "颜色",
     "en": "color",
     "what": "文字颜色。",
     "use": "color: red"
    }
   ],
   "reference": "<p class=\"red\">我是红色的</p>\n<p>我是普通颜色</p>\n\nCSS:\n.red { color: red; }\n<!-- .red 只匹配 class=\"red\" 的元素，所以第二段不受影响 -->",
   "lineMap": [
    {
     "where": ".red {",
     "line": "第 7 行",
     "what": "规则已有，检查第一个 p 的 class"
    }
   ],
   "topic": "选择器与样式",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "html-12",
   "lv": 3,
   "type": "choice",
   "title": "id 和 class，谁更「重」？",
   "task": "同一元素同时被 <code>#box { color: red }</code> 和 <code>.box { color: blue }</code> 命中，最终是什么颜色？",
   "options": [
    "红色（id 优先级更高）",
    "蓝色（class 写在后面）",
    "看哪个写在前面",
    "随机"
   ],
   "correct": 0,
   "explain": "id 选择器权重 100，class 选择器权重 10；权重高的赢，和书写顺序无关（顺序只影响同权重时）。",
   "hints": [
    {
     "t": "第 1 层 · 优先级是什么",
     "where": "不用写代码，回忆概念",
     "why": "多个规则命中同一元素时，浏览器按「权重」决定听谁的，权重相同才看谁写在后面。"
    },
    {
     "t": "第 2 层 · 权重怎么算",
     "where": "id=100，class=10，标签=1",
     "why": "所以 #box 的权重 100 > .box 的 10，红色赢。"
    },
    {
     "t": "第 3 层 · 实践建议",
     "where": "选第一个",
     "why": "正因为 id 权重太高、难覆盖，实际项目里样式一般都用 class，id 留给锚点和 JS。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "记住「权重大的赢」",
     "why": "别被书写顺序骗了：顺序只在权重相同时才起作用。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "不要用 !important 救场",
     "why": "它会让后面的样式都失效，越写越乱；正确做法是理清选择器层级。"
    }
   ],
   "terms": [
    {
     "cn": "id 选择器",
     "en": "#box",
     "what": "匹配 id=\"box\" 的唯一元素，权重 100。",
     "use": "本题的红字"
    },
    {
     "cn": "类选择器",
     "en": ".box",
     "what": "匹配 class 含 box 的元素，权重 10。",
     "use": "本题的蓝字"
    },
    {
     "cn": "权重",
     "en": "specificity",
     "what": "选择器的「分量」，决定冲突时听谁。",
     "use": "id 赢 class"
    },
    {
     "cn": "覆盖",
     "en": "override",
     "what": "用更高权重或 !important 改写样式。",
     "use": "不建议滥用 !important"
    }
   ],
   "topic": "选择器与样式",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "html-13",
   "lv": 3,
   "type": "code",
   "title": "盒模型：留白与边框",
   "task": "让卡片：内边距 16px、四周外边距 20px、1px 灰色边框、圆角 8px。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .card { background: #fdf1e8; }\n</style>\n</head>\n<body>\n<div class=\"card\">我是卡片</div>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 三个间距属性别混",
     "where": "padding / margin / border 分别写",
     "why": "padding 是「内边距」（内容到边框），margin 是「外边距」（边框到别人），border 是边框本身。"
    },
    {
     "t": "第 2 层 · 一条声明搞定四边",
     "where": "<code>padding: 16px;</code> 表示四边都是 16px",
     "why": "也可以写四个值：上 右 下 左，按顺时针。"
    },
    {
     "t": "第 3 层 · 完整写法",
     "where": "padding:16px; margin:20px; border:1px solid #ddd; border-radius:8px;",
     "why": "border 的简写顺序是「宽度 样式 颜色」，缺一不可。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看卡片四周",
     "why": "卡片内部文字离边框有 16px 空隙（padding），卡片外面离页面边缘 20px（margin）。两者位置不同，别写反。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "border 三要素不能少",
     "why": "只写 1px 不写样式（solid），边框根本不显示；这是最常见的「我明明写了却没效果」。"
    }
   ],
   "terms": [
    {
     "cn": "内边距",
     "en": "padding",
     "what": "内容与边框之间的距离。",
     "use": "16px"
    },
    {
     "cn": "外边距",
     "en": "margin",
     "what": "元素与周围元素的距离。",
     "use": "20px"
    },
    {
     "cn": "边框",
     "en": "border",
     "what": "简写：宽度 样式 颜色。",
     "use": "1px solid #ddd"
    },
    {
     "cn": "圆角",
     "en": "border-radius",
     "what": "把四个角变圆。",
     "use": "8px"
    },
    {
     "cn": "盒模型",
     "en": "box model",
     "what": "内容+内边距+边框+外边距四层。",
     "use": "理解卡片尺寸怎么算"
    }
   ],
   "reference": ".card {\n  background: #fdf1e8;\n  padding: 16px;\n  margin: 20px;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}",
   "lineMap": [
    {
     "where": ".card {",
     "line": "第 7 行",
     "what": "在这个规则里加四条声明"
    }
   ],
   "topic": "选择器与样式",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "html-14",
   "lv": 2,
   "type": "code",
   "title": "调整文字样式",
   "task": "让标题字号 24px、加粗、橙色（#dd7a4e）；让正文 14px、深灰色（#555）、行高 1.8。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .t { } .p { }\n</style>\n</head>\n<body>\n<h2 class=\"t\">标题</h2>\n<p class=\"p\">这是一段正文，用来检查字号和行高。</p>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 字号和加粗",
     "where": ".t 里写 <code>font-size: 24px;</code> 和 <code>font-weight: 700;</code>",
     "why": "font-weight 700 等于 bold；h2 本身已加粗，写一遍更明确。"
    },
    {
     "t": "第 2 层 · 颜色和行高",
     "where": ".p 里写 color、font-size、line-height",
     "why": "line-height 不带单位时表示「字号的倍数」，1.8 就是 1.8 倍行距。"
    },
    {
     "t": "第 3 层 · 完整",
     "where": "见参考答案，注意每条声明以分号结尾",
     "why": "少个分号会让下一条声明失效，这是新手最常见的错。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比标题和正文的大小、颜色",
     "why": "标题应明显更大更粗且是橙色；正文偏小、偏灰、行距舒展。全一样说明选择器没命中。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "检查分号",
     "why": "少一个分号，它后面那条声明会被忽略；浏览器一般不报错，所以很难发现。"
    }
   ],
   "terms": [
    {
     "cn": "字号",
     "en": "font-size",
     "what": "文字大小。",
     "use": "24px / 14px"
    },
    {
     "cn": "字重",
     "en": "font-weight",
     "what": "粗细，400 正常、700 加粗。",
     "use": "标题加粗"
    },
    {
     "cn": "行高",
     "en": "line-height",
     "what": "行与行之间的距离。",
     "use": "正文 1.8"
    },
    {
     "cn": "颜色",
     "en": "color",
     "what": "文字颜色，可用 #hex 或颜色名。",
     "use": "#dd7a4e / #555"
    }
   ],
   "reference": ".t {\n  font-size: 24px;\n  font-weight: 700;\n  color: #dd7a4e;\n}\n.p {\n  font-size: 14px;\n  color: #555;\n  line-height: 1.8;\n}",
   "lineMap": [
    {
     "where": ".t {",
     "line": "第 7 行",
     "what": "标题规则：字号/字重/颜色"
    }
   ],
   "topic": "选择器与样式",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "html-15",
   "lv": 2,
   "type": "code",
   "title": "给按钮做背景和圆角",
   "task": "把按钮做成：橙色渐变背景、白色文字、圆角 999px（胶囊形）、去掉默认边框、内边距 10px 20px。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .btn { background: #dd7a4e; color: #fff; }\n</style>\n</head>\n<body>\n<button class=\"btn\">点我</button>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 胶囊形怎么来",
     "where": "<code>border-radius: 999px;</code>",
     "why": "圆角半径大于高度一半时，浏览器会按「最大可能的圆角」处理，于是变成两端半圆。"
    },
    {
     "t": "第 2 层 · 渐变背景",
     "where": "<code>background: linear-gradient(135deg, #e2794f, #dd7a4e);</code>",
     "why": "linear-gradient 是函数，括号里先写角度，再写颜色停靠点。"
    },
    {
     "t": "第 3 层 · 去掉边框 + 内边距",
     "where": "<code>border: 0; padding: 10px 20px;</code>",
     "why": "按钮默认有边框，不清掉会看到一圈灰线；上下 10、左右 20 让它更饱满。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看按钮是不是胶囊形",
     "why": "两端是半圆、没有灰边框、文字白色居中；有灰线说明 border:0 没生效或被别的规则覆盖。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "渐变别写成 background: orange",
     "why": "linear-gradient 是函数，括号和逗号都不能少，写错整条声明会被丢弃。"
    }
   ],
   "terms": [
    {
     "cn": "圆角",
     "en": "border-radius",
     "what": "radius 大于高度一半时成胶囊。",
     "use": "999px"
    },
    {
     "cn": "渐变",
     "en": "linear-gradient(...)",
     "what": "两个以上颜色的平滑过渡。",
     "use": "橙色渐变背景"
    },
    {
     "cn": "内边距",
     "en": "padding",
     "what": "简写：上下 左右。",
     "use": "10px 20px"
    },
    {
     "cn": "去边框",
     "en": "border: 0",
     "what": "把默认边框宽度设为 0。",
     "use": "去掉灰线"
    }
   ],
   "reference": ".btn {\n  background: linear-gradient(135deg, #e2794f, #dd7a4e);\n  color: #fff;\n  border: 0;\n  border-radius: 999px;\n  padding: 10px 20px;\n}",
   "lineMap": [
    {
     "where": ".btn {",
     "line": "第 7 行",
     "what": "按钮规则：背景/圆角/边框/内边距"
    }
   ],
   "topic": "选择器与样式",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "html-16",
   "lv": 3,
   "type": "choice",
   "title": "怎么让一个 div 水平居中？",
   "task": "一个固定宽度 300px 的 div，怎么让它水平居中？选出所有可行做法。",
   "options": [
    "margin: 0 auto;（配合固定宽度）",
    "text-align: center;（父元素上写）",
    "display: inline-block; + 父元素 text-align: center",
    "以上都可以"
   ],
   "correct": 3,
   "explain": "三种都能实现：块级元素用 margin auto；父元素 text-align 对行内/行内块内容生效；inline-block 就是把块变成行内块。",
   "hints": [
    {
     "t": "第 1 层 · 有没有宽度",
     "where": "注意题目说「固定宽度」",
     "why": "margin auto 生效的前提是元素有确定的宽度，否则它会撑满父元素，居中看不出来。"
    },
    {
     "t": "第 2 层 · text-align 管谁",
     "where": "它写在父元素上，影响的是行内内容",
     "why": "所以对普通块级 div 无效，除非把它变成 inline-block。"
    },
    {
     "t": "第 3 层 · 选哪个",
     "where": "选「以上都可以」",
     "why": "三种是不同年代的写法，现代项目更常用 flex 或 margin auto。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "自己复述三种方法的前提",
     "why": "margin auto 要固定宽度；text-align 要作用在父元素且子元素是行内/行内块；flex 最通用。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "块级元素直接 text-align 无效",
     "why": "因为 text-align 管的是行内内容，块级 div 会撑满整行，看起来没居中。"
    }
   ],
   "terms": [
    {
     "cn": "自动外边距",
     "en": "margin: 0 auto",
     "what": "左右 auto 平分剩余空间，实现块级居中。",
     "use": "固定宽度时最常用"
    },
    {
     "cn": "行内块",
     "en": "display: inline-block",
     "what": "像行内元素一样排列，但能设宽高。",
     "use": "配合 text-align 居中"
    },
    {
     "cn": "弹性居中",
     "en": "display:flex; justify-content:center",
     "what": "现代写法，不需要固定宽度。",
     "use": "更推荐的做法"
    }
   ],
   "topic": "布局与居中",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "html-17",
   "lv": 3,
   "type": "code",
   "title": "让两张卡片并排（flex 入门）",
   "task": "让两张卡片左右排列、间距 12px、各占一半，窗口窄于 900px 时改成上下排。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .wrap { padding: 16px; }\n.card { background: #fdf1e8; border: 1px solid #f4d9c8; border-radius: 12px; padding: 20px; }\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n  <div class=\"card\">卡片一</div>\n  <div class=\"card\">卡片二</div>\n</div>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 谁发号施令",
     "where": "改 .wrap，不是 .card",
     "why": "在 CSS 里「怎么排」由父容器决定；告诉容器横着排，子元素自然并排。"
    },
    {
     "t": "第 2 层 · 容器加两行",
     "where": ".wrap 里加 <code>display:flex; gap:12px;</code>",
     "why": "flex 让主轴默认横向；gap 负责子元素间距，边缘不留白。"
    },
    {
     "t": "第 3 层 · 各占一半",
     "where": ".card 里加 <code>flex: 1;</code>",
     "why": "flex:1 = grow:1 + shrink:1 + basis:0，两张卡平分容器宽度。"
    },
    {
     "t": "第 4 层 · 窄屏换行",
     "where": "在 </style> 之前加 <code>@media (max-width:900px){ .wrap{flex-direction:column} }</code>",
     "why": "媒体查询是条件生效：窗口 ≤900px 时主轴才变成纵向。"
    },
    {
     "t": "第 5 层 · 检查",
     "where": "点「窄屏预览」按钮看效果",
     "why": "预览默认按 1100px 计算，点窄屏才切到 420px，这样能验证媒体查询。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "分别看宽屏和窄屏",
     "why": "默认 1100px 下应并排；点「窄屏预览」后应上下排。只测一种宽度，媒体查询写没写都看不出来。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "flex 写在子元素上没用",
     "why": "display:flex 是给「容器」的；写在 .card 上只会让卡片内部变成弹性容器，两张卡还是上下排。"
    }
   ],
   "terms": [
    {
     "cn": "弹性布局",
     "en": "display: flex",
     "what": "把父元素变成弹性容器，子元素横排。",
     "use": "让两张卡并排"
    },
    {
     "cn": "间距",
     "en": "gap",
     "what": "子元素之间的空隙。",
     "use": "12px"
    },
    {
     "cn": "均分空间",
     "en": "flex: 1",
     "what": "grow/shrink/basis 的简写。",
     "use": "各占一半"
    },
    {
     "cn": "主轴方向",
     "en": "flex-direction",
     "what": "row 横排、column 竖排。",
     "use": "窄屏改 column"
    },
    {
     "cn": "媒体查询",
     "en": "@media (max-width: 900px)",
     "what": "窗口满足条件时才生效的规则。",
     "use": "窄屏换行"
    }
   ],
   "reference": ".wrap {\n  padding: 16px;\n  display: flex;\n  gap: 12px;\n}\n.card {\n  flex: 1;\n  background: #fdf1e8;\n  border: 1px solid #f4d9c8;\n  border-radius: 12px;\n  padding: 20px;\n}\n@media (max-width: 900px) {\n  .wrap { flex-direction: column; }\n}",
   "lineMap": [
    {
     "where": ".wrap {",
     "line": "第 7 行",
     "what": "加 display:flex; gap:12px;"
    },
    {
     "where": ".card {",
     "line": "第 8 行",
     "what": "加 flex: 1;"
    },
    {
     "where": "&lt;/style>",
     "line": "第 9 行",
     "what": "在这行之前加 @media 块"
    }
   ],
   "topic": "布局与居中",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "html-18",
   "lv": 4,
   "type": "code",
   "title": "flex 的对齐：横竖都居中",
   "task": "把一个小方块放在 300×200 的盒子里，要求<b>水平垂直都居中</b>。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .box { width: 300px; height: 200px; background: #fdf1e8; }\n.dot { background: #dd7a4e; color: #fff; padding: 8px 16px; border-radius: 8px; }\n</style>\n</head>\n<body>\n<div class=\"box\"><span class=\"dot\">我</span></div>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 两个方向要用两个属性",
     "where": "一个管横向（主轴），一个管纵向（交叉轴）",
     "why": "flex 里 justify-content 管主轴对齐，align-items 管交叉轴对齐。"
    },
    {
     "t": "第 2 层 · 先变容器",
     "where": ".box 加 <code>display:flex;</code>",
     "why": "不对齐之前，得先让它是弹性容器。"
    },
    {
     "t": "第 3 层 · 具体取值",
     "where": "<code>justify-content: center; align-items: center;</code>",
     "why": "两个 center 分别把内容在横、竖方向推到中间。"
    },
    {
     "t": "第 4 层 · 为什么不用 margin",
     "where": "对比一下 <code>margin:auto</code> 的写法",
     "why": "flex 容器里子元素用 margin:auto 也能居中，但两个 center 更直观、更好读。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看小方块是否在正中间",
     "why": "水平垂直都要居中。只有水平居中说明只写了 justify-content，漏了 align-items。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "容器要有确定高度",
     "why": "没有 height 时容器高度由内容决定，垂直居中看不出任何效果。"
    }
   ],
   "terms": [
    {
     "cn": "主轴对齐",
     "en": "justify-content",
     "what": "横向对齐（默认主轴是横向）。",
     "use": "水平居中"
    },
    {
     "cn": "交叉轴对齐",
     "en": "align-items",
     "what": "纵向对齐。",
     "use": "垂直居中"
    },
    {
     "cn": "居中",
     "en": "center",
     "what": "把内容推到中间。",
     "use": "两个属性都用它"
    }
   ],
   "reference": ".box {\n  width: 300px;\n  height: 200px;\n  background: #fdf1e8;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}",
   "lineMap": [
    {
     "where": ".box {",
     "line": "第 7 行",
     "what": "加 display:flex + 两个 align"
    }
   ],
   "topic": "布局与居中",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "html-19",
   "lv": 4,
   "type": "code",
   "title": "响应式：小屏时改字号",
   "task": "让标题在宽屏是 32px，窗口窄于 600px 时变成 20px；并且小屏时文字变蓝色。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .title { font-size: 32px; }\n</style>\n</head>\n<body>\n<h1 class=\"title\">响应式标题</h1>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 一个规则写两遍",
     "where": "基础样式写在外面，小屏样式写进 @media 里",
     "why": "媒体查询里的规则只在条件满足时参与计算，条件不满足就用外面的。"
    },
    {
     "t": "第 2 层 · 媒体查询写法",
     "where": "<code>@media (max-width: 600px) { .title { … } }</code>",
     "why": "max-width 的意思是「最大宽度不超过 600px」时生效。"
    },
    {
     "t": "第 3 层 · 两条声明",
     "where": "里面写 font-size: 20px; color: blue;",
     "why": "媒体查询不改变基础规则，只是在特定宽度覆盖同名属性。"
    },
    {
     "t": "第 4 层 · 顺序很重要",
     "where": "@media 写在 .title 规则之后",
     "why": "同权重下后写的赢；如果写在前面，可能被后面的基础样式覆盖。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "切到窄屏预览看字号和颜色",
     "why": "宽屏 32px 黑色，窄屏 20px 蓝色；如果窄屏没变，多半是 @media 写在了基础规则前面被覆盖。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "max-width 与 min-width 别搞反",
     "why": "max-width:600px 表示「≤600 生效」，min-width 是「≥600 生效」，方向完全不同。"
    }
   ],
   "terms": [
    {
     "cn": "媒体查询",
     "en": "@media",
     "what": "按屏幕宽度等条件应用样式。",
     "use": "窄屏改字号"
    },
    {
     "cn": "最大宽度",
     "en": "max-width: 600px",
     "what": "屏幕 ≤600px 时生效。",
     "use": "手机尺寸"
    },
    {
     "cn": "覆盖",
     "en": "override",
     "what": "后写的同权重规则生效。",
     "use": "媒体查询写在后面"
    }
   ],
   "reference": ".title { font-size: 32px; }\n\n@media (max-width: 600px) {\n  .title {\n    font-size: 20px;\n    color: blue;\n  }\n}\n<!-- 基础规则写外面，媒体查询写后面：同权重时后写的生效 -->",
   "lineMap": [
    {
     "where": ".title {",
     "line": "第 7 行",
     "what": "基础字号写在这里"
    },
    {
     "where": "&lt;/style>",
     "line": "第 8 行",
     "what": "在这行之前加 @media 块"
    }
   ],
   "topic": "响应式",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "html-20",
   "lv": 5,
   "type": "code",
   "title": "综合：做一个卡片列表页",
   "task": "做一个 3 张卡片的列表：每张卡有标题、一句描述；卡片横向排列、自动换行、间距 16px；窄于 700px 时变成单列。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 20px; }\n  .list { padding: 16px; }\n.card { background: #fdf1e8; border: 1px solid #f4d9c8; border-radius: 12px; padding: 16px; margin-bottom: 12px; }\n</style>\n</head>\n<body>\n<div class=\"list\">\n  <div class=\"card\"><h3>卡片一</h3><p>描述一</p></div>\n  <div class=\"card\"><h3>卡片二</h3><p>描述二</p></div>\n  <div class=\"card\"><h3>卡片三</h3><p>描述三</p></div>\n</div>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 先让它横排",
     "where": ".list 加 display:flex; gap:16px;",
     "why": "和前面一样，父容器决定排列方式。先把 margin-bottom 去掉，不然横排后底部还留空。"
    },
    {
     "t": "第 2 层 · 自动换行",
     "where": "加 <code>flex-wrap: wrap;</code>，并给卡片 <code>flex: 1 1 220px;</code>",
     "why": "basis 220px 表示每张至少 220px 宽，放不下就换行；grow:1 让它们在行内平分剩余空间。"
    },
    {
     "t": "第 3 层 · 窄屏单列",
     "where": "<code>@media (max-width: 700px){ .list{ flex-direction: column; } }</code>",
     "why": "主轴改纵向后，卡片自动变成上下排列，一屏一个。"
    },
    {
     "t": "第 4 层 · 卡片内部",
     "where": "给 h3 写 margin:0 0 6px，p 写 margin:0、字号小一点",
     "why": "浏览器默认的标题、段落外边距会让卡片显得很松，重置一下更整齐。"
    },
    {
     "t": "第 5 层 · 自查",
     "where": "点「窄屏预览」看是不是变成单列",
     "why": "如果没变，多半是媒体查询写在基础规则前面，被覆盖了。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "三步验收",
     "why": "①三张卡在一行且间距均匀 ②缩放/窄屏预览后变单列 ③卡片内标题和描述不要挤在一起。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "flex:1 和 flex:1 1 220px 的区别",
     "why": "flex:1 会强行平分、不换行；要自动换行必须给 flex-basis（如 1 1 220px）配合 flex-wrap:wrap。"
    }
   ],
   "terms": [
    {
     "cn": "弹性换行",
     "en": "flex-wrap: wrap",
     "what": "放不下时换到下一行。",
     "use": "一行放不下三张卡时"
    },
    {
     "cn": "弹性基准",
     "en": "flex-basis",
     "what": "子元素在 grow/shrink 前的基础宽度。",
     "use": "220px"
    },
    {
     "cn": "间距",
     "en": "gap",
     "what": "子元素之间统一留白。",
     "use": "16px"
    },
    {
     "cn": "媒体查询",
     "en": "@media (max-width: 700px)",
     "what": "小屏专用规则。",
     "use": "变单列"
    },
    {
     "cn": "重置边距",
     "en": "margin: 0",
     "what": "去掉浏览器默认外边距。",
     "use": "让卡片更紧凑"
    }
   ],
   "reference": ".list {\n  padding: 16px;\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n.card {\n  flex: 1 1 220px;\n  background: #fdf1e8;\n  border: 1px solid #f4d9c8;\n  border-radius: 12px;\n  padding: 16px;\n}\n.card h3 { margin: 0 0 6px; font-size: 15px; }\n.card p { margin: 0; font-size: 13px; color: #7a6a5a; }\n@media (max-width: 700px) {\n  .list { flex-direction: column; }\n}",
   "lineMap": [
    {
     "where": ".list {",
     "line": "第 7 行",
     "what": "加 flex / wrap / gap"
    },
    {
     "where": ".card {",
     "line": "第 8 行",
     "what": "加 flex:1 1 220px，去掉 margin-bottom"
    },
    {
     "where": "&lt;/style>",
     "line": "第 9 行",
     "what": "在这行之前加 @media 块"
    }
   ],
   "topic": "综合",
   "topicKey": "t-5",
   "group": "t-5"
  }
 ]
};
