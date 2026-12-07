window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['js'] = {
 "title": "JavaScript",
 "sub": "20 题 · 从零开始，由易到难",
 "items": [
  {
   "id": "js-01",
   "lv": 1,
   "type": "code",
   "title": "把文字显示到页面上",
   "task": "用 JavaScript 把「你好，JavaScript」写进 <code>#out</code> 这个框里。<br>提示：找到元素，改它的 <code>textContent</code>。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\n// 在这里写代码\n// 步骤：① 找到 id 是 out 的元素  ② 把 textContent 改成「你好，JavaScript」\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 先找到元素",
     "where": "在 script 里写 <code>document.getElementById('out')</code>",
     "why": "JavaScript 要操作页面，第一步永远是「拿到那个元素」，就像先找到开关。"
    },
    {
     "t": "第 2 层 · 改文字",
     "where": "拿到元素后加 <code>.textContent = '你好，JavaScript';</code>",
     "why": "textContent 是元素里的纯文本内容，赋值就等于替换。"
    },
    {
     "t": "第 3 层 · 完整代码",
     "where": "<code>document.getElementById('out').textContent = '你好，JavaScript';</code>",
     "why": "分号结尾；字符串用单引号或双引号都行，但要成对。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看 #out 框里的文字",
     "why": "应该从「（输出会显示在这里）」变成「你好，JavaScript」。没变说明脚本没执行或元素没找到。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "id 写错就静默失败",
     "why": "getElementById('out') 拼错成 'outt' 会返回 null，再 .textContent 就报错；看控制台（F12）能看到红字。"
    }
   ],
   "terms": [
    {
     "cn": "文档对象",
     "en": "document",
     "what": "代表整个网页，JS 从这里找元素。",
     "use": "操作的起点"
    },
    {
     "cn": "按 id 取元素",
     "en": "getElementById('out')",
     "what": "拿到 id=out 的那个元素。",
     "use": "找到输出框"
    },
    {
     "cn": "文本内容",
     "en": "textContent",
     "what": "元素里的纯文字，不含标签。",
     "use": "写入「你好，JavaScript」"
    }
   ],
   "reference": "document.getElementById('out').textContent = '你好，JavaScript';  // 找到 #out 这个元素",
   "lineMap": [
    {
     "where": "// 在这里写代码",
     "line": "第 16 行",
     "what": "从这行附近开始补代码"
    }
   ],
   "topic": "基础与输出",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "js-02",
   "lv": 1,
   "type": "code",
   "title": "变量和字符串拼接",
   "task": "定义两个变量 <code>name = '小明'</code>、<code>age = 12</code>，把「我叫小明，今年12岁」输出到页面上。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\n// 定义变量\nvar name = '小明';\nvar age = 12;\n\n// 拼出句子，显示到 #out\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 用加号拼",
     "where": "<code>'我叫' + name + '，今年' + age + '岁'</code>",
     "why": "加号遇到字符串就是「拼接」，不是加法。"
    },
    {
     "t": "第 2 层 · 别忘空格和逗号",
     "where": "注意中英文标点",
     "why": "字符串里的标点就是你最终看到的样子，中文逗号要写在引号里。"
    },
    {
     "t": "第 3 层 · 用模板字符串更省事",
     "where": "<code>`我叫${name}，今年${age}岁`</code>",
     "why": "反引号包起来、${} 插变量，比一堆加号好读。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "读一遍输出",
     "why": "应该是「我叫小明，今年12岁」——中文逗号、没有多余空格。如果出现 undefined，说明变量名拼错了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "数字和字符串相加",
     "why": "'年龄' + age 没问题（自动转文字），但 age + 1 是加法；想拼字就确保有一个是字符串。"
    }
   ],
   "terms": [
    {
     "cn": "变量",
     "en": "var / let",
     "what": "存数据的名字，var 是老写法，let 更推荐。",
     "use": "存名字和年龄"
    },
    {
     "cn": "字符串",
     "en": "'文字'",
     "what": "用引号包起来的文本。",
     "use": "句子片段"
    },
    {
     "cn": "模板字符串",
     "en": "`…${x}…`",
     "what": "反引号字符串，可以直接插变量。",
     "use": "拼整句"
    },
    {
     "cn": "拼接",
     "en": "+",
     "what": "字符串相加会连起来。",
     "use": "把片段拼成句子"
    }
   ],
   "reference": "var name = '小明';  // 定义名字\nvar age = 12;  // 定义年龄\ndocument.getElementById('out').textContent = `我叫${name}，今年${age}岁`;  // 用模板字符串拼整句",
   "lineMap": [
    {
     "where": "// 定义变量",
     "line": "第 16 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 17 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "基础与输出",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "js-03",
   "lv": 1,
   "type": "code",
   "title": "算一下总价",
   "task": "苹果 3 元一个，买 5 个；香蕉 2 元一个，买 4 个。算出总价并显示成「总价：23 元」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar applePrice = 3, appleCount = 5;\nvar bananaPrice = 2, bananaCount = 4;\n\n// 算总价，显示到 #out\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 先算两种各自的钱",
     "where": "<code>applePrice * appleCount</code>",
     "why": "星号是乘号，先算单项再相加，逻辑更清楚。"
    },
    {
     "t": "第 2 层 · 加起来",
     "where": "<code>var total = applePrice * appleCount + bananaPrice * bananaCount;</code>",
     "why": "计算机按「先乘除后加减」算，加括号也不会错，但这里不需要。"
    },
    {
     "t": "第 3 层 · 显示",
     "where": "<code>'总价：' + total + ' 元'</code>",
     "why": "数字和字符串相加会自动转成字符串。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "手算对一遍",
     "why": "3×5=15，2×4=8，合计 23。如果输出 1523，说明你拼的是字符串而不是做加法。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "运算符优先级",
     "why": "乘除先于加减；不确定就加括号，代码更清楚也更安全。"
    }
   ],
   "terms": [
    {
     "cn": "算术运算",
     "en": "+ - * /",
     "what": "加 减 乘 除。",
     "use": "算钱"
    },
    {
     "cn": "变量赋值",
     "en": "var total = …",
     "what": "把算好的结果存起来。",
     "use": "存总价"
    },
    {
     "cn": "数字转字符串",
     "en": "隐式转换",
     "what": "数字和字符串相加会自动变文字。",
     "use": "拼「总价：23 元」"
    }
   ],
   "reference": "var total = applePrice * appleCount + bananaPrice * bananaCount;  // 先算总价\ndocument.getElementById('out').textContent = '总价：' + total + ' 元';  // 先算总价",
   "lineMap": [
    {
     "where": "// 算总价，显示到 #out",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "基础与输出",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "js-04",
   "lv": 2,
   "type": "code",
   "title": "判断能不能进网吧",
   "task": "写一个判断：年龄 ≥ 18 输出「可以进入」，否则输出「未成年，不能进入」。<br>先试 <code>age = 16</code>，再改成 20 看结果。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar age = 16;\nvar out = document.getElementById('out');\n\n// 用 if / else 判断\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · if 的写法",
     "where": "<code>if (age >= 18) { … } else { … }</code>",
     "why": "括号里是条件，条件为真走 if，否则走 else。"
    },
    {
     "t": "第 2 层 · 大于等于怎么写",
     "where": "<code>&gt;=</code>，注意等于号要连写两个",
     "why": "一个等号是赋值，两个等号才是比较，这是最常见的坑。"
    },
    {
     "t": "第 3 层 · 输出",
     "where": "两个分支里都写 <code>out.textContent = '…'</code>",
     "why": "分支只会执行一个，所以两边的赋值是互斥的。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改两次数值各跑一次",
     "why": "16 应输出「未成年」，20 应输出「可以进入」。只测一种情况，写反了也发现不了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "= 和 === 的区别",
     "why": "if (age = 18) 是赋值，结果恒为真；比较必须用 === 或 >=。"
    }
   ],
   "terms": [
    {
     "cn": "条件判断",
     "en": "if / else",
     "what": "满足条件做 A，否则做 B。",
     "use": "判断年龄"
    },
    {
     "cn": "比较运算符",
     "en": ">= <= == ===",
     "what": "大于等于、小于等于、相等。",
     "use": "age >= 18"
    },
    {
     "cn": "布尔值",
     "en": "true / false",
     "what": "条件的结果只有真或假。",
     "use": "if 括号里最终得到它"
    }
   ],
   "reference": "var age = 16;\nvar out = document.getElementById('out');\nif (age >= 18) {  // 条件：是否成年\n  out.textContent = '可以进入';  // 两个分支各自赋值\n} else {  // 否则走这个分支\n  out.textContent = '未成年，不能进入';  // 两个分支各自赋值\n}",
   "lineMap": [
    {
     "where": "// 用 if / else 判断",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "基础与输出",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "js-05",
   "lv": 2,
   "type": "code",
   "title": "从数组里拿东西",
   "task": "有一个水果数组，请输出第一个水果和最后一个水果，格式「第一个：苹果，最后一个：西瓜」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar fruits = ['苹果', '香蕉', '橘子', '西瓜'];\nvar out = document.getElementById('out');\n\n// 输出第一个和最后一个\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 下标从 0 开始",
     "where": "第一个是 <code>fruits[0]</code>",
     "why": "数组的编号（下标）从 0 算起，不是 1。"
    },
    {
     "t": "第 2 层 · 最后一个怎么取",
     "where": "<code>fruits[fruits.length - 1]</code>",
     "why": "length 是元素个数，减 1 就是最后一个的下标；写死 [3] 换个数组就错了。"
    },
    {
     "t": "第 3 层 · 拼输出",
     "where": "<code>'第一个：' + fruits[0] + '，最后一个：' + fruits[fruits.length-1]</code>",
     "why": "注意中文逗号写在引号里。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "输出里两个值是否不同",
     "why": "第一个是苹果、最后一个是西瓜。如果都是苹果或都是 undefined，就是下标写错了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别写死 fruits[3]",
     "why": "数组一旦增删，写死的下标就错了；length - 1 永远指向最后一个。"
    }
   ],
   "terms": [
    {
     "cn": "数组",
     "en": "['a','b']",
     "what": "一串有序的值。",
     "use": "存水果"
    },
    {
     "cn": "下标",
     "en": "[0]",
     "what": "从 0 开始的编号。",
     "use": "取第一个"
    },
    {
     "cn": "长度",
     "en": "length",
     "what": "数组里有几个元素。",
     "use": "算最后一个的下标"
    }
   ],
   "reference": "var fruits = ['苹果', '香蕉', '橘子', '西瓜'];\ndocument.getElementById('out').textContent =\n  '第一个：' + fruits[0] + '，最后一个：' + fruits[fruits.length - 1];  // 下标 0 是第一个",
   "lineMap": [
    {
     "where": "// 输出第一个和最后一个",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "数组操作",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "js-06",
   "lv": 2,
   "type": "code",
   "title": "把数组逐个打印出来",
   "task": "把 <code>['语文','数学','英语']</code> 用循环一行一行输出到页面（每个占一行）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar subs = ['语文', '数学', '英语'];\nvar out = document.getElementById('out');\nvar text = '';\n\n// 用 for 循环，每次往 text 里加一行\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · for 的三个部分",
     "where": "<code>for (var i = 0; i &lt; subs.length; i++) { }</code>",
     "why": "初始化；条件；每轮结束做什么（i++ 表示加一）。"
    },
    {
     "t": "第 2 层 · 累加内容",
     "where": "循环里写 <code>text += subs[i] + '\\n';</code>",
     "why": "<code>+=</code> 是「在原来的基础上追加」；\\n 是换行符。"
    },
    {
     "t": "第 3 层 · 为什么不能每轮直接赋值",
     "where": "如果写 <code>text = subs[i]</code>，最后只剩最后一个",
     "why": "每次都会覆盖，所以要累加。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "输出应该是三行",
     "why": "语文 / 数学 / 英语各占一行。挤成一行说明 \n 没生效（可能写成了 /n）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "循环里别重新赋值",
     "why": "text = subs[i] 会覆盖前面所有内容，必须用 +="
    }
   ],
   "terms": [
    {
     "cn": "循环",
     "en": "for",
     "what": "重复执行一段代码。",
     "use": "遍历数组"
    },
    {
     "cn": "下标递增",
     "en": "i++",
     "what": "每轮让 i 加 1。",
     "use": "依次访问每个元素"
    },
    {
     "cn": "累加",
     "en": "+=",
     "what": "在原值后面追加。",
     "use": "把每行拼起来"
    },
    {
     "cn": "换行符",
     "en": "\\n",
     "what": "字符串里的换行。",
     "use": "每个科目占一行"
    }
   ],
   "reference": "var text = '';\nfor (var i = 0; i < subs.length; i++) {  // 遍历每个元素\n  text += subs[i] + '\\n';  // 累加，不能覆盖\n}\nout.textContent = text;  // 最后一次性显示",
   "lineMap": [
    {
     "where": "// 用 for 循环，每次往 text 里加一行",
     "line": "第 20 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "数组操作",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "js-07",
   "lv": 2,
   "type": "code",
   "title": "写一个函数",
   "task": "写一个函数 <code>greet(name)</code>，返回「你好，XXX！」。调用它三次，把结果输出。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar out = document.getElementById('out');\n\n// 定义函数 greet(name)，返回拼接好的问候语\n// 然后调用 greet('小明') 等\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 函数长什么样",
     "where": "<code>function greet(name) { return '…'; }</code>",
     "why": "参数 name 是「外面传进来的值」，return 是「交回去的结果」。"
    },
    {
     "t": "第 2 层 · 记得 return",
     "where": "<code>return '你好，' + name + '！';</code>",
     "why": "忘了 return，函数会返回 undefined，后面拼接就变成「undefined」。"
    },
    {
     "t": "第 3 层 · 调用三次",
     "where": "<code>greet('小明') + '\\n' + greet('小红') + …</code>",
     "why": "函数是「定义一次、调用多次」，改逻辑只改一处。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看是否有三行问候",
     "why": "小明 / 小红 / 老师三次调用各一行；出现 undefined 说明函数忘了 return。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "定义和调用的括号",
     "why": "greet 是函数本身，greet('小明') 才是调用；少写括号会拼出函数的源码文本。"
    }
   ],
   "terms": [
    {
     "cn": "函数",
     "en": "function",
     "what": "一段可以反复调用的代码。",
     "use": "做问候语"
    },
    {
     "cn": "参数",
     "en": "(name)",
     "what": "调用时传进去的值。",
     "use": "传名字"
    },
    {
     "cn": "返回值",
     "en": "return",
     "what": "函数算完交回来的结果。",
     "use": "交回问候语"
    }
   ],
   "reference": "function greet(name) {  // 定义函数，参数是名字\n  return '你好，' + name + '！';  // 交回结果，不写就是 undefined\n}\nout.textContent = greet('小明') + '\\n' + greet('小红') + '\\n' + greet('老师');",
   "lineMap": [
    {
     "where": "// 定义函数 greet(name)，返回拼接好的问候语",
     "line": "第 18 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "函数与对象",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "js-08",
   "lv": 3,
   "type": "code",
   "title": "读对象的属性",
   "task": "有一个学生对象，请输出「小明，12 岁，来自三年二班」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar stu = { name: '小明', age: 12, className: '三年二班' };\nvar out = document.getElementById('out');\n\n// 读取属性并拼成一句话\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 两种取法",
     "where": "<code>stu.name</code> 或 <code>stu['name']</code>",
     "why": "点号最常用；属性名里有特殊字符时才用方括号。"
    },
    {
     "t": "第 2 层 · 拼句子",
     "where": "用模板字符串最清楚",
     "why": "<code>`${stu.name}，${stu.age} 岁，来自 ${stu.className}`</code>。"
    },
    {
     "t": "第 3 层 · 属性名别拼错",
     "where": "className 大小写要一致",
     "why": "JS 区分大小写，classname 取不到值，会得到 undefined。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对照三个字段",
     "why": "姓名、年龄、班级都对上才算；出现 undefined 就是属性名拼错（className 大小写）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "对象里用逗号分隔",
     "why": "写成 name: '小明' age: 12 会报语法错误，属性之间必须有逗号。"
    }
   ],
   "terms": [
    {
     "cn": "对象",
     "en": "{ key: value }",
     "what": "一组「名字-值」的集合。",
     "use": "描述一个学生"
    },
    {
     "cn": "属性访问",
     "en": ".name",
     "what": "用点号读对象里的值。",
     "use": "读姓名"
    },
    {
     "cn": "大小写敏感",
     "en": "className ≠ classname",
     "what": "JS 里大小写不同就是两个名字。",
     "use": "别写错"
    }
   ],
   "reference": "var stu = { name: '小明', age: 12, className: '三年二班' };  // 对象：名字-值 的集合\ndocument.getElementById('out').textContent =  // 用 ${} 插入属性\n  `${stu.name}，${stu.age} 岁，来自 ${stu.className}`;",
   "lineMap": [
    {
     "where": "// 读取属性并拼成一句话",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "函数与对象",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "js-09",
   "lv": 3,
   "type": "code",
   "title": "用 map 把价格都打八折",
   "task": "把 <code>[100, 200, 50]</code> 里的每个价格都乘以 0.8，输出新数组（用逗号连接）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar prices = [100, 200, 50];\nvar out = document.getElementById('out');\n\n// 用 map 生成新数组，再用 join 拼成字符串\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · map 做什么",
     "where": "<code>prices.map(function(p){ return p * 0.8; })</code>",
     "why": "map 会「对每个元素做同一件事」，返回一个**新数组**，原数组不变。"
    },
    {
     "t": "第 2 层 · 箭头函数更短",
     "where": "<code>prices.map(p =&gt; p * 0.8)</code>",
     "why": "只有一个参数、只有一句 return 时可以简写。"
    },
    {
     "t": "第 3 层 · 拼成字符串",
     "where": "<code>.join('，')</code>",
     "why": "数组直接显示会带逗号，join 可以自定义分隔符。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "心算几个值",
     "why": "100→80、200→160、50→40；结果应是 80，160，40。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "map 不改变原数组",
     "why": "必须用变量接住返回值；只写 prices.map(...) 什么都不会发生。"
    }
   ],
   "terms": [
    {
     "cn": "映射",
     "en": "map",
     "what": "每个元素都过一遍函数，得到新数组。",
     "use": "全部打八折"
    },
    {
     "cn": "箭头函数",
     "en": "x => …",
     "what": "函数的简写形式。",
     "use": "写更短的映射逻辑"
    },
    {
     "cn": "连接",
     "en": "join",
     "what": "把数组元素拼成一个字符串。",
     "use": "输出成一行"
    }
   ],
   "reference": "var prices = [100, 200, 50];\nvar discounted = prices.map(p => p * 0.8);  // 每个元素乘 0.8，返回新数组\ndocument.getElementById('out').textContent = discounted.join('，');  // 拼成一行显示",
   "lineMap": [
    {
     "where": "// 用 map 生成新数组，再用 join 拼成字符串",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "数组操作",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "js-10",
   "lv": 3,
   "type": "code",
   "title": "用 filter 挑出及格的分数",
   "task": "从 <code>[45, 78, 92, 60, 33]</code> 里挑出 ≥60 的分数，输出结果。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar scores = [45, 78, 92, 60, 33];\nvar out = document.getElementById('out');\n\n// 用 filter 筛选\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · filter 的规则",
     "where": "<code>scores.filter(function(s){ return s &gt;= 60; })</code>",
     "why": "返回 true 的元素留下，false 的丢掉；结果是一个新数组。"
    },
    {
     "t": "第 2 层 · 简写",
     "where": "<code>scores.filter(s =&gt; s &gt;= 60)</code>",
     "why": "箭头函数可以省掉 function 和 return（只有一句时）。"
    },
    {
     "t": "第 3 层 · 别和 map 搞混",
     "where": "map 是「改」，filter 是「筛」",
     "why": "map 元素数量不变，filter 会变少。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数一下留下的个数",
     "why": "78、92、60 三个及格；如果五个都在，说明条件写成了 true 或没写 return。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "filter 的回调必须返回真假",
     "why": "写 s => { s >= 60 } 会返回 undefined（假），必须写 return 或去掉花括号。"
    }
   ],
   "terms": [
    {
     "cn": "筛选",
     "en": "filter",
     "what": "按条件留下元素，返回新数组。",
     "use": "挑及格分"
    },
    {
     "cn": "条件函数",
     "en": "s => s >= 60",
     "what": "每个元素都会传进去，返回真假。",
     "use": "判断是否及格"
    },
    {
     "cn": "新数组",
     "en": "new array",
     "what": "map/filter 都不改原数组。",
     "use": "原数据保留"
    }
   ],
   "reference": "var scores = [45, 78, 92, 60, 33];\nvar pass = scores.filter(s => s >= 60);  // 只留下 ≥60 的\ndocument.getElementById('out').textContent = pass.join('，');  // 连接输出",
   "lineMap": [
    {
     "where": "// 用 filter 筛选",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "数组操作",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "js-11",
   "lv": 3,
   "type": "code",
   "title": "点按钮改文字",
   "task": "点一下按钮，把按钮上面的文字改成「你点了我 1 次」，再点一次变成 2 次。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<button id=\"btn\">点我</button>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar count = 0;\nvar btn = document.getElementById('btn');\nvar out = document.getElementById('out');\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 监听点击",
     "where": "<code>btn.addEventListener('click', function(){ … })</code>",
     "why": "addEventListener 让元素「听到」某个事件，后面写要执行的动作。"
    },
    {
     "t": "第 2 层 · 计数",
     "where": "回调里先 <code>count++;</code> 再改文字",
     "why": "++ 是自增 1，每次点击都会累加。"
    },
    {
     "t": "第 3 层 · 输出",
     "where": "<code>out.textContent = '你点了我 ' + count + ' 次';</code>",
     "why": "注意引号里的空格，不然会挤成「1次」。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "连点三次看数字",
     "why": "应依次显示 1、2、3；不涨说明事件没绑上或 count 没自增。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "回调函数别写成调用",
     "why": "addEventListener('click', fn()) 会立刻执行一次；要传函数名 fn 或匿名函数。"
    }
   ],
   "terms": [
    {
     "cn": "事件监听",
     "en": "addEventListener",
     "what": "给元素绑定事件处理函数。",
     "use": "监听点击"
    },
    {
     "cn": "点击事件",
     "en": "'click'",
     "what": "鼠标点击时触发。",
     "use": "按钮"
    },
    {
     "cn": "自增",
     "en": "count++",
     "what": "让变量加 1。",
     "use": "记录点击次数"
    }
   ],
   "reference": "var count = 0;\nbtn.addEventListener('click', function () {  // 监听点击\n  count++;  // 每次加一\n  out.textContent = '你点了我 ' + count + ' 次';  // 显示次数\n});",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "DOM 与事件",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "js-12",
   "lv": 3,
   "type": "code",
   "title": "切换元素的样式",
   "task": "点按钮让方块在「灰底」和「橙底白字」之间切换（用 <code>classList.toggle</code>）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<style>\n  .box { width:120px; padding:20px; background:#eee; border-radius:10px; text-align:center; }\n  .box.red { background:#dd7a4e; color:#fff; }\n</style>\n<div id=\"box\" class=\"box\">方块</div>\n<button id=\"btn\">切换颜色</button>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar box = document.getElementById('box');\nvar btn = document.getElementById('btn');\n\n// 给按钮绑定点击事件，切换 box 的 red 类\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · classList 是什么",
     "where": "<code>box.classList.toggle('red')</code>",
     "why": "classList 是元素身上的 class 集合，toggle 表示「有就删、没有就加」。"
    },
    {
     "t": "第 2 层 · 为什么要分离类名",
     "where": "基础样式放 .box，变化的部分放 .box.red",
     "why": "切换时只加/删 red，不会把方块的宽高圆角一起弄丢。"
    },
    {
     "t": "第 3 层 · 绑到按钮上",
     "where": "<code>btn.addEventListener('click', function(){ box.classList.toggle('red'); })</code>",
     "why": "JS 只负责加类名，长什么样交给 CSS——这是最省心的分工。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "连点两次看回没回去",
     "why": "第一次变橙、第二次变回灰；只变一次说明用了 add 而不是 toggle。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "class 名别带点",
     "why": "classList.toggle('.red') 是错的，class 名不带点：toggle('red')。"
    }
   ],
   "terms": [
    {
     "cn": "类名列表",
     "en": "classList",
     "what": "元素上的 class 集合。",
     "use": "切换样式"
    },
    {
     "cn": "切换",
     "en": "toggle",
     "what": "有则删、无则加。",
     "use": "灰橙来回切"
    },
    {
     "cn": "组合选择器",
     "en": ".box.red",
     "what": "两个类同时存在时才生效。",
     "use": "橙色状态"
    }
   ],
   "reference": "CSS 里已有：\n.box { background:#eee; }\n.box.red { background:#dd7a4e; color:#fff; }\n\nJS:\nbtn.addEventListener('click', function () {  // 点击时切换\n  box.classList.toggle('red');  // 有就删、没有就加\n});",
   "lineMap": [
    {
     "where": "// 给按钮绑定点击事件，切换 box 的 red 类",
     "line": "第 24 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 21 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "DOM 与事件",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "js-13",
   "lv": 4,
   "type": "code",
   "title": "循环生成一个列表",
   "task": "用数组 <code>['读书','跑步','写作']</code> 动态生成 3 个 <code>&lt;li&gt;</code>，塞进页面的 <code>&lt;ul id=\"list\"&gt;</code> 里。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<ul id=\"list\"></ul>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar arr = ['读书', '跑步', '写作'];\nvar list = document.getElementById('list');\nvar html = '';\n\n// 用循环拼 HTML 字符串，最后一次赋给 list.innerHTML\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 拼 HTML 字符串",
     "where": "循环里 <code>html += '&lt;li&gt;' + arr[i] + '&lt;/li&gt;';</code>",
     "why": "先拼成一整段字符串，再一次性塞进页面，比每轮都操作 DOM 快。"
    },
    {
     "t": "第 2 层 · 塞进去",
     "where": "循环结束后 <code>list.innerHTML = html;</code>",
     "why": "innerHTML 会把字符串当 HTML 解析，所以 li 才会变成真正的列表项。"
    },
    {
     "t": "第 3 层 · 安全提醒",
     "where": "如果内容来自用户输入，别直接 innerHTML",
     "why": "可能被注入脚本（XSS）；固定文案没关系，用户输入要用 textContent。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数预览里的列表项",
     "why": "应出现 3 个 li；如果看到一堆尖括号文字，说明用了 textContent 而不是 innerHTML。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "拼接要在循环外赋值",
     "why": "每轮都写 list.innerHTML = html 会只剩最后一项；先拼完整字符串，循环后再赋值。"
    }
   ],
   "terms": [
    {
     "cn": "内部 HTML",
     "en": "innerHTML",
     "what": "把字符串当 HTML 解析后塞进元素。",
     "use": "生成列表"
    },
    {
     "cn": "拼接字符串",
     "en": "+= \"<li>\"",
     "what": "累加 HTML 片段。",
     "use": "循环里拼"
    },
    {
     "cn": "注入风险",
     "en": "XSS",
     "what": "用户内容直接当 HTML 会执行脚本。",
     "use": "这题是固定文案，安全"
    }
   ],
   "reference": "for (var i = 0; i < arr.length; i++) {  // 遍历数组\n  html += '<li>' + arr[i] + '</li>';  // 拼 HTML 片段\n}\nlist.innerHTML = html;  // 一次塞进页面",
   "lineMap": [
    {
     "where": "// 用循环拼 HTML 字符串，最后一次赋给 list.inner",
     "line": "第 20 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "DOM 与事件",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "js-14",
   "lv": 4,
   "type": "code",
   "title": "读取输入框的内容",
   "task": "输入名字，点按钮后显示「你好，XXX」。如果什么都没输入，提示「请先输入名字」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<input id=\"name\" placeholder=\"输入名字\">\n<button id=\"btn\">打招呼</button>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar input = document.getElementById('name');\nvar btn = document.getElementById('btn');\nvar out = document.getElementById('out');\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 怎么拿输入值",
     "where": "<code>input.value</code>",
     "why": "表单控件的当前内容在 value 属性里，不是 textContent。"
    },
    {
     "t": "第 2 层 · 空值判断",
     "where": "<code>if (!input.value.trim()) { … }</code>",
     "why": "trim() 去掉首尾空格，防止只输入空格被当成有效名字；空字符串是假值。"
    },
    {
     "t": "第 3 层 · 两个分支",
     "where": "空 → 提示；不空 → 问好",
     "why": "用 if/else，逻辑清晰且只执行一个分支。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "测两种情况",
     "why": "输入「小明」应问候；什么都不输入点按钮应提示「请先输入名字」。只测一种不够。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "value 不是 textContent",
     "why": "输入框的内容在 .value 里；用 textContent 永远是空字符串。"
    }
   ],
   "terms": [
    {
     "cn": "输入值",
     "en": "input.value",
     "what": "输入框当前的文字。",
     "use": "读名字"
    },
    {
     "cn": "去空格",
     "en": "trim()",
     "what": "去掉首尾空白字符。",
     "use": "防只有空格"
    },
    {
     "cn": "假值",
     "en": "falsy",
     "what": "空字符串、0、null 在条件里算假。",
     "use": "判断是否为空"
    }
   ],
   "reference": "btn.addEventListener('click', function () {\n  var name = input.value.trim();  // 读输入框内容\n  if (!name) {  // 空值单独处理\n    out.textContent = '请先输入名字';  // 两个分支都给反馈\n  } else {\n    out.textContent = '你好，' + name;  // 两个分支都给反馈\n  }\n});",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 17 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "DOM 与事件",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "js-15",
   "lv": 4,
   "type": "code",
   "title": "用 reduce 求和",
   "task": "用 <code>reduce</code> 算出 <code>[12, 8, 30, 5]</code> 的总和，输出「总和：55」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar nums = [12, 8, 30, 5];\nvar out = document.getElementById('out');\n\n// 用 reduce 求和\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · reduce 的两个参数",
     "where": "<code>nums.reduce(function(sum, n){ return sum + n; }, 0)</code>",
     "why": "第一个是「累计值」，第二个是「当前元素」，最后的 0 是初始值。"
    },
    {
     "t": "第 2 层 · 为什么要有初始值",
     "where": "写 0 更安全",
     "why": "不写初始值时，第一轮会用数组第一个元素当累计值；空数组会直接报错。"
    },
    {
     "t": "第 3 层 · 简写",
     "where": "<code>nums.reduce((s, n) =&gt; s + n, 0)</code>",
     "why": "箭头函数让代码短很多，逻辑一样。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "手算对一遍",
     "why": "12+8+30+5 = 55。如果得到字符串「128305」，说明累加时把数字当成了字符串。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "初始值要给 0",
     "why": "不写初始值时，空数组会报错；写 0 还能保证结果是数字类型。"
    }
   ],
   "terms": [
    {
     "cn": "归约",
     "en": "reduce",
     "what": "把整个数组「收」成一个值。",
     "use": "求和"
    },
    {
     "cn": "累计值",
     "en": "accumulator",
     "what": "每轮传下去的中间结果。",
     "use": "sum"
    },
    {
     "cn": "初始值",
     "en": "0",
     "what": "累计值的起点。",
     "use": "reduce 第二个参数"
    }
   ],
   "reference": "var total = nums.reduce((s, n) => s + n, 0);  // 把数组收成一个数\nout.textContent = '总和：' + total;  // 显示总和",
   "lineMap": [
    {
     "where": "// 用 reduce 求和",
     "line": "第 19 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "数组操作",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "js-16",
   "lv": 3,
   "type": "choice",
   "title": "改字符串，原字符串会变吗？",
   "task": "执行 <code>var a = 'hello'; var b = a.toUpperCase();</code> 后，a 和 b 分别是什么？",
   "options": [
    "a 是 hello，b 是 HELLO",
    "a 和 b 都是 HELLO",
    "a 是 HELLO，b 是 hello",
    "两个都是 hello"
   ],
   "correct": 0,
   "explain": "字符串是不可变的，toUpperCase 返回一个新字符串，原变量不变。数组的 map/filter 也一样不改原数组。",
   "hints": [
    {
     "t": "第 1 层 · 有没有赋值给 a",
     "where": "看代码：b = a.toUpperCase()",
     "why": "结果赋给了 b，a 没有被重新赋值。"
    },
    {
     "t": "第 2 层 · 字符串不可变",
     "where": "回忆概念",
     "why": "JS 的字符串一旦创建就不能改，所有「修改」方法都是返回新字符串。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "a 保持 hello，b 是新字符串 HELLO。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "自己推一遍变量值",
     "why": "b 拿到新字符串，a 没被重新赋值，所以还是 hello。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "字符串方法都不改原值",
     "why": "toUpperCase/replace/trim 全部返回新值，不接住就等于没做。"
    }
   ],
   "terms": [
    {
     "cn": "不可变",
     "en": "immutable",
     "what": "创建后不能修改，只能生成新的。",
     "use": "字符串、数字"
    },
    {
     "cn": "大写",
     "en": "toUpperCase()",
     "what": "返回全大写的新字符串。",
     "use": "b 的值"
    },
    {
     "cn": "返回值",
     "en": "return value",
     "what": "方法算完交回来的东西。",
     "use": "不改变原变量"
    }
   ],
   "topic": "字符串与类型",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "js-17",
   "lv": 4,
   "type": "code",
   "title": "延时 2 秒再显示",
   "task": "点按钮后等 2 秒，再显示「2 秒到了」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<button id=\"btn\">开始计时</button>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar btn = document.getElementById('btn');\nvar out = document.getElementById('out');\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · setTimeout",
     "where": "<code>setTimeout(function(){ … }, 2000)</code>",
     "why": "第一个参数是要执行的函数，第二个是延迟毫秒数（1000 = 1 秒）。"
    },
    {
     "t": "第 2 层 · 放哪",
     "where": "放在按钮的 click 处理函数里",
     "why": "这样每次点击都会重新计一次时。"
    },
    {
     "t": "第 3 层 · 先给个反馈",
     "where": "点击时先显示「等待中…」",
     "why": "不然 2 秒内页面没反应，用户会以为按钮坏了。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看点击后的两次变化",
     "why": "立刻出现「等待中…」，约 2 秒后变成「2 秒到了」；如果立刻跳到最后一句，说明没延迟或延迟写成了 0。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "毫秒不是秒",
     "why": "setTimeout(fn, 2) 是 2 毫秒，几乎瞬间执行；要 2 秒得写 2000。"
    }
   ],
   "terms": [
    {
     "cn": "延时执行",
     "en": "setTimeout",
     "what": "等一段时间后执行一次。",
     "use": "2 秒后显示"
    },
    {
     "cn": "毫秒",
     "en": "2000",
     "what": "1 秒 = 1000 毫秒。",
     "use": "延迟 2 秒"
    },
    {
     "cn": "回调函数",
     "en": "function(){ }",
     "what": "交给别人稍后执行的函数。",
     "use": "setTimeout 第一个参数"
    }
   ],
   "reference": "btn.addEventListener('click', function () {  // 点击才开始计时\n  out.textContent = '等待中…';\n  setTimeout(function () {  // 延迟执行的函数\n    out.textContent = '2 秒到了';\n  }, 2000);  // 2000 毫秒 = 2 秒\n});",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "异步与存储",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "js-18",
   "lv": 4,
   "type": "code",
   "title": "把数据存进浏览器（localStorage）",
   "task": "输入一个昵称，点「保存」存起来；刷新页面后自动显示上次保存的昵称。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<input id=\"name\" placeholder=\"昵称\">\n<button id=\"btn\">保存</button>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar input = document.getElementById('name');\nvar btn = document.getElementById('btn');\nvar out = document.getElementById('out');\n\n// ① 页面打开时读 localStorage 显示\n// ② 点按钮时写 localStorage\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 存和取",
     "where": "<code>localStorage.setItem('key','值')</code> 和 <code>localStorage.getItem('key')</code>",
     "why": "localStorage 只能存字符串，存在用户浏览器里，关掉再开还在。"
    },
    {
     "t": "第 2 层 · 打开时先读",
     "where": "脚本一开始就 <code>var saved = localStorage.getItem('nick');</code>",
     "why": "刷新时脚本会重新执行，此时把上次的值填回去。"
    },
    {
     "t": "第 3 层 · 判断有没有",
     "where": "<code>if (saved) { … }</code>",
     "why": "第一次访问是 null，直接显示会看到「null」。"
    },
    {
     "t": "第 4 层 · 保存",
     "where": "点击时 setItem，并更新提示文字",
     "why": "存完立刻给反馈，用户才知道生效了。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "存完刷新页面",
     "why": "刷新后应自动显示上次的昵称；如果第一次进去就显示 null，说明没做空值判断。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "localStorage 只存字符串",
     "why": "存对象要先 JSON.stringify，取出来再 JSON.parse，否则拿到的是 [object Object]。"
    }
   ],
   "terms": [
    {
     "cn": "本地存储",
     "en": "localStorage",
     "what": "浏览器里的键值存储，关页面不丢。",
     "use": "存昵称"
    },
    {
     "cn": "写入",
     "en": "setItem(key, value)",
     "what": "存一个字符串。",
     "use": "保存昵称"
    },
    {
     "cn": "读取",
     "en": "getItem(key)",
     "what": "取出来，没有则返回 null。",
     "use": "刷新后显示"
    },
    {
     "cn": "空值判断",
     "en": "if (saved)",
     "what": "避免显示 null。",
     "use": "第一次访问"
    }
   ],
   "reference": "var saved = localStorage.getItem('nick');  // 打开页面先读上次的值\nif (saved) {  // 没有值就别显示 null\n  out.textContent = '上次保存的昵称：' + saved;\n  input.value = saved;\n}\nbtn.addEventListener('click', function () {\n  var v = input.value.trim();\n  if (!v) return;\n  localStorage.setItem('nick', v);  // 点击时存进去\n  out.textContent = '已保存：' + v;\n});",
   "lineMap": [
    {
     "where": "// ① 页面打开时读 localStorage 显示",
     "line": "第 21 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 17 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "异步与存储",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "js-19",
   "lv": 3,
   "type": "choice",
   "title": "=== 和 == 有什么区别？",
   "task": "<code>0 == '0'</code> 和 <code>0 === '0'</code> 的结果分别是？",
   "options": [
    "true 和 false",
    "false 和 true",
    "都是 true",
    "都是 false"
   ],
   "correct": 0,
   "explain": "== 会先做类型转换再比较（0 转成 '0'），=== 要求类型和值都相同，所以数字 0 与字符串 '0' 不相等。",
   "hints": [
    {
     "t": "第 1 层 · 两个等号会转换类型",
     "where": "回忆概念",
     "why": "<code>==</code> 叫「宽松相等」，会先把两边转成同一类型再比。"
    },
    {
     "t": "第 2 层 · 三个等号不转",
     "where": "<code>===</code> 叫「严格相等」",
     "why": "类型不同直接 false，不做任何转换。"
    },
    {
     "t": "第 3 层 · 实践建议",
     "where": "平时一律用 ====",
     "why": "== 的转换规则很多坑（比如 '' == 0 是 true），严格相等更可预测。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "自己推两种写法",
     "why": "0 == '0' 会先把 '0' 转成数字 0，所以为 true；0 === '0' 类型不同，直接 false。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "空字符串和 0",
     "why": "'' == 0 也是 true，这就是 == 的坑；统一用 === 能避开一整类莫名其妙的问题。"
    }
   ],
   "terms": [
    {
     "cn": "宽松相等",
     "en": "==",
     "what": "先转类型再比较。",
     "use": "不推荐"
    },
    {
     "cn": "严格相等",
     "en": "===",
     "what": "类型和值都要相同。",
     "use": "推荐写法"
    },
    {
     "cn": "类型转换",
     "en": "coercion",
     "what": "JS 自动把值转成别的类型。",
     "use": "== 的坑来源"
    }
   ],
   "topic": "字符串与类型",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "js-20",
   "lv": 5,
   "type": "code",
   "title": "综合：做一个待办清单",
   "task": "实现待办清单：输入内容点「添加」出现在列表里；点某一项可以标记完成（加删除线）；空输入不添加。",
   "starter": "<!DOCTYPE html>\n<html>\n<head><meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  #out { background:#fdf1e8; border:1px solid #f4d9c8; border-radius:10px;\n          padding:12px 14px; min-height:40px; white-space:pre-wrap; }\n  button { padding:8px 16px; border:0; border-radius:8px; cursor:pointer;\n            background:#dd7a4e; color:#fff; font-weight:700; }\n</style>\n</head>\n<body>\n<input id=\"todo\" placeholder=\"要做的事\">\n<button id=\"add\">添加</button>\n<ul id=\"list\"></ul>\n<div id=\"out\">（输出会显示在这里）</div>\n<script>\nvar input = document.getElementById('todo');\nvar btn = document.getElementById('add');\nvar list = document.getElementById('list');\n\n// 添加思路：\n// 1) 取 input.value.trim()，为空直接 return\n// 2) 创建一个 li，文字设为输入内容\n// 3) 给 li 绑定点击事件：classList.toggle('done')\n// 4) list.appendChild(li)\n// 5) 清空输入框\n\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 创建元素",
     "where": "<code>var li = document.createElement('li');</code>",
     "why": "createElement 造一个还没放进页面的元素，之后 appendChild 才真正挂上去。"
    },
    {
     "t": "第 2 层 · 设置文字",
     "where": "<code>li.textContent = value;</code>",
     "why": "用 textContent 而不是 innerHTML，避免用户输入被当成标签执行。"
    },
    {
     "t": "第 3 层 · 点击标记完成",
     "where": "<code>li.addEventListener('click', function(){ li.classList.toggle('done'); })</code>",
     "why": "每创建一个 li 就给它单独绑定，这样每项互不影响。"
    },
    {
     "t": "第 4 层 · 样式",
     "where": "CSS 加 <code>li.done { text-decoration: line-through; color:#999; }</code>",
     "why": "JS 只管加类名，长什么样交给 CSS。"
    },
    {
     "t": "第 5 层 · 收尾",
     "where": "添加完 <code>input.value = '';</code> 并 <code>input.focus();</code>",
     "why": "清空 + 聚焦，方便连续输入，体验会好很多。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "四项验收",
     "why": "①输入后点添加出现在列表 ②空输入不添加 ③点某项出现删除线 ④输入框自动清空。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "闭包与事件绑定",
     "why": "如果用了 var 且在外面绑定，所有项可能都操作最后一个；每创建一个 li 就在循环内给它绑事件最稳。"
    }
   ],
   "terms": [
    {
     "cn": "创建元素",
     "en": "createElement",
     "what": "在内存里造一个新元素。",
     "use": "造 li"
    },
    {
     "cn": "追加子元素",
     "en": "appendChild",
     "what": "把元素挂到父元素最后。",
     "use": "放进列表"
    },
    {
     "cn": "切换类名",
     "en": "classList.toggle",
     "what": "有则删、无则加。",
     "use": "标记完成"
    },
    {
     "cn": "删除线",
     "en": "text-decoration: line-through",
     "what": "文字中间划一条线。",
     "use": "完成样式"
    },
    {
     "cn": "聚焦",
     "en": "focus()",
     "what": "让输入框处于可输入状态。",
     "use": "添加后继续输入"
    }
   ],
   "reference": "btn.addEventListener('click', function () {  // 每项单独绑点击\n  var v = input.value.trim();\n  if (!v) return;\n  var li = document.createElement('li');  // 造一个 li\n  li.textContent = v;  // 设置文字（防注入）\n  li.addEventListener('click', function () {  // 每项单独绑点击\n    li.classList.toggle('done');\n  });\n  list.appendChild(li);  // 挂到列表上\n  input.value = '';  // 清空方便继续输入\n  input.focus();\n});",
   "lineMap": [
    {
     "where": "// 添加思路：",
     "line": "第 22 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "var ",
     "line": "第 18 行",
     "what": "数据定义在这一行"
    }
   ],
   "topic": "综合",
   "topicKey": "t-6",
   "group": "t-6"
  }
 ]
};
