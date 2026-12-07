window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['py'] = {
 "title": "Python 3",
 "sub": "20 题 · 从零开始，由易到难",
 "items": [
  {
   "id": "py-01",
   "lv": 1,
   "type": "py",
   "title": "打印第一行字",
   "task": "用 <code>print()</code> 在输出里打印「你好，Python」。",
   "starter": "# 在这里写\n",
   "hints": [
    {
     "t": "第 1 层 · print 是什么",
     "where": "写 <code>print('你好，Python')</code>",
     "why": "print 是 Python 的输出函数，括号里写什么就打印什么。"
    },
    {
     "t": "第 2 层 · 引号不能少",
     "where": "文字要用单引号或双引号包起来",
     "why": "不加引号的文字会被当成变量名，报 NameError。"
    },
    {
     "t": "第 3 层 · 运行",
     "where": "点「运行」，下面输出区会显示结果",
     "why": "如果没输出，检查是不是忘了括号。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点「运行」看输出框",
     "why": "应出现「你好，Python」一行。如果显示「没有输出」，说明 print 没写或被注释掉了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "括号和引号都要成对",
     "why": "print '你好'（老写法）在 Python 3 会报错；中文引号“”也会报错，必须用英文单/双引号。"
    }
   ],
   "terms": [
    {
     "cn": "输出",
     "en": "print()",
     "what": "把内容打印到屏幕/控制台。",
     "use": "打印问候语"
    },
    {
     "cn": "字符串",
     "en": "'文字'",
     "what": "用引号包起来的文本。",
     "use": "你好，Python"
    },
    {
     "cn": "括号",
     "en": "()",
     "what": "函数调用必须带括号。",
     "use": "print(...)"
    }
   ],
   "reference": "print('你好，Python')  # 输出到屏幕",
   "lineMap": [
    {
     "where": "# 在这里写",
     "line": "第 1 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-02",
   "lv": 1,
   "type": "py",
   "title": "变量和拼接",
   "task": "定义变量 <code>name = '小明'</code>、<code>age = 12</code>，打印「我叫小明，今年12岁」。",
   "starter": "name = '小明'\nage = 12\n\n# 打印整句\n",
   "hints": [
    {
     "t": "第 1 层 · 用加号拼",
     "where": "<code>print('我叫' + name + '，今年' + str(age) + '岁')</code>",
     "why": "字符串和数字不能直接相加，要用 str() 把数字转成文字。"
    },
    {
     "t": "第 2 层 · 也可以用逗号",
     "where": "<code>print('我叫', name, '今年', age, '岁')</code>",
     "why": "print 用逗号分隔时会自动加空格，但会多出空格，看你要哪种效果。"
    },
    {
     "t": "第 3 层 · 最推荐的写法",
     "where": "<code>print(f'我叫{name}，今年{age}岁')</code>",
     "why": "f-string 前面加 f，花括号里直接写变量，最直观。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "读输出这一行",
     "why": "应为「我叫小明，今年12岁」，数字前后没有空格。多出空格通常是用了逗号分隔的 print。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "age 是数字不是文字",
     "why": "'今年' + age 会报 TypeError；要么 str(age)，要么用 f-string。这是新手第一号报错。"
    }
   ],
   "terms": [
    {
     "cn": "变量",
     "en": "name = '小明'",
     "what": "给数据起个名字。",
     "use": "存名字和年龄"
    },
    {
     "cn": "转换",
     "en": "str(age)",
     "what": "把数字变成字符串。",
     "use": "拼接前必须转"
    },
    {
     "cn": "f-string",
     "en": "f'…{x}…'",
     "what": "字符串前加 f，花括号可插变量。",
     "use": "拼整句"
    }
   ],
   "reference": "name = '小明'  # 定义名字\nage = 12  # 定义年龄\nprint(f'我叫{name}，今年{age}岁')  # f-string 直接插变量",
   "lineMap": [
    {
     "where": "# 打印整句",
     "line": "第 4 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-03",
   "lv": 1,
   "type": "py",
   "title": "算总价",
   "task": "苹果 3 元买 5 个，香蕉 2 元买 4 个，算出总价并打印「总价：23」。",
   "starter": "apple_price = 3\napple_count = 5\nbanana_price = 2\nbanana_count = 4\n\n# 算总价并打印\n",
   "hints": [
    {
     "t": "第 1 层 · 先算再打印",
     "where": "<code>total = apple_price * apple_count + banana_price * banana_count</code>",
     "why": "星号是乘，Python 会按先乘后加计算。"
    },
    {
     "t": "第 2 层 · 打印结果",
     "where": "<code>print('总价：', total)</code>",
     "why": "逗号分隔会自动留一个空格；不想要空格就用 + 和 str()。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "应该是 15 + 8 = 23",
     "why": "如果得到 1523，说明把字符串拼起来了，检查变量是不是数字。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "心算核对",
     "why": "3×5 + 2×4 = 23。得到「总价： 23」且中间有空格是正常的（print 逗号会加空格）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "变量名大小写",
     "why": "apple_price 和 applePrice 是两个变量；拼错会 NameError，Python 会直接把错的那行告诉你。"
    }
   ],
   "terms": [
    {
     "cn": "乘法",
     "en": "*",
     "what": "Python 的乘号。",
     "use": "单价 × 数量"
    },
    {
     "cn": "变量",
     "en": "total",
     "what": "存计算结果。",
     "use": "总价"
    },
    {
     "cn": "print 逗号",
     "en": "print(a, b)",
     "what": "多个值用逗号分隔，自动加空格。",
     "use": "拼接输出"
    }
   ],
   "reference": "total = apple_price * apple_count + banana_price * banana_count  # 先把总价算出来\nprint('总价：', total)  # 先把总价算出来",
   "lineMap": [
    {
     "where": "# 算总价并打印",
     "line": "第 6 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-04",
   "lv": 2,
   "type": "py",
   "title": "判断成年",
   "task": "age = 16，用 if/else 打印「成年」或「未成年」。再把它改成 20 试一次。",
   "starter": "age = 16\n\n# if 判断\n",
   "hints": [
    {
     "t": "第 1 层 · 写法",
     "where": "<code>if age >= 18:</code> 下面缩进写 print",
     "why": "Python 用「缩进」表示代码块，冒号后面必须换行缩进（4 个空格）。"
    },
    {
     "t": "第 2 层 · else",
     "where": "<code>else:</code> 也要缩进它的内容",
     "why": "else 和 if 对齐，它们的代码块各自缩进。"
    },
    {
     "t": "第 3 层 · 常见错误",
     "where": "忘了冒号 / 缩进不一致",
     "why": "Python 对缩进非常敏感，报 IndentationError 就是这里的问题。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改 age 跑两次",
     "why": "16 → 未成年；20 → 成年。只跑一次看不出分支写反没写反。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "冒号和缩进",
     "why": "if 行末少冒号、或 print 没缩进，都会报 IndentationError/SyntaxError；缩进统一 4 个空格。"
    }
   ],
   "terms": [
    {
     "cn": "条件",
     "en": "if …:",
     "what": "条件成立时执行缩进的代码。",
     "use": "判断成年"
    },
    {
     "cn": "否则",
     "en": "else:",
     "what": "条件不成立时执行。",
     "use": "未成年分支"
    },
    {
     "cn": "缩进",
     "en": "4 个空格",
     "what": "Python 用缩进划分代码块。",
     "use": "必须一致"
    },
    {
     "cn": "冒号",
     "en": ":",
     "what": "if/else/for 行末都要有。",
     "use": "别漏"
    }
   ],
   "reference": "if age >= 18:  # 条件成立走这里\n    print('成年')\nelse:  # 否则走这里\n    print('未成年')",
   "lineMap": [
    {
     "where": "# if 判断",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-05",
   "lv": 2,
   "type": "py",
   "title": "从列表里取元素",
   "task": "有列表 <code>fruits = ['苹果','香蕉','橘子','西瓜']</code>，打印第一个和最后一个。",
   "starter": "fruits = ['苹果', '香蕉', '橘子', '西瓜']\n\n# 打印第一个和最后一个\n",
   "hints": [
    {
     "t": "第 1 层 · 下标从 0 开始",
     "where": "<code>fruits[0]</code>",
     "why": "Python 的列表编号从 0 开始。"
    },
    {
     "t": "第 2 层 · 负数下标",
     "where": "<code>fruits[-1]</code> 就是最后一个",
     "why": "这是 Python 很方便的特性，比 fruits[len-1] 简洁。"
    },
    {
     "t": "第 3 层 · 打印",
     "where": "<code>print(fruits[0], fruits[-1])</code>",
     "why": "用逗号分隔两个值。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出两个词",
     "why": "第一个应是苹果、最后应是西瓜；出现 IndexError 说明下标超出范围（比如写了 [4]）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "负下标从 -1 开始",
     "why": "-1 是最后一个，-2 是倒数第二；别写 fruits[-0]，那还是第一个。"
    }
   ],
   "terms": [
    {
     "cn": "列表",
     "en": "[1, 2, 3]",
     "what": "有序的一组值。",
     "use": "存水果"
    },
    {
     "cn": "下标",
     "en": "[0]",
     "what": "从 0 开始的编号。",
     "use": "取第一个"
    },
    {
     "cn": "负下标",
     "en": "[-1]",
     "what": "从末尾数，-1 是最后一个。",
     "use": "取最后一个"
    }
   ],
   "reference": "print(fruits[0], fruits[-1])  # 第一个下标是 0",
   "lineMap": [
    {
     "where": "# 打印第一个和最后一个",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-06",
   "lv": 2,
   "type": "py",
   "title": "用 for 遍历列表",
   "task": "用 for 循环把 <code>['语文','数学','英语']</code> 一行一个打印出来。",
   "starter": "subs = ['语文', '数学', '英语']\n\n# for 循环打印\n",
   "hints": [
    {
     "t": "第 1 层 · for 的写法",
     "where": "<code>for s in subs:</code> 下面缩进 print(s)",
     "why": "Python 的 for 直接遍历元素，不需要下标。"
    },
    {
     "t": "第 2 层 · 缩进",
     "where": "print 要缩进 4 个空格",
     "why": "不缩进就只执行一次（在循环外面）。"
    },
    {
     "t": "第 3 层 · 加序号",
     "where": "<code>for i, s in enumerate(subs):</code>",
     "why": "enumerate 同时给你下标和元素，从 0 开始，显示时记得 +1。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数输出行数",
     "why": "应恰好三行。如果只有一行，说明 print 没缩进，跑到循环外面去了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "缩进决定归属",
     "why": "同缩进的代码属于同一个块；多一个空格就可能掉出循环，这是 Python 特有的坑。"
    }
   ],
   "terms": [
    {
     "cn": "循环",
     "en": "for x in list:",
     "what": "依次取出每个元素。",
     "use": "遍历科目"
    },
    {
     "cn": "缩进块",
     "en": "4 空格",
     "what": "循环体必须缩进。",
     "use": "print 要缩进"
    },
    {
     "cn": "枚举",
     "en": "enumerate()",
     "what": "同时给下标和元素。",
     "use": "想带序号时用"
    }
   ],
   "reference": "for s in subs:  # 遍历每个科目\n    print(s)  # 缩进表示在循环里",
   "lineMap": [
    {
     "where": "# for 循环打印",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-07",
   "lv": 2,
   "type": "py",
   "title": "累加 1 到 100",
   "task": "用 for 循环和 range 算出 1+2+…+100 的结果并打印。",
   "starter": "total = 0\n\n# 用 range 循环累加\n",
   "hints": [
    {
     "t": "第 1 层 · range 的边界",
     "where": "<code>range(1, 101)</code>",
     "why": "range 含头不含尾，写 101 才包含 100。"
    },
    {
     "t": "第 2 层 · 累加",
     "where": "<code>total = total + i</code> 或 <code>total += i</code>",
     "why": "每一轮把当前数加到总和里。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "结果应该是 5050",
     "why": "如果不等于 5050，多半是 range 写成了 100。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对答案",
     "why": "1 到 100 的和是 5050。得到 4950 说明 range 写成了 range(1, 100)。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "range 含头不含尾",
     "why": "range(1, 101) 才是 1~100；这是 Python 最容易被忽略的细节。"
    }
   ],
   "terms": [
    {
     "cn": "范围",
     "en": "range(a, b)",
     "what": "生成 a 到 b-1 的整数。",
     "use": "1 到 100"
    },
    {
     "cn": "累加",
     "en": "total += i",
     "what": "在原值上加。",
     "use": "求和"
    },
    {
     "cn": "含头不含尾",
     "en": "range 的特点",
     "what": "不包含结束值。",
     "use": "要写到 101"
    }
   ],
   "reference": "total = 0  # 累加器先归零\nfor i in range(1, 101):  # 1 到 100（含头不含尾）\n    total += i  # 每轮加上当前数\nprint(total)",
   "lineMap": [
    {
     "where": "# 用 range 循环累加",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-08",
   "lv": 3,
   "type": "py",
   "title": "写一个函数",
   "task": "写函数 <code>greet(name)</code>，返回「你好，XXX！」。调用三次并打印结果。",
   "starter": "# 定义 greet 函数\n\n# 调用三次\n",
   "hints": [
    {
     "t": "第 1 层 · 定义",
     "where": "<code>def greet(name):</code> 下面 return",
     "why": "def 是定义函数的关键字，括号里是参数。"
    },
    {
     "t": "第 2 层 · 返回",
     "where": "<code>return '你好，' + name + '！'</code>",
     "why": "没有 return 的函数返回 None。"
    },
    {
     "t": "第 3 层 · 调用",
     "where": "<code>print(greet('小明'))</code>",
     "why": "调用时传实参，函数里用形参接收。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看三行输出",
     "why": "三个名字各一行问候；出现 None 说明函数里只 print 了、没有 return。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "参数名和调用名",
     "why": "def greet(name) 里叫 name，调用时传 '小明' 没问题；但函数里写成 n 就会 NameError。"
    }
   ],
   "terms": [
    {
     "cn": "定义函数",
     "en": "def",
     "what": "声明一个可复用的函数。",
     "use": "greet"
    },
    {
     "cn": "参数",
     "en": "(name)",
     "what": "函数接收的值。",
     "use": "传名字"
    },
    {
     "cn": "返回",
     "en": "return",
     "what": "把结果交回调用者。",
     "use": "交回问候语"
    }
   ],
   "reference": "def greet(name):  # 定义函数\n    return '你好，' + name + '！'  # 交回结果\n\nprint(greet('小明'))  # 调用三次\nprint(greet('小红'))  # 调用三次\nprint(greet('老师'))  # 调用三次",
   "lineMap": [
    {
     "where": "# 定义 greet 函数",
     "line": "第 1 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-09",
   "lv": 3,
   "type": "py",
   "title": "列表推导式",
   "task": "用列表推导式把 <code>[1,2,3,4,5]</code> 里每个数平方，打印新列表。",
   "starter": "nums = [1, 2, 3, 4, 5]\n\n# 用列表推导式生成平方列表\n",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "<code>[n * n for n in nums]</code>",
     "why": "方括号里先写「要生成什么」，再写 for 遍历。"
    },
    {
     "t": "第 2 层 · 带条件",
     "where": "<code>[n * n for n in nums if n % 2 == 1]</code>",
     "why": "后面加 if 可以过滤，% 是取余，% 2 == 1 表示奇数。"
    },
    {
     "t": "第 3 层 · 打印",
     "where": "<code>print(squares)</code>",
     "why": "结果应该是 [1, 4, 9, 16, 25]。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "核对结果",
     "why": "应输出 [1, 4, 9, 16, 25]。如果还是原列表，说明写成了 for 循环但忘了生成新列表。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "方括号不能丢",
     "why": "写成 n*n for n in nums 是语法错误；列表推导式整体必须在 [ ] 里。"
    }
   ],
   "terms": [
    {
     "cn": "列表推导式",
     "en": "[x for x in list]",
     "what": "一行生成新列表。",
     "use": "算平方"
    },
    {
     "cn": "取余",
     "en": "%",
     "what": "求余数。",
     "use": "判断奇偶"
    },
    {
     "cn": "新列表",
     "en": "[ ]",
     "what": "推导式返回一个新列表。",
     "use": "原列表不变"
    }
   ],
   "reference": "squares = [n * n for n in nums]  # 列表推导式：一行生成新列表\nprint(squares)  # 列表推导式：一行生成新列表",
   "lineMap": [
    {
     "where": "# 用列表推导式生成平方列表",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-10",
   "lv": 3,
   "type": "py",
   "title": "读字典",
   "task": "有字典 <code>stu = {'name':'小明','age':12}</code>，打印「小明今年12岁」。",
   "starter": "stu = {'name': '小明', 'age': 12}\n\n# 读字典并打印\n",
   "hints": [
    {
     "t": "第 1 层 · 按键取值",
     "where": "<code>stu['name']</code>",
     "why": "字典用「键」取「值」。"
    },
    {
     "t": "第 2 层 · 安全取值",
     "where": "<code>stu.get('age', 0)</code>",
     "why": "键不存在时 get 返回默认值，不会报 KeyError。"
    },
    {
     "t": "第 3 层 · 拼句子",
     "where": "<code>print(f\"{stu['name']}今年{stu['age']}岁\")</code>",
     "why": "f-string 里取字典要用单引号包键，避免和双引号冲突。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "读输出句子",
     "why": "应为「小明今年12岁」；出现 KeyError 说明键名拼错（注意是 'name' 不是 'Name'）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "f-string 里的引号",
     "why": "外层用双引号时，里面取键要用单引号：f\"{stu['name']}\"；引号嵌套错了就报语法错。"
    }
   ],
   "terms": [
    {
     "cn": "字典",
     "en": "{'k': 'v'}",
     "what": "键值对集合，用键取值。",
     "use": "存学生信息"
    },
    {
     "cn": "取值",
     "en": "d['key']",
     "what": "按键拿值，键不存在会报错。",
     "use": "读姓名"
    },
    {
     "cn": "安全取值",
     "en": "d.get('key', 默认值)",
     "what": "键不存在时返回默认值。",
     "use": "防报错"
    }
   ],
   "reference": "print(f\"{stu['name']}今年{stu['age']}岁\")  # 取键拼句子",
   "lineMap": [
    {
     "where": "# 读字典并打印",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-11",
   "lv": 3,
   "type": "py",
   "title": "统计谁出现得最多",
   "task": "统计列表 <code>['a','b','a','c','a']</code> 里每个元素出现的次数并打印。",
   "starter": "items = ['a', 'b', 'a', 'c', 'a']\n\n# 用字典统计\n",
   "hints": [
    {
     "t": "第 1 层 · 思路",
     "where": "用一个空字典 <code>count = {}</code>",
     "why": "键存元素，值存次数。"
    },
    {
     "t": "第 2 层 · 累加",
     "where": "<code>count[x] = count.get(x, 0) + 1</code>",
     "why": "get 取不到时给 0，再加 1，就不用先判断键存不存在。"
    },
    {
     "t": "第 3 层 · 打印",
     "where": "<code>print(count)</code>",
     "why": "结果应该是 {'a': 3, 'b': 1, 'c': 1}。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看统计结果",
     "why": "应为 {'a': 3, 'b': 1, 'c': 1}。如果每个都是 1，说明覆盖而不是累加。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "KeyError 的避免",
     "why": "直接 count[x] += 1 在第一次遇到 x 时会 KeyError；用 get(x, 0) + 1 或先判断。"
    }
   ],
   "terms": [
    {
     "cn": "字典计数",
     "en": "count[x] = …",
     "what": "用字典统计频次。",
     "use": "数出现次数"
    },
    {
     "cn": "默认值",
     "en": "get(x, 0)",
     "what": "取不到就用 0。",
     "use": "避免 KeyError"
    },
    {
     "cn": "遍历列表",
     "en": "for x in items",
     "what": "逐个处理。",
     "use": "统计每一项"
    }
   ],
   "reference": "count = {}  # 空字典存次数\nfor x in items:  # 逐个统计\n    count[x] = count.get(x, 0) + 1  # 取不到就给 0\nprint(count)",
   "lineMap": [
    {
     "where": "# 用字典统计",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-12",
   "lv": 3,
   "type": "py",
   "title": "处理用户输入的空格",
   "task": "字符串 <code>text = '  你好  '</code>，去掉首尾空格并打印长度。",
   "starter": "text = '  你好  '\n\n# 去空格并打印长度\n",
   "hints": [
    {
     "t": "第 1 层 · 去空格",
     "where": "<code>text.strip()</code>",
     "why": "strip 去掉首尾空白，中间的不会动。"
    },
    {
     "t": "第 2 层 · 长度",
     "where": "<code>len(text.strip())</code>",
     "why": "len 返回字符个数，中文一个字算 1。"
    },
    {
     "t": "第 3 层 · 注意",
     "where": "strip 不改原字符串，要赋回变量",
     "why": "字符串不可变，<code>text = text.strip()</code> 才是保存结果。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看长度",
     "why": "「你好」两个字，长度应为 2。若还是 6，说明 strip 的结果没赋回变量。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "strip 只去两端",
     "why": "中间的空格不会动；要去所有空白用 replace(' ', '')。"
    }
   ],
   "terms": [
    {
     "cn": "去空白",
     "en": "strip()",
     "what": "去掉首尾空格/换行。",
     "use": "清理输入"
    },
    {
     "cn": "长度",
     "en": "len()",
     "what": "字符或元素个数。",
     "use": "数长度"
    },
    {
     "cn": "不可变",
     "en": "immutable",
     "what": "字符串方法都返回新字符串。",
     "use": "要重新赋值"
    }
   ],
   "reference": "clean = text.strip()  # 去掉首尾空白\nprint(clean)\nprint(len(clean))  # 数字符个数",
   "lineMap": [
    {
     "where": "# 去空格并打印长度",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-13",
   "lv": 4,
   "type": "py",
   "title": "自己写求最大值",
   "task": "不用内置 max，写循环找出 <code>[12, 45, 7, 30]</code> 里的最大值并打印。",
   "starter": "nums = [12, 45, 7, 30]\n\n# 用循环找最大值\n",
   "hints": [
    {
     "t": "第 1 层 · 先假设第一个最大",
     "where": "<code>big = nums[0]</code>",
     "why": "拿第一个当基准，后面谁大就替换它。"
    },
    {
     "t": "第 2 层 · 遍历比较",
     "where": "<code>if n &gt; big: big = n</code>",
     "why": "逐个比较，把更大的记下来。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "结果应该是 45",
     "why": "如果得到 12，说明 if 写反了或循环没执行。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对答案",
     "why": "最大值应为 45。如果输出 12，说明 if 里的比较方向写反了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "空列表会爆",
     "why": "nums[0] 在空列表上会 IndexError；真实代码里要先判断列表非空。"
    }
   ],
   "terms": [
    {
     "cn": "基准值",
     "en": "big = nums[0]",
     "what": "先假设的最大值。",
     "use": "比较起点"
    },
    {
     "cn": "比较",
     "en": "if n > big",
     "what": "当前更大就替换。",
     "use": "更新最大值"
    },
    {
     "cn": "循环",
     "en": "for n in nums",
     "what": "逐个访问元素。",
     "use": "遍历比较"
    }
   ],
   "reference": "big = nums[0]  # 先假设第一个最大\nfor n in nums:\n    if n > big:  # 更大就替换\n        big = n  # 先假设第一个最大\nprint(big)  # 输出最大值",
   "lineMap": [
    {
     "where": "# 用循环找最大值",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-14",
   "lv": 4,
   "type": "py",
   "title": "try / except 别让它崩",
   "task": "把字符串 <code>'abc'</code> 转成整数，会报错。用 try/except 捕获，打印「转换失败」。",
   "starter": "text = 'abc'\n\n# 用 try/except 捕获异常\n",
   "hints": [
    {
     "t": "第 1 层 · 结构",
     "where": "<code>try:</code> 里写可能出错的代码，<code>except:</code> 里写补救",
     "why": "出异常时不会让整个程序崩掉，而是走 except 分支。"
    },
    {
     "t": "第 2 层 · 具体异常类型",
     "where": "<code>except ValueError:</code>",
     "why": "int('abc') 抛的是 ValueError，写具体类型更安全。"
    },
    {
     "t": "第 3 层 · 打印",
     "where": "except 里 print('转换失败')",
     "why": "可以顺便打印异常对象 e 看具体原因。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看是否打印「转换失败」",
     "why": "程序不该崩，应该正常走 except 分支；如果红字报错，说明 try 没包住那句转换。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别用裸 except",
     "why": "except: 会把所有错误都吞掉（包括你写错的变量名），排查起来很痛苦；写具体类型 ValueError。"
    }
   ],
   "terms": [
    {
     "cn": "异常处理",
     "en": "try / except",
     "what": "捕获错误，避免程序中断。",
     "use": "处理转换失败"
    },
    {
     "cn": "错误类型",
     "en": "ValueError",
     "what": "值不合法时抛出的异常。",
     "use": "int('abc') 会抛它"
    },
    {
     "cn": "异常对象",
     "en": "except ValueError as e",
     "what": "拿到错误详情。",
     "use": "打印原因"
    }
   ],
   "reference": "try:  # 可能出错的代码放这里\n    n = int(text)  # 这行会抛 ValueError\n    print('转换成功：', n)\nexcept ValueError:  # 出错时的补救\n    print('转换失败')",
   "lineMap": [
    {
     "where": "# 用 try/except 捕获异常",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-15",
   "lv": 4,
   "type": "py",
   "title": "类与对象入门",
   "task": "定义一个 <code>Dog</code> 类，有 <code>name</code> 和 <code>bark()</code> 方法（返回「汪汪，我是XX」），创建一只狗并打印。",
   "starter": "# 定义 Dog 类\n\n# 创建对象并调用 bark()\n",
   "hints": [
    {
     "t": "第 1 层 · 结构和 init",
     "where": "<code>class Dog:</code> 里写 <code>def __init__(self, name):</code>",
     "why": "__init__ 是构造方法，创建对象时自动执行，用来存属性。"
    },
    {
     "t": "第 2 层 · self 是什么",
     "where": "每个方法第一个参数都要写 self",
     "why": "self 指「当前这个对象」，通过 self.name 访问自己的属性。"
    },
    {
     "t": "第 3 层 · 方法",
     "where": "<code>def bark(self): return '汪汪，我是' + self.name</code>",
     "why": "调用时 <code>d.bark()</code>，不用手动传 self。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出那句话",
     "why": "应为「汪汪，我是旺财」；如果报 TypeError，多半是忘了 self 或 __init__ 拼错（前后各两个下划线）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "self 不能省",
     "why": "方法定义里第一个参数必须是 self，调用时却不用传——这是 Python 的约定。"
    }
   ],
   "terms": [
    {
     "cn": "类",
     "en": "class",
     "what": "对象的模板。",
     "use": "Dog"
    },
    {
     "cn": "构造方法",
     "en": "__init__",
     "what": "创建对象时自动执行。",
     "use": "存 name"
    },
    {
     "cn": "实例方法",
     "en": "def bark(self)",
     "what": "对象能调用的函数。",
     "use": "叫一声"
    },
    {
     "cn": "self",
     "en": "self",
     "what": "指向当前对象。",
     "use": "访问自己的属性"
    }
   ],
   "reference": "class Dog:  # 定义类\n    def __init__(self, name):  # 构造方法，创建对象时执行\n        self.name = name  # 把自己的名字存起来\n\n    def bark(self):  # 实例方法\n        return '汪汪，我是' + self.name  # 把自己的名字存起来\n\nd = Dog('旺财')\nprint(d.bark())",
   "lineMap": [
    {
     "where": "# 定义 Dog 类",
     "line": "第 1 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-16",
   "lv": 3,
   "type": "choice",
   "title": "print 和 return 有什么区别？",
   "task": "函数里写 print('hi') 和写 return 'hi'，区别是什么？",
   "options": [
    "print 只是显示出来，return 才是把值交回调用者",
    "两者完全一样",
    "return 只能用在循环里",
    "print 会把值存起来"
   ],
   "correct": 0,
   "explain": "print 是输出到屏幕（副作用），return 是把结果交给调用处。函数没有 return 时返回 None，所以 x = f() 会拿到 None。",
   "hints": [
    {
     "t": "第 1 层 · 想想取值的场景",
     "where": "<code>x = f()</code> 时 x 是什么",
     "why": "只有 return 才能让 x 拿到值；print 的函数 x 是 None。"
    },
    {
     "t": "第 2 层 · 什么时候用 print",
     "where": "给用户看的时候",
     "why": "调试信息、命令行输出用 print。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "一句记法：**print 是说话，return 是交货**。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想 x = f() 的结果",
     "why": "只有 return 能让 x 拿到值；print 的函数 x 是 None。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "return 后面的代码不执行",
     "why": "return 会立刻结束函数，写在前面的 print 会执行，写在后面的永远跑不到。"
    }
   ],
   "terms": [
    {
     "cn": "输出",
     "en": "print",
     "what": "把内容显示出来，不返回给调用者。",
     "use": "给人看"
    },
    {
     "cn": "返回",
     "en": "return",
     "what": "把结果交给调用处。",
     "use": "给程序用"
    },
    {
     "cn": "None",
     "en": "None",
     "what": "没有 return 时函数返回它。",
     "use": "常见坑"
    }
   ]
  },
  {
   "id": "py-17",
   "lv": 4,
   "type": "py",
   "title": "字符串分割与拼接",
   "task": "把 <code>'苹果,香蕉,橘子'</code> 按逗号拆成列表，再把它们用「 / 」连接起来打印。",
   "starter": "text = '苹果,香蕉,橘子'\n\n# 先 split，再 join\n",
   "hints": [
    {
     "t": "第 1 层 · 分割",
     "where": "<code>text.split(',')</code>",
     "why": "split 按分隔符切成列表。"
    },
    {
     "t": "第 2 层 · 连接",
     "where": "<code>' / '.join(items)</code>",
     "why": "join 是「分隔符.join(列表)」，注意是谁调用它。"
    },
    {
     "t": "第 3 层 · 打印",
     "where": "<code>print(' / '.join(text.split(',')))</code>",
     "why": "可以直接链式写，也可以分两步更清楚。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看输出格式",
     "why": "应为「苹果 / 香蕉 / 橘子」，斜杠两边有空格。如果还是逗号，说明 split 后没 join。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "join 是谁的方法",
     "why": "写法是 '分隔符'.join(列表)，不是 列表.join('分隔符')——顺序反了会报错。"
    }
   ],
   "terms": [
    {
     "cn": "分割",
     "en": "split(',')",
     "what": "按分隔符切成列表。",
     "use": "拆成三项"
    },
    {
     "cn": "连接",
     "en": "' / '.join(list)",
     "what": "把列表拼成字符串。",
     "use": "用斜杠连"
    },
    {
     "cn": "链式调用",
     "en": "a.b().c()",
     "what": "一步步处理。",
     "use": "简化写法"
    }
   ],
   "reference": "items = text.split(',')  # 按逗号切成列表\nprint(' / '.join(items))  # 用斜杠连起来",
   "lineMap": [
    {
     "where": "# 先 split，再 join",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-18",
   "lv": 4,
   "type": "py",
   "title": "统计成绩：平均分和最高分",
   "task": "有成绩列表 <code>[78, 92, 65, 88]</code>，算出平均分（保留一位小数）和最高分并打印。",
   "starter": "scores = [78, 92, 65, 88]\n\n# 算平均分和最高分\n",
   "hints": [
    {
     "t": "第 1 层 · 平均分",
     "where": "<code>sum(scores) / len(scores)</code>",
     "why": "总和除以个数；注意 Python 3 的 / 结果是浮点数。"
    },
    {
     "t": "第 2 层 · 保留一位小数",
     "where": "<code>round(avg, 1)</code>",
     "why": "round 四舍五入到指定小数位。"
    },
    {
     "t": "第 3 层 · 最高分",
     "where": "<code>max(scores)</code>",
     "why": "这道题允许用内置函数，前面那道是让你手写理解原理。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "心算一遍",
     "why": "(78+92+65+88)/4 = 80.75，保留一位小数 80.8；最高分 92。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "除以 0",
     "why": "空列表 len 为 0，会 ZeroDivisionError；真实代码里先判断列表非空。"
    }
   ],
   "terms": [
    {
     "cn": "求和",
     "en": "sum()",
     "what": "把列表所有数相加。",
     "use": "算总分"
    },
    {
     "cn": "最大值",
     "en": "max()",
     "what": "列表里最大的。",
     "use": "最高分"
    },
    {
     "cn": "四舍五入",
     "en": "round(x, 1)",
     "what": "保留指定位数。",
     "use": "平均分"
    },
    {
     "cn": "浮点除法",
     "en": "/",
     "what": "结果带小数。",
     "use": "平均分"
    }
   ],
   "reference": "avg = sum(scores) / len(scores)  # 总分\nprint('平均分：', round(avg, 1))  # 保留一位小数\nprint('最高分：', max(scores))  # 最高分",
   "lineMap": [
    {
     "where": "# 算平均分和最高分",
     "line": "第 3 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-19",
   "lv": 5,
   "type": "py",
   "title": "综合：成绩报告",
   "task": "students = [{'name':'小明','score':78}, {'name':'小红','score':92}, {'name':'小刚','score':65}]<br>打印每个人的名字和成绩，再打印平均分。",
   "starter": "students = [\n    {'name': '小明', 'score': 78},\n    {'name': '小红', 'score': 92},\n    {'name': '小刚', 'score': 65},\n]\n\n# 遍历打印 + 算平均\n",
   "hints": [
    {
     "t": "第 1 层 · 遍历字典列表",
     "where": "<code>for s in students:</code>",
     "why": "s 是每个学生字典，用 s['name'] 取值。"
    },
    {
     "t": "第 2 层 · 累加分数",
     "where": "先 <code>total = 0</code>，循环里 <code>total += s['score']</code>",
     "why": "循环外初始化，循环内累加，这是固定套路。"
    },
    {
     "t": "第 3 层 · 平均分",
     "where": "<code>total / len(students)</code>",
     "why": "除以人数；可以 round 一下。"
    },
    {
     "t": "第 4 层 · 格式",
     "where": "<code>print(s['name'], s['score'])</code> 或 f-string",
     "why": "f-string 排版更整齐。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数行数和对平均分",
     "why": "三行学生 + 一行平均分；平均分应是 (78+92+65)/3 ≈ 78.3。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "累加器放循环外",
     "why": "total = 0 写在循环里会被重置，最后只剩最后一个学生的分数。"
    }
   ],
   "terms": [
    {
     "cn": "字典列表",
     "en": "[{…}, {…}]",
     "what": "每条记录是一个字典。",
     "use": "学生名单"
    },
    {
     "cn": "遍历",
     "en": "for s in students",
     "what": "每次拿到一个字典。",
     "use": "逐个处理"
    },
    {
     "cn": "累加",
     "en": "total += …",
     "what": "在循环里求和。",
     "use": "算总分"
    },
    {
     "cn": "f-string",
     "en": "f'{x}'",
     "what": "格式化输出。",
     "use": "排版"
    }
   ],
   "reference": "total = 0\nfor s in students:  # 逐个学生\n    print(f\"{s['name']}：{s['score']} 分\")  # 格式化输出一行\n    total += s['score']  # 累加分数\navg = total / len(students)  # 平均分\nprint('平均分：', round(avg, 1))  # 格式化输出一行",
   "lineMap": [
    {
     "where": "# 遍历打印 + 算平均",
     "line": "第 7 行",
     "what": "从这行附近开始补代码"
    }
   ]
  },
  {
   "id": "py-20",
   "lv": 5,
   "type": "py",
   "title": "综合：简易记账",
   "task": "实现一个记账小工具：有收支列表，算出总收入、总支出、余额，并按「收入 ≥ 支出」打印「有结余」或「超支」。",
   "starter": "records = [\n    {'type': 'in',  'amount': 3000},\n    {'type': 'out', 'amount': 1200},\n    {'type': 'out', 'amount': 800},\n    {'type': 'in',  'amount': 500},\n]\n\n# 分别累加收入/支出，算余额，判断\n",
   "hints": [
    {
     "t": "第 1 层 · 两个累加器",
     "where": "<code>income = 0</code>、<code>expense = 0</code>",
     "why": "分别统计，比先算净额更清楚。"
    },
    {
     "t": "第 2 层 · 按 type 分支",
     "where": "<code>if r['type'] == 'in': income += r['amount'] else: expense += r['amount']</code>",
     "why": "用 == 比较字符串；注意缩进。"
    },
    {
     "t": "第 3 层 · 余额和判断",
     "where": "<code>balance = income - expense</code>，再 if 判断打印",
     "why": "余额 = 收入 - 支出。"
    },
    {
     "t": "第 4 层 · 检查",
     "where": "收入 3500、支出 2000、余额 1500 → 有结余",
     "why": "如果数字不对，检查有没有把两条 out 都算进去。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "核对三个数",
     "why": "收入 3500、支出 2000、余额 1500，应打印「有结余」。数字不对就检查分支有没有漏算。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "字符串比较",
     "why": "r['type'] == 'in' 的引号和字母都要对；写成 In 或 'IN' 会全部走 else，支出就多算了。"
    }
   ],
   "terms": [
    {
     "cn": "累加器",
     "en": "income = 0",
     "what": "循环外初始化的统计变量。",
     "use": "总收入"
    },
    {
     "cn": "分支",
     "en": "if / else",
     "what": "按条件走不同路径。",
     "use": "区分收支"
    },
    {
     "cn": "余额",
     "en": "income - expense",
     "what": "收入减支出。",
     "use": "判断结余"
    },
    {
     "cn": "比较",
     "en": "==",
     "what": "判断是否相等。",
     "use": "比较 type"
    }
   ],
   "reference": "income = 0  # 两个累加器\nexpense = 0\nfor r in records:\n    if r['type'] == 'in':  # 按类型分流\n        income += r['amount']\n    else:\n        expense += r['amount']\n\nbalance = income - expense  # 余额 = 收入 - 支出\nprint('总收入：', income)\nprint('总支出：', expense)\nprint('余额：', balance)  # 余额 = 收入 - 支出\nif balance >= 0:  # 余额 = 收入 - 支出\n    print('有结余')\nelse:\n    print('超支')",
   "lineMap": [
    {
     "where": "# 分别累加收入/支出，算余额，判断",
     "line": "第 8 行",
     "what": "从这行附近开始补代码"
    },
    {
     "where": "mount",
     "line": "第 2 行",
     "what": "挂载到页面"
    }
   ]
  }
 ]
};
