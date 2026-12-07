window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['py'] = {
 "title": "Python 3",
 "sub": "课程 39 题 + 20 题基础 + 1 道项目题",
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
   ],
   "topic": "打印与变量",
   "topicKey": "py01",
   "group": "py01"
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
   ],
   "topic": "打印与变量",
   "topicKey": "py01",
   "group": "py01"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "列表与字典",
   "topicKey": "py05",
   "group": "py05"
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
   ],
   "topic": "列表与字典",
   "topicKey": "py05",
   "group": "py05"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "函数",
   "topicKey": "py04",
   "group": "py04"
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
   ],
   "topic": "列表与字典",
   "topicKey": "py05",
   "group": "py05"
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
   ],
   "topic": "列表与字典",
   "topicKey": "py05",
   "group": "py05"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "函数",
   "topicKey": "py04",
   "group": "py04"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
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
   ],
   "topic": "基础与综合",
   "topicKey": "py00",
   "group": "py00"
  },
  {
   "id": "py01-01",
   "group": "py01",
   "lv": 1,
   "type": "py",
   "title": "打印三行字",
   "task": "让程序打印三行：第一行「我的第一个程序」，第二行「今天学 Python」，第三行写你自己的名字。",
   "starter": "# 在这里写三行 print\n",
   "reference": "print('我的第一个程序')\nprint('今天学 Python')\nprint('昔涟')",
   "hints": [
    {
     "t": "三行就是三次 print",
     "where": "每行写一个 print('文字')",
     "why": "print 会逐行输出，一行结束自动换行"
    },
    {
     "t": "文字要加引号",
     "where": "用英文单引号或双引号",
     "why": "不加引号会被当成变量名，报 NameError"
    },
    {
     "t": "第三行换成你自己",
     "where": "把「昔涟」换成你的名字",
     "why": "字符串里的内容原样输出"
    },
    {
     "t": "怎么自查",
     "where": "运行后数输出行数",
     "why": "应该正好三行；多出空行说明多加了一次 print()"
    },
    {
     "t": "常见坑",
     "where": "引号成对、括号成对",
     "why": "中文引号“”会报 SyntaxError；括号漏了会报 unexpected EOF"
    }
   ],
   "terms": [
    {
     "cn": "输出",
     "en": "print()",
     "what": "把内容打印到屏幕。",
     "use": "打印三行"
    },
    {
     "cn": "字符串",
     "en": "'文字'",
     "what": "用引号包起来的文本。",
     "use": "三行内容"
    },
    {
     "cn": "换行",
     "en": "自动",
     "what": "print 默认一行结束换行。",
     "use": "三个 print 三行"
    }
   ],
   "topic": "打印与变量",
   "topicKey": "py01"
  },
  {
   "id": "py01-02",
   "group": "py01",
   "lv": 2,
   "type": "py",
   "title": "问名字再问好",
   "task": "用 input 问用户名字，然后打印「你好，XXX」。<br><b>注意：</b>网页里没有键盘输入，先用变量 <code>name = '小明'</code> 代替 input 那一步。",
   "starter": "name = '小明'   # 这里本来应该是 input('你叫什么？')\n\n# 打印问候\n",
   "reference": "name = '小明'\nprint('你好，' + name)",
   "hints": [
    {
     "t": "input 的作用",
     "where": "input() 会等用户输入并返回字符串",
     "why": "网页版环境不支持键盘输入，所以用变量模拟"
    },
    {
     "t": "拼接",
     "where": "用 + 把「你好，」和 name 连起来",
     "why": "两边都得是字符串才能加"
    },
    {
     "t": "也可以用 f-string",
     "where": "print(f'你好，{name}')",
     "why": "花括号里放变量，比加号清楚"
    },
    {
     "t": "怎么自查",
     "where": "输出应是「你好，小明」",
     "why": "如果出现「你好，小明小明」说明拼错了"
    },
    {
     "t": "常见坑",
     "where": "别把变量放引号里",
     "why": "'你好，name' 会原样输出 name 三个字母"
    }
   ],
   "terms": [
    {
     "cn": "输入",
     "en": "input()",
     "what": "读取用户输入，返回字符串。",
     "use": "网页里用变量代替"
    },
    {
     "cn": "拼接",
     "en": "'a' + b",
     "what": "字符串相加是连接。",
     "use": "拼问候语"
    },
    {
     "cn": "f-string",
     "en": "f'…{x}…'",
     "what": "字符串里直接插变量。",
     "use": "另一种写法"
    }
   ],
   "topic": "打印与变量",
   "topicKey": "py01"
  },
  {
   "id": "py01-03",
   "group": "py01",
   "lv": 2,
   "type": "py",
   "title": "故意写错，看报错",
   "task": "把 starter 里 print 的引号删掉一个，运行一次，然后<b>把报错信息抄在注释里</b>（用 # 开头）。",
   "starter": "print('你好')\n\n# 删掉一个引号跑一次，把报错抄在这里：\n",
   "reference": "# SyntaxError: invalid syntax\n# 或者 EOL while scanning string literal\nprint('你好')",
   "hints": [
    {
     "t": "先制造错误",
     "where": "删掉结尾那个单引号",
     "why": "Python 会认为字符串没结束"
    },
    {
     "t": "看哪里",
     "where": "输出框里的「[错误]」后面",
     "why": "错误类型和行号都会写明"
    },
    {
     "t": "报错怎么读",
     "where": "SyntaxError 是语法错",
     "why": "通常是括号、引号、冒号没配对"
    },
    {
     "t": "抄下来",
     "where": "用 # 开头写进注释",
     "why": "注释不会执行，但能留下记录"
    },
    {
     "t": "最后改回来",
     "where": "把引号补上再运行一次",
     "why": "确认程序能正常跑"
    }
   ],
   "terms": [
    {
     "cn": "语法错误",
     "en": "SyntaxError",
     "what": "代码结构不对，根本没执行。",
     "use": "引号/冒号没配对"
    },
    {
     "cn": "注释",
     "en": "#",
     "what": "不执行的说明文字。",
     "use": "抄报错"
    },
    {
     "cn": "报错行号",
     "en": "line N",
     "what": "Python 会指出哪一行出问题。",
     "use": "从那一行往上找"
    }
   ],
   "topic": "打印与变量",
   "topicKey": "py01"
  },
  {
   "id": "py02-01",
   "group": "py02",
   "lv": 2,
   "type": "py",
   "title": "自我介绍（类型转换）",
   "task": "给定姓名和年龄变量，输出「张三，你明年 19 岁」。<br>注意年龄是数字，要转成字符串才能拼。",
   "starter": "name = '张三'\nage = 18\n\n# 输出「张三，你明年 19 岁」\n",
   "reference": "print(f'{name}，你明年 {age + 1} 岁')",
   "hints": [
    {
     "t": "先算明年",
     "where": "age + 1 得到 19",
     "why": "数字加法，不是拼接"
    },
    {
     "t": "再拼句子",
     "where": "f-string 里放 {age+1}",
     "why": "花括号里可以直接写表达式"
    },
    {
     "t": "用 + 的写法",
     "where": "'，你明年 ' + str(age+1) + ' 岁'",
     "why": "数字必须 str() 才能和字符串相加"
    },
    {
     "t": "怎么自查",
     "where": "输出应是「张三，你明年 19 岁」",
     "why": "出现 181 说明拼成了字符串"
    },
    {
     "t": "常见坑",
     "where": "'18' + 1",
     "why": "字符串加数字会 TypeError"
    }
   ],
   "terms": [
    {
     "cn": "算术",
     "en": "age + 1",
     "what": "数字加一。",
     "use": "算明年年龄"
    },
    {
     "cn": "类型转换",
     "en": "str()",
     "what": "数字转字符串。",
     "use": "拼接前必须转"
    },
    {
     "cn": "f-string",
     "en": "f'…{x}…'",
     "what": "插值又算又拼。",
     "use": "一步到位"
    }
   ],
   "topic": "数据类型",
   "topicKey": "py02"
  },
  {
   "id": "py02-02",
   "group": "py02",
   "lv": 2,
   "type": "py",
   "title": "两个数的四则运算",
   "task": "输入两个数（网页里用变量 a=7、b=3 代替），输出它们的和、差、积、商。",
   "starter": "a = 7\nb = 3\n\n# 输出四个结果\n",
   "reference": "print('和：', a + b)\nprint('差：', a - b)\nprint('积：', a * b)\nprint('商：', a / b)",
   "hints": [
    {
     "t": "四个运算符",
     "where": "+ - * /",
     "why": "/ 得到的是小数"
    },
    {
     "t": "一次打印",
     "where": "print('和：', a + b)",
     "why": "逗号会加空格，读起来自然"
    },
    {
     "t": "商的精度",
     "where": "7/3 = 2.3333…",
     "why": "要保留两位用 round(a/b, 2)"
    },
    {
     "t": "怎么自查",
     "where": "和 10、差 4、积 21、商 2.33",
     "why": "四个都能对上才算对"
    },
    {
     "t": "常见坑",
     "where": "除以零",
     "why": "b 为 0 时 a/b 会 ZeroDivisionError"
    }
   ],
   "terms": [
    {
     "cn": "运算符",
     "en": "+ - * /",
     "what": "加 减 乘 除。",
     "use": "四则运算"
    },
    {
     "cn": "浮点结果",
     "en": "/",
     "what": "真除法，结果带小数。",
     "use": "7/3"
    },
    {
     "cn": "四舍五入",
     "en": "round()",
     "what": "保留指定小数位。",
     "use": "商保留两位"
    }
   ],
   "topic": "数据类型",
   "topicKey": "py02"
  },
  {
   "id": "py02-03",
   "group": "py02",
   "lv": 2,
   "type": "py",
   "title": "圆的面积",
   "task": "半径 r = 5，算面积（3.14 * r ** 2），输出保留两位小数。",
   "starter": "r = 5\n\n# 算面积并保留两位小数\n",
   "reference": "area = 3.14 * r ** 2\nprint(round(area, 2))",
   "hints": [
    {
     "t": "平方怎么写",
     "where": "r ** 2",
     "why": "两个星号是乘方，不是 r*2"
    },
    {
     "t": "套公式",
     "where": "3.14 * r ** 2",
     "why": "先算平方再乘 3.14"
    },
    {
     "t": "保留两位",
     "where": "round(area, 2)",
     "why": "返回四舍五入后的数字"
    },
    {
     "t": "怎么自查",
     "where": "3.14×25 = 78.5",
     "why": "输出应为 78.5"
    },
    {
     "t": "常见坑",
     "where": "r*2 是 10",
     "why": "那是直径，不是面积"
    }
   ],
   "terms": [
    {
     "cn": "乘方",
     "en": "**",
     "what": "几的几次方。",
     "use": "r ** 2"
    },
    {
     "cn": "保留小数",
     "en": "round(x, 2)",
     "what": "四舍五入到两位。",
     "use": "面积"
    },
    {
     "cn": "圆周率",
     "en": "3.14",
     "what": "题目给的近似值。",
     "use": "算面积"
    }
   ],
   "topic": "数据类型",
   "topicKey": "py02"
  },
  {
   "id": "py02-04",
   "group": "py02",
   "lv": 3,
   "type": "py",
   "title": "三位数各位相加",
   "task": "输入三位数 n = 385，用 // 和 % 算出各位数字之和（3+8+5=16）。",
   "starter": "n = 385\n\n# 用 // 和 % 取出每一位\n",
   "reference": "a = n // 100\nb = n // 10 % 10\nc = n % 10\nprint(a + b + c)",
   "hints": [
    {
     "t": "// 是什么",
     "where": "整除，只留商",
     "why": "385 // 100 = 3"
    },
    {
     "t": "% 是什么",
     "where": "取余数",
     "why": "385 % 10 = 5"
    },
    {
     "t": "中间位怎么取",
     "where": "先 //10 再 %10",
     "why": "(385//10)=38，38%10=8"
    },
    {
     "t": "怎么自查",
     "where": "3+8+5 = 16",
     "why": "输出 16 才算对"
    },
    {
     "t": "常见坑",
     "where": "顺序反了",
     "why": "n % 10 // 10 永远是 0"
    }
   ],
   "terms": [
    {
     "cn": "整除",
     "en": "//",
     "what": "只要整数部分。",
     "use": "取百位"
    },
    {
     "cn": "取余",
     "en": "%",
     "what": "只要余数。",
     "use": "取个位"
    },
    {
     "cn": "组合",
     "en": "n//10%10",
     "what": "先移一位再取末位。",
     "use": "取十位"
    }
   ],
   "topic": "数据类型",
   "topicKey": "py02"
  },
  {
   "id": "py03-01",
   "group": "py03",
   "lv": 2,
   "type": "py",
   "title": "分数等级",
   "task": "score = 86，按 90+ 优秀、75+ 良好、60+ 及格、否则不及格 输出等级。",
   "starter": "score = 86\n\n# 用 if / elif / else\n",
   "reference": "if score >= 90:\n    print('优秀')\nelif score >= 75:\n    print('良好')\nelif score >= 60:\n    print('及格')\nelse:\n    print('不及格')",
   "hints": [
    {
     "t": "多个条件用 elif",
     "where": "if / elif / elif / else",
     "why": "只会执行第一个成立的分支"
    },
    {
     "t": "顺序很重要",
     "where": "从高到低判断",
     "why": "先判 60 的话，95 也会被归成及格"
    },
    {
     "t": "缩进",
     "where": "每个分支里 print 缩进 4 格",
     "why": "不缩进就跑到条件外面了"
    },
    {
     "t": "怎么自查",
     "where": "86 应输出「良好」",
     "why": "改 95 输出优秀、50 输出不及格，各测一次"
    },
    {
     "t": "常见坑",
     "where": "用了多个独立 if",
     "why": "那样会打印多个等级"
    }
   ],
   "terms": [
    {
     "cn": "多分支",
     "en": "if/elif/else",
     "what": "按顺序判断，只走一条。",
     "use": "四个等级"
    },
    {
     "cn": "顺序",
     "en": "从高到低",
     "what": "先判断严的条件。",
     "use": "避免漏判"
    },
    {
     "cn": "缩进",
     "en": "4 空格",
     "what": "表示代码属于哪个分支。",
     "use": "别漏"
    }
   ],
   "topic": "条件与循环",
   "topicKey": "py03"
  },
  {
   "id": "py03-02",
   "group": "py03",
   "lv": 2,
   "type": "py",
   "title": "打印 1~100 的偶数",
   "task": "用 for + range + if 打印 1 到 100 之间的所有偶数（每行一个）。",
   "starter": "# 打印 1~100 的偶数\n",
   "reference": "for i in range(1, 101):\n    if i % 2 == 0:\n        print(i)",
   "hints": [
    {
     "t": "遍历范围",
     "where": "range(1, 101)",
     "why": "含头不含尾，正好到 100"
    },
    {
     "t": "判断偶数",
     "where": "i % 2 == 0",
     "why": "余数为 0 就是偶数"
    },
    {
     "t": "缩进两层",
     "where": "if 在 for 里，print 在 if 里",
     "why": "少一层就会全部打印"
    },
    {
     "t": "怎么自查",
     "where": "第一行是 2，最后一行是 100",
     "why": "一共 50 个数字"
    },
    {
     "t": "常见坑",
     "where": "range 写成 range(100)",
     "why": "那样最多到 99，缺 100"
    }
   ],
   "terms": [
    {
     "cn": "范围",
     "en": "range(1, 101)",
     "what": "1 到 100。",
     "use": "遍历"
    },
    {
     "cn": "偶数判断",
     "en": "i % 2 == 0",
     "what": "余数为零。",
     "use": "筛选"
    },
    {
     "cn": "两层缩进",
     "en": "for → if → print",
     "what": "嵌套关系靠缩进表达。",
     "use": "别写平"
    }
   ],
   "topic": "条件与循环",
   "topicKey": "py03"
  },
  {
   "id": "py03-03",
   "group": "py03",
   "lv": 3,
   "type": "py",
   "title": "判断质数",
   "task": "n = 29，判断它是不是质数并输出结果（只能被 1 和自身整除）。",
   "starter": "n = 29\n\n# 判断质数\n",
   "reference": "is_prime = True\nfor i in range(2, n):\n    if n % i == 0:\n        is_prime = False\n        break\nprint('质数' if is_prime else '不是质数')",
   "hints": [
    {
     "t": "思路",
     "where": "从 2 试到 n-1，能整除就不是质数",
     "why": "一旦找到因数就可以停"
    },
    {
     "t": "标志变量",
     "where": "先假设 is_prime = True",
     "why": "找到因数就改成 False"
    },
    {
     "t": "提前结束",
     "where": "break 跳出循环",
     "why": "不用继续试了"
    },
    {
     "t": "怎么自查",
     "where": "29 是质数，30 不是",
     "why": "两个都测一遍"
    },
    {
     "t": "常见坑",
     "where": "1 和 0 要单独处理",
     "why": "它们不是质数，范围要从 2 开始"
    }
   ],
   "terms": [
    {
     "cn": "质数",
     "en": "prime",
     "what": "只能被 1 和自身整除的数。",
     "use": "判断对象"
    },
    {
     "cn": "标志变量",
     "en": "is_prime",
     "what": "记录状态的布尔值。",
     "use": "先假设是质数"
    },
    {
     "cn": "跳出",
     "en": "break",
     "what": "立刻结束循环。",
     "use": "找到因数就停"
    }
   ],
   "topic": "条件与循环",
   "topicKey": "py03"
  },
  {
   "id": "py03-04",
   "group": "py03",
   "lv": 3,
   "type": "py",
   "title": "猜数字（简化版）",
   "task": "程序想一个数 42；用 while 循环模拟用户猜 50 → 30 → 42，每次提示「大了/小了」，猜对结束。<br>（网页里没有键盘，用预设的猜测列表模拟）",
   "starter": "target = 42\nguesses = [50, 30, 42]\n\n# 遍历猜测，给出提示\n",
   "reference": "target = 42\nguesses = [50, 30, 42]\nfor g in guesses:\n    if g > target:\n        print(g, '大了')\n    elif g < target:\n        print(g, '小了')\n    else:\n        print(g, '猜对了')\n        break",
   "hints": [
    {
     "t": "为什么用 while",
     "where": "真实场景要一直等输入，直到猜对",
     "why": "这里用 for 遍历预设值更简单"
    },
    {
     "t": "三个分支",
     "where": "大于/小于/等于",
     "why": "各给不同提示"
    },
    {
     "t": "猜对就停",
     "where": "break",
     "why": "不然后面还会继续猜"
    },
    {
     "t": "怎么自查",
     "where": "输出依次是 50 大了、30 小了、42 猜对了",
     "why": "三行缺一不可"
    },
    {
     "t": "常见坑",
     "where": "把 = 当比较",
     "why": "if g = target 是赋值，语法错误"
    }
   ],
   "terms": [
    {
     "cn": "循环",
     "en": "while / for",
     "what": "重复直到条件变化。",
     "use": "猜数字"
    },
    {
     "cn": "分支",
     "en": "if/elif/else",
     "what": "三种情况。",
     "use": "大/小/对"
    },
    {
     "cn": "跳出",
     "en": "break",
     "what": "猜对就结束。",
     "use": "别继续猜"
    }
   ],
   "topic": "条件与循环",
   "topicKey": "py03"
  },
  {
   "id": "py03-05",
   "group": "py03",
   "lv": 2,
   "type": "py",
   "title": "1~100 累加和",
   "task": "用 for 循环算 1+2+…+100 并打印结果。",
   "starter": "total = 0\n\n# 累加\n",
   "reference": "total = 0\nfor i in range(1, 101):\n    total += i\nprint(total)",
   "hints": [
    {
     "t": "累加器",
     "where": "先 total = 0",
     "why": "循环外初始化"
    },
    {
     "t": "范围",
     "where": "range(1, 101)",
     "why": "包含 100"
    },
    {
     "t": "累加",
     "where": "total += i",
     "why": "每轮往上加"
    },
    {
     "t": "怎么自查",
     "where": "结果 5050",
     "why": "得到 4950 就是少了 100"
    },
    {
     "t": "常见坑",
     "where": "把 total 写在循环里",
     "why": "每次归零，最后只剩 100"
    }
   ],
   "terms": [
    {
     "cn": "累加",
     "en": "total += i",
     "what": "在原值上加。",
     "use": "求和"
    },
    {
     "cn": "初始化",
     "en": "total = 0",
     "what": "循环外先归零。",
     "use": "必须放外面"
    },
    {
     "cn": "范围",
     "en": "range(1, 101)",
     "what": "1 到 100。",
     "use": "含头不含尾"
    }
   ],
   "topic": "条件与循环",
   "topicKey": "py03"
  },
  {
   "id": "py04-01",
   "group": "py04",
   "lv": 3,
   "type": "py",
   "title": "三个数里最大的",
   "task": "写函数 <code>max_of(a, b, c)</code> 返回三个数里最大的，并测试 max_of(3, 9, 5)。",
   "starter": "# 定义 max_of\n\n# 测试 print(max_of(3, 9, 5))\n",
   "reference": "def max_of(a, b, c):\n    if a >= b and a >= c:\n        return a\n    elif b >= a and b >= c:\n        return b\n    else:\n        return c\n\nprint(max_of(3, 9, 5))",
   "hints": [
    {
     "t": "函数骨架",
     "where": "def max_of(a, b, c):",
     "why": "三个参数，一个返回值"
    },
    {
     "t": "比较思路",
     "where": "先假设 a 最大，逐个比较",
     "why": "谁大就返回谁"
    },
    {
     "t": "别忘了 return",
     "where": "没有 return 会返回 None",
     "why": "print 只是显示，不交回值"
    },
    {
     "t": "怎么自查",
     "where": "max_of(3,9,5) 应输出 9",
     "why": "再试 max_of(9,3,5) 也应是 9"
    },
    {
     "t": "常见坑",
     "where": "用 and 连写条件",
     "why": "if a >= b and a >= c 少一个都不行"
    }
   ],
   "terms": [
    {
     "cn": "函数",
     "en": "def",
     "what": "定义可复用的代码块。",
     "use": "max_of"
    },
    {
     "cn": "参数",
     "en": "(a, b, c)",
     "what": "传进来的值。",
     "use": "三个数"
    },
    {
     "cn": "返回",
     "en": "return",
     "what": "交回结果。",
     "use": "最大值"
    }
   ],
   "topic": "函数",
   "topicKey": "py04"
  },
  {
   "id": "py04-02",
   "group": "py04",
   "lv": 3,
   "type": "py",
   "title": "统计元音字母",
   "task": "写 <code>count_vowels(text)</code> 统计字符串里 aeiou 的个数（不区分大小写），测试 'Hello World'。",
   "starter": "# 定义 count_vowels\n",
   "reference": "def count_vowels(text):\n    count = 0\n    for ch in text.lower():\n        if ch in 'aeiou':\n            count += 1\n    return count\n\nprint(count_vowels('Hello World'))",
   "hints": [
    {
     "t": "统一小写",
     "where": "text.lower()",
     "why": "这样 A 和 a 都能算"
    },
    {
     "t": "遍历字符",
     "where": "for ch in text",
     "why": "字符串也能循环，每个字符一次"
    },
    {
     "t": "判断元音",
     "where": "if ch in 'aeiou'",
     "why": "in 可以判断是否包含"
    },
    {
     "t": "怎么自查",
     "where": "'Hello World' 有 3 个元音",
     "why": "e、o、o 三个"
    },
    {
     "t": "常见坑",
     "where": "忘了 return",
     "why": "只 print 的话函数返回 None"
    }
   ],
   "terms": [
    {
     "cn": "转小写",
     "en": "lower()",
     "what": "全部变 lowercase。",
     "use": "统一比较"
    },
    {
     "cn": "成员判断",
     "en": "in",
     "what": "是否包含在序列里。",
     "use": "判断元音"
    },
    {
     "cn": "遍历字符串",
     "en": "for ch in text",
     "what": "逐字符处理。",
     "use": "统计"
    }
   ],
   "topic": "函数",
   "topicKey": "py04"
  },
  {
   "id": "py04-03",
   "group": "py04",
   "lv": 3,
   "type": "py",
   "title": "is_even + 筛选偶数",
   "task": "写 <code>is_even(n)</code> 返回是否偶数，再用它筛选 1~20 的偶数并打印列表。",
   "starter": "# 定义 is_even\n\n# 筛选 1~20 的偶数\n",
   "reference": "def is_even(n):\n    return n % 2 == 0\n\nevens = [i for i in range(1, 21) if is_even(i)]\nprint(evens)",
   "hints": [
    {
     "t": "返回布尔值",
     "where": "return n % 2 == 0",
     "why": "比较表达式本身就是 True/False"
    },
    {
     "t": "列表推导式",
     "where": "[i for i in range(1,21) if is_even(i)]",
     "why": "一行筛选"
    },
    {
     "t": "普通写法",
     "where": "for + append",
     "why": "思路一样，只是长一些"
    },
    {
     "t": "怎么自查",
     "where": "结果应有 10 个数，从 2 到 20",
     "why": "数一数长度"
    },
    {
     "t": "常见坑",
     "where": "range(20) 少了 20",
     "why": "要写 range(1, 21)"
    }
   ],
   "terms": [
    {
     "cn": "布尔返回",
     "en": "return n % 2 == 0",
     "what": "直接返回判断结果。",
     "use": "is_even"
    },
    {
     "cn": "列表推导",
     "en": "[x for x in … if …]",
     "what": "一行生成列表。",
     "use": "筛选偶数"
    },
    {
     "cn": "范围",
     "en": "range(1, 21)",
     "what": "1 到 20。",
     "use": "含头不含尾"
    }
   ],
   "topic": "函数",
   "topicKey": "py04"
  },
  {
   "id": "py04-04",
   "group": "py04",
   "lv": 4,
   "type": "py",
   "title": "把猜数字改成函数",
   "task": "写 <code>guess_game(target, guesses)</code>：遍历猜测列表，返回猜对的次数（猜中即停）。",
   "starter": "# 定义 guess_game\n",
   "reference": "def guess_game(target, guesses):\n    times = 0\n    for g in guesses:\n        times += 1\n        if g > target:\n            print(g, '大了')\n        elif g < target:\n            print(g, '小了')\n        else:\n            print(g, '猜对了')\n            break\n    return times\n\nprint('共猜', guess_game(42, [50, 30, 42]), '次')",
   "hints": [
    {
     "t": "参数化",
     "where": "target 和 guesses 都从外面传",
     "why": "函数不写死具体值，才能复用"
    },
    {
     "t": "计数",
     "where": "每轮 times += 1",
     "why": "记录猜了几次"
    },
    {
     "t": "提前结束",
     "where": "猜对 break",
     "why": "次数就停在那一刻"
    },
    {
     "t": "怎么自查",
     "where": "猜 [50,30,42] 应返回 3",
     "why": "换成 [42] 应返回 1"
    },
    {
     "t": "常见坑",
     "where": "return 写进循环里",
     "why": "会只执行第一轮就结束"
    }
   ],
   "terms": [
    {
     "cn": "参数",
     "en": "(target, guesses)",
     "what": "数据和猜测列表都传进来。",
     "use": "复用"
    },
    {
     "cn": "计数",
     "en": "times += 1",
     "what": "累计次数。",
     "use": "返回结果"
    },
    {
     "cn": "循环内 return",
     "en": "坑",
     "what": "会提前退出函数。",
     "use": "放循环外"
    }
   ],
   "topic": "函数",
   "topicKey": "py04"
  },
  {
   "id": "py04-05",
   "group": "py04",
   "lv": 4,
   "type": "py",
   "title": "FizzBuzz",
   "task": "写 <code>fizz_buzz(n)</code>：3 的倍数返回 'Fizz'，5 的倍数返回 'Buzz'，都是返回 'FizzBuzz'，否则返回数字本身。再打印 1~15 的结果。",
   "starter": "# 定义 fizz_buzz\n\n# 打印 1~15\n",
   "reference": "def fizz_buzz(n):\n    if n % 15 == 0:\n        return 'FizzBuzz'\n    if n % 3 == 0:\n        return 'Fizz'\n    if n % 5 == 0:\n        return 'Buzz'\n    return n\n\nfor i in range(1, 16):\n    print(fizz_buzz(i))",
   "hints": [
    {
     "t": "先判 15",
     "where": "同时是 3 和 5 的倍数要先判断",
     "why": "否则会被 Fizz 抢先返回"
    },
    {
     "t": "顺序",
     "where": "15 → 3 → 5 → 其他",
     "why": "顺序错了结果就错"
    },
    {
     "t": "返回数字",
     "where": "最后 return n",
     "why": "不是字符串，是原数字"
    },
    {
     "t": "怎么自查",
     "where": "15 应输出 FizzBuzz",
     "why": "9 输出 Fizz，10 输出 Buzz"
    },
    {
     "t": "常见坑",
     "where": "用 n % 3 == 0 or n % 5 == 0",
     "why": "那样 15 只会返回 Fizz"
    }
   ],
   "terms": [
    {
     "cn": "取余",
     "en": "%",
     "what": "判断倍数。",
     "use": "n % 3 == 0"
    },
    {
     "cn": "条件顺序",
     "en": "15 优先",
     "what": "更特殊的先判断。",
     "use": "避免被抢先"
    },
    {
     "cn": "多返回值",
     "en": "return",
     "what": "不同分支返回不同内容。",
     "use": "Fizz/Buzz/数字"
    }
   ],
   "topic": "函数",
   "topicKey": "py04"
  },
  {
   "id": "py05-01",
   "group": "py05",
   "lv": 3,
   "type": "py",
   "title": "最高、最低、平均",
   "task": "scores = [78, 92, 65, 88, 95]，输出最高分、最低分、平均分（保留一位小数）。",
   "starter": "scores = [78, 92, 65, 88, 95]\n\n# 输出三个结果\n",
   "reference": "print('最高：', max(scores))\nprint('最低：', min(scores))\nprint('平均：', round(sum(scores) / len(scores), 1))",
   "hints": [
    {
     "t": "最高最低",
     "where": "max() / min()",
     "why": "内置函数直接用"
    },
    {
     "t": "总和",
     "where": "sum(scores)",
     "why": "不用手写循环"
    },
    {
     "t": "平均",
     "where": "sum/len",
     "why": "相除得到浮点数"
    },
    {
     "t": "怎么自查",
     "where": "最高 95、最低 65、平均 83.6",
     "why": "对一下数"
    },
    {
     "t": "常见坑",
     "where": "空列表求平均",
     "why": "len 为 0 会 ZeroDivisionError"
    }
   ],
   "terms": [
    {
     "cn": "最大值",
     "en": "max()",
     "what": "列表里最大的。",
     "use": "最高分"
    },
    {
     "cn": "最小值",
     "en": "min()",
     "what": "最小的。",
     "use": "最低分"
    },
    {
     "cn": "求和",
     "en": "sum()",
     "what": "全部相加。",
     "use": "算平均"
    }
   ],
   "topic": "列表与字典",
   "topicKey": "py05"
  },
  {
   "id": "py05-02",
   "group": "py05",
   "lv": 3,
   "type": "py",
   "title": "去掉重复元素",
   "task": "把 <code>[3, 1, 3, 2, 1, 5]</code> 去重，并保持原来的先后顺序，输出结果。",
   "starter": "nums = [3, 1, 3, 2, 1, 5]\n\n# 去重并保持顺序\n",
   "reference": "seen = []\nfor n in nums:\n    if n not in seen:\n        seen.append(n)\nprint(seen)",
   "hints": [
    {
     "t": "最简单的方法",
     "where": "set(nums) 能去重",
     "why": "但顺序会乱，不满足题目要求"
    },
    {
     "t": "保持顺序",
     "where": "用一个新列表，没见过才加",
     "why": "n not in seen 判断"
    },
    {
     "t": "set 的取舍",
     "where": "要顺序就用循环，要速度就用 set",
     "why": "数据量小时差别不大"
    },
    {
     "t": "怎么自查",
     "where": "结果应是 [3, 1, 2, 5]",
     "why": "顺序必须对"
    },
    {
     "t": "常见坑",
     "where": "直接 list(set(nums))",
     "why": "顺序变成 1, 2, 3, 5，不符合要求"
    }
   ],
   "terms": [
    {
     "cn": "集合",
     "en": "set()",
     "what": "去重但无序。",
     "use": "只关心唯一性时"
    },
    {
     "cn": "成员判断",
     "en": "in",
     "what": "是否已存在。",
     "use": "去重"
    },
    {
     "cn": "新列表",
     "en": "append",
     "what": "按顺序收集。",
     "use": "保持原序"
    }
   ],
   "topic": "列表与字典",
   "topicKey": "py05"
  },
  {
   "id": "py05-03",
   "group": "py05",
   "lv": 3,
   "type": "py",
   "title": "统计每个字出现次数",
   "task": "统计 text = '你好世界你好' 里每个字出现的次数，输出字典。",
   "starter": "text = '你好世界你好'\n\n# 用字典统计\n",
   "reference": "count = {}\nfor ch in text:\n    count[ch] = count.get(ch, 0) + 1\nprint(count)",
   "hints": [
    {
     "t": "空字典",
     "where": "count = {}",
     "why": "键是字，值是次数"
    },
    {
     "t": "累加技巧",
     "where": "count.get(ch, 0) + 1",
     "why": "取不到就当 0"
    },
    {
     "t": "遍历字符串",
     "where": "for ch in text",
     "why": "中文字符也算一个字符"
    },
    {
     "t": "怎么自查",
     "where": "应是 {'你':2,'好':2,'世':1,'界':1}",
     "why": "顺序可能不同，值要对"
    },
    {
     "t": "常见坑",
     "where": "直接 count[ch] += 1",
     "why": "第一次遇到会 KeyError"
    }
   ],
   "terms": [
    {
     "cn": "字典",
     "en": "{}",
     "what": "键值对容器。",
     "use": "统计次数"
    },
    {
     "cn": "取默认值",
     "en": "get(ch, 0)",
     "what": "没有这个键就返回 0。",
     "use": "避免 KeyError"
    },
    {
     "cn": "遍历",
     "en": "for ch in text",
     "what": "逐字符处理。",
     "use": "统计"
    }
   ],
   "topic": "列表与字典",
   "topicKey": "py05"
  },
  {
   "id": "py05-04",
   "group": "py05",
   "lv": 4,
   "type": "py",
   "title": "学生按分数排序",
   "task": "students 是字典列表，按 score 从高到低输出「姓名 分数」。",
   "starter": "students = [\n    {'name': '小明', 'score': 78},\n    {'name': '小红', 'score': 92},\n    {'name': '小刚', 'score': 65},\n]\n\n# 按分数排序输出\n",
   "reference": "students.sort(key=lambda s: s['score'], reverse=True)\nfor s in students:\n    print(s['name'], s['score'])",
   "hints": [
    {
     "t": "排序的关键字",
     "where": "sort(key=...)",
     "why": "按什么排，由 key 决定"
    },
    {
     "t": "lambda 是什么",
     "where": "lambda s: s['score']",
     "why": "临时的小函数，取分数"
    },
    {
     "t": "从高到低",
     "where": "reverse=True",
     "why": "不加就是从低到高"
    },
    {
     "t": "怎么自查",
     "where": "顺序应是小红 92、小明 78、小刚 65",
     "why": "三行都对"
    },
    {
     "t": "常见坑",
     "where": "sort 没有返回值",
     "why": "别写 students = students.sort(...)"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "sort()",
     "what": "原地排序列表。",
     "use": "按分数"
    },
    {
     "cn": "排序关键字",
     "en": "key=",
     "what": "按哪个字段排。",
     "use": "s['score']"
    },
    {
     "cn": "匿名函数",
     "en": "lambda",
     "what": "一次性的小函数。",
     "use": "取字典字段"
    }
   ],
   "topic": "列表与字典",
   "topicKey": "py05"
  },
  {
   "id": "py05-05",
   "group": "py05",
   "lv": 3,
   "type": "py",
   "title": "找两个列表的共同元素",
   "task": "a = [1, 2, 3, 4]、b = [3, 4, 5]，找出共同元素（不重复）。",
   "starter": "a = [1, 2, 3, 4]\nb = [3, 4, 5]\n\n# 找共同元素\n",
   "reference": "common = list(set(a) & set(b))\nprint(common)",
   "hints": [
    {
     "t": "集合交集",
     "where": "set(a) & set(b)",
     "why": "& 就是交集"
    },
    {
     "t": "转回列表",
     "where": "list(...)",
     "why": "结果方便打印"
    },
    {
     "t": "不用集合的写法",
     "where": "[x for x in a if x in b]",
     "why": "保持 a 的顺序"
    },
    {
     "t": "怎么自查",
     "where": "结果应是 [3, 4]",
     "why": "顺序可能不同"
    },
    {
     "t": "常见坑",
     "where": "用 and",
     "why": "and 是逻辑运算，不是交集"
    }
   ],
   "terms": [
    {
     "cn": "集合",
     "en": "set()",
     "what": "去重集合。",
     "use": "求交集"
    },
    {
     "cn": "交集",
     "en": "&",
     "what": "两个集合共同的元素。",
     "use": "共同元素"
    },
    {
     "cn": "列表推导",
     "en": "[x for x in a if x in b]",
     "what": "另一种写法。",
     "use": "保持顺序"
    }
   ],
   "topic": "列表与字典",
   "topicKey": "py05"
  },
  {
   "id": "py06-01",
   "group": "py06",
   "lv": 3,
   "type": "py",
   "title": "把三行文字写进文件",
   "task": "把列表 <code>['第一行','第二行','第三行']</code> 写进 note.txt（每行一条）。<br>（网页版没有真实磁盘，用 join 模拟写入内容）",
   "starter": "lines = ['第一行', '第二行', '第三行']\n\n# 拼成带换行的文本\n",
   "reference": "content = '\\n'.join(lines)\nprint(content)\n# 真实文件写法：\n# with open('note.txt', 'w', encoding='utf-8') as f:\n#     f.write(content)",
   "hints": [
    {
     "t": "核心是 join",
     "where": "'\\n'.join(lines)",
     "why": "把列表拼成多行文本"
    },
    {
     "t": "真实写法",
     "where": "open(..., 'w', encoding='utf-8')",
     "why": "w 表示写入"
    },
    {
     "t": "为什么带 encoding",
     "where": "中文必须指定 utf-8",
     "why": "否则 Windows 下可能乱码"
    },
    {
     "t": "怎么自查",
     "where": "打印出来应是三行",
     "why": "每行一个元素"
    },
    {
     "t": "常见坑",
     "where": "忘了 \\n",
     "why": "三行会挤成一行"
    }
   ],
   "terms": [
    {
     "cn": "连接",
     "en": "join",
     "what": "用分隔符把列表拼成字符串。",
     "use": "拼多行"
    },
    {
     "cn": "换行符",
     "en": "\\n",
     "what": "表示换行。",
     "use": "每行一条"
    },
    {
     "cn": "写文件",
     "en": "open(..., 'w')",
     "what": "打开文件准备写入。",
     "use": "真实场景"
    }
   ],
   "topic": "文件与异常",
   "topicKey": "py06"
  },
  {
   "id": "py06-02",
   "group": "py06",
   "lv": 3,
   "type": "py",
   "title": "统计行数和字数",
   "task": "text 里有三行文字，统计一共几行、多少个字（不含换行）。",
   "starter": "text = '第一行\\n第二行\\n第三行'\n\n# 统计行数和字数\n",
   "reference": "lines = text.split('\\n')\nprint('行数：', len(lines))\nprint('字数：', len(text.replace('\\n', '')))",
   "hints": [
    {
     "t": "分行",
     "where": "text.split('\\n')",
     "why": "按换行切成列表"
    },
    {
     "t": "行数",
     "where": "len(lines)",
     "why": "列表长度就是行数"
    },
    {
     "t": "字数",
     "where": "去掉换行再 len",
     "why": "换行符不算字"
    },
    {
     "t": "怎么自查",
     "where": "3 行，9 个字",
     "why": "每行三个字"
    },
    {
     "t": "常见坑",
     "where": "直接 len(text)",
     "why": "会把换行符也数进去"
    }
   ],
   "terms": [
    {
     "cn": "分割",
     "en": "split('\\n')",
     "what": "按换行切分。",
     "use": "分行"
    },
    {
     "cn": "长度",
     "en": "len()",
     "what": "元素或字符个数。",
     "use": "行数/字数"
    },
    {
     "cn": "替换",
     "en": "replace",
     "what": "替换字符。",
     "use": "去掉换行"
    }
   ],
   "topic": "文件与异常",
   "topicKey": "py06"
  },
  {
   "id": "py06-03",
   "group": "py06",
   "lv": 3,
   "type": "py",
   "title": "除以零不崩",
   "task": "算 <code>10 / n</code>，n = 0 时不能崩，要打印「除数不能为 0」。用 try/except。",
   "starter": "n = 0\n\n# try / except 保护\n",
   "reference": "try:\n    print(10 / n)\nexcept ZeroDivisionError:\n    print('除数不能为 0')",
   "hints": [
    {
     "t": "捕获哪种异常",
     "where": "ZeroDivisionError",
     "why": "除以零专用的异常"
    },
    {
     "t": "结构",
     "where": "try 里放可能出错的代码",
     "why": "except 里放补救"
    },
    {
     "t": "宽泛写法",
     "where": "except Exception as e",
     "why": "能抓更多，但不利于定位"
    },
    {
     "t": "怎么自查",
     "where": "n=0 打印提示，n=2 打印 5.0",
     "why": "两种情况都测"
    },
    {
     "t": "常见坑",
     "where": "把 print 也放进 try",
     "why": "出错时就看不到提示了"
    }
   ],
   "terms": [
    {
     "cn": "异常处理",
     "en": "try/except",
     "what": "出错也不崩。",
     "use": "除以零"
    },
    {
     "cn": "异常类型",
     "en": "ZeroDivisionError",
     "what": "除以零时抛出。",
     "use": "精确捕获"
    },
    {
     "cn": "异常对象",
     "en": "as e",
     "what": "拿到错误详情。",
     "use": "打印原因"
    }
   ],
   "topic": "文件与异常",
   "topicKey": "py06"
  },
  {
   "id": "py06-04",
   "group": "py06",
   "lv": 4,
   "type": "py",
   "title": "成绩文件 → 统计报告",
   "task": "scores 列表代表读到的成绩，输出一份报告：人数、平均分、最高、最低、及格人数。",
   "starter": "scores = [78, 92, 65, 88, 45, 95, 72]\n\n# 输出统计报告\n",
   "reference": "pass_n = len([s for s in scores if s >= 60])\nprint('人数：', len(scores))\nprint('平均分：', round(sum(scores) / len(scores), 1))\nprint('最高分：', max(scores))\nprint('最低分：', min(scores))\nprint('及格人数：', pass_n)",
   "hints": [
    {
     "t": "四个指标",
     "where": "len / sum / max / min",
     "why": "各算一个"
    },
    {
     "t": "及格人数",
     "where": "列表推导 + len",
     "why": "筛出 ≥60 再数"
    },
    {
     "t": "报告格式",
     "where": "每行一个指标",
     "why": "带标签更清楚"
    },
    {
     "t": "怎么自查",
     "where": "平均分 (78+92+65+88+45+95+72)/7 ≈ 76.4",
     "why": "及格 5 人"
    },
    {
     "t": "常见坑",
     "where": "round 忘了",
     "why": "平均分会带一长串小数"
    }
   ],
   "terms": [
    {
     "cn": "统计",
     "en": "len/sum/max/min",
     "what": "常用四个聚合。",
     "use": "报告"
    },
    {
     "cn": "筛选计数",
     "en": "len([x for x …])",
     "what": "先筛再数。",
     "use": "及格人数"
    },
    {
     "cn": "格式化",
     "en": "round()",
     "what": "保留小数。",
     "use": "平均分"
    }
   ],
   "topic": "文件与异常",
   "topicKey": "py06"
  },
  {
   "id": "py07-01",
   "group": "py07",
   "lv": 4,
   "type": "py",
   "title": "Rectangle 类",
   "task": "写 <code>Rectangle</code> 类，有宽高，方法 <code>area()</code> 和 <code>perimeter()</code>，创建 3×4 的矩形并打印。",
   "starter": "# 定义 Rectangle\n",
   "reference": "class Rectangle:\n    def __init__(self, w, h):\n        self.w = w\n        self.h = h\n\n    def area(self):\n        return self.w * self.h\n\n    def perimeter(self):\n        return 2 * (self.w + self.h)\n\nr = Rectangle(3, 4)\nprint(r.area(), r.perimeter())",
   "hints": [
    {
     "t": "类骨架",
     "where": "class Rectangle: 加 __init__",
     "why": "构造方法存宽高"
    },
    {
     "t": "self 是什么",
     "where": "self.w = w",
     "why": "把参数存到对象身上"
    },
    {
     "t": "方法",
     "where": "def area(self): return self.w * self.h",
     "why": "第一个参数必须是 self"
    },
    {
     "t": "怎么自查",
     "where": "面积 12，周长 14",
     "why": "两个数都对"
    },
    {
     "t": "常见坑",
     "where": "忘了写 self",
     "why": "调用时会报缺少参数"
    }
   ],
   "terms": [
    {
     "cn": "类",
     "en": "class",
     "what": "对象的模板。",
     "use": "Rectangle"
    },
    {
     "cn": "构造方法",
     "en": "__init__",
     "what": "创建对象时执行。",
     "use": "存宽高"
    },
    {
     "cn": "实例方法",
     "en": "def area(self)",
     "what": "对象能调用的函数。",
     "use": "算面积"
    }
   ],
   "topic": "类与对象",
   "topicKey": "py07"
  },
  {
   "id": "py07-02",
   "group": "py07",
   "lv": 4,
   "type": "py",
   "title": "Student 类",
   "task": "写 <code>Student</code> 类：姓名 + 成绩列表，方法 <code>average()</code> 和 <code>is_pass()</code>（平均 ≥60）。",
   "starter": "# 定义 Student\n",
   "reference": "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n\n    def average(self):\n        return sum(self.scores) / len(self.scores)\n\n    def is_pass(self):\n        return self.average() >= 60\n\ns = Student('小明', [78, 92, 65])\nprint(s.name, round(s.average(), 1), s.is_pass())",
   "hints": [
    {
     "t": "属性",
     "where": "self.scores = scores",
     "why": "成绩列表存起来"
    },
    {
     "t": "平均分方法",
     "where": "sum/len",
     "why": "和之前学的一样"
    },
    {
     "t": "方法调用方法",
     "where": "self.average()",
     "why": "类内部调用要加 self"
    },
    {
     "t": "怎么自查",
     "where": "小明平均 78.3，及格 True",
     "why": "两个值都对"
    },
    {
     "t": "常见坑",
     "where": "空成绩列表",
     "why": "len 为 0 会除零"
    }
   ],
   "terms": [
    {
     "cn": "属性",
     "en": "self.x",
     "what": "存在对象上的数据。",
     "use": "姓名/成绩"
    },
    {
     "cn": "方法",
     "en": "def average(self)",
     "what": "对象的行为。",
     "use": "算平均"
    },
    {
     "cn": "内部调用",
     "en": "self.average()",
     "what": "方法里调用别的方法。",
     "use": "复用逻辑"
    }
   ],
   "topic": "类与对象",
   "topicKey": "py07"
  },
  {
   "id": "py07-03",
   "group": "py07",
   "lv": 5,
   "type": "py",
   "title": "Book 与 Library",
   "task": "写 <code>Book</code>（书名、作者）和 <code>Library</code>（add_book / list_books / borrow），模拟加书、列书、借书。",
   "starter": "# 定义 Book 和 Library\n",
   "reference": "class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n        self.borrowed = False\n\nclass Library:\n    def __init__(self):\n        self.books = []\n\n    def add_book(self, book):\n        self.books.append(book)\n\n    def list_books(self):\n        for b in self.books:\n            state = '已借出' if b.borrowed else '在馆'\n            print(b.title, b.author, state)\n\n    def borrow(self, title):\n        for b in self.books:\n            if b.title == title and not b.borrowed:\n                b.borrowed = True\n                return True\n        return False\n\nlib = Library()\nlib.add_book(Book('Python 入门', '昔涟'))\nlib.add_book(Book('算法图解', '某作者'))\nlib.list_books()\nlib.borrow('Python 入门')\nlib.list_books()",
   "hints": [
    {
     "t": "两个类的关系",
     "where": "Library 里存 Book 对象",
     "why": "组合：一个装另一个"
    },
    {
     "t": "借书状态",
     "where": "Book 里加 borrowed 标记",
     "why": "借出后不能重复借"
    },
    {
     "t": "查找",
     "where": "遍历 books 比对 title",
     "why": "找到且未被借才能借"
    },
    {
     "t": "怎么自查",
     "where": "借书前后 list_books 的状态不同",
     "why": "第一次在馆，第二次已借出"
    },
    {
     "t": "常见坑",
     "where": "列表存书名而不是对象",
     "why": "那样就没法记状态了"
    }
   ],
   "terms": [
    {
     "cn": "组合",
     "en": "self.books = []",
     "what": "一个类里存另一类对象。",
     "use": "Library 存 Book"
    },
    {
     "cn": "遍历查找",
     "en": "for b in self.books",
     "what": "按条件找对象。",
     "use": "按书名借"
    },
    {
     "cn": "状态标记",
     "en": "borrowed",
     "what": "记录对象当前状态。",
     "use": "是否借出"
    }
   ],
   "topic": "类与对象",
   "topicKey": "py07"
  },
  {
   "id": "py07-04",
   "group": "py07",
   "lv": 4,
   "type": "py",
   "title": "加 __str__",
   "task": "给 Student 加 <code>__str__</code>，让 print(student) 显示「张三：平均 88.5」。",
   "starter": "# 在 Student 里加 __str__\n",
   "reference": "class Student:\n    def __init__(self, name, scores):\n        self.name = name\n        self.scores = scores\n\n    def average(self):\n        return sum(self.scores) / len(self.scores)\n\n    def __str__(self):\n        return f'{self.name}：平均 {round(self.average(), 1)}'\n\ns = Student('张三', [88, 89, 88.5])\nprint(s)",
   "hints": [
    {
     "t": "__str__ 什么时候用",
     "where": "print(对象) 时自动调用",
     "why": "决定对象的文字样子"
    },
    {
     "t": "必须返回字符串",
     "where": "return f'...'",
     "why": "返回非字符串会报错"
    },
    {
     "t": "调用方法",
     "where": "round(self.average(), 1)",
     "why": "方法里再用自己的方法"
    },
    {
     "t": "怎么自查",
     "where": "打印应是「张三：平均 88.5」",
     "why": "冒号和空格都要对"
    },
    {
     "t": "常见坑",
     "where": "写成 __repr__",
     "why": "那是给调试用的，print 优先 __str__"
    }
   ],
   "terms": [
    {
     "cn": "字符串表示",
     "en": "__str__",
     "what": "对象的可读描述。",
     "use": "print 时显示"
    },
    {
     "cn": "返回字符串",
     "en": "return f'…'",
     "what": "必须返回 str。",
     "use": "否则报错"
    },
    {
     "cn": "格式化",
     "en": "round()",
     "what": "保留一位小数。",
     "use": "平均分"
    }
   ],
   "topic": "类与对象",
   "topicKey": "py07"
  },
  {
   "id": "py08-01",
   "group": "py08",
   "lv": 4,
   "type": "py",
   "title": "拆成两个文件",
   "task": "把成绩统计拆成 tools.py（函数）和 main.py（调用）。<br>网页里没法建两个文件，请把两部分都写在注释里分清。",
   "starter": "# ===== tools.py 的内容 =====\n# 写 average(scores) 和 pass_count(scores)\n\n# ===== main.py 的内容 =====\n# 调用上面的函数\n",
   "reference": "# tools.py\ndef average(scores):\n    return sum(scores) / len(scores)\n\ndef pass_count(scores):\n    return len([s for s in scores if s >= 60])\n\n# main.py\nscores = [78, 92, 65]\nprint(average(scores))\nprint(pass_count(scores))",
   "hints": [
    {
     "t": "为什么拆",
     "where": "函数放一个文件，调用放另一个",
     "why": "职责分开，好维护"
    },
    {
     "t": "真实写法",
     "where": "from tools import average",
     "why": "导入另一个文件的函数"
    },
    {
     "t": "这里怎么办",
     "where": "两个部分都写，用注释分区块",
     "why": "网页只有一个编辑框"
    },
    {
     "t": "怎么自查",
     "where": "平均 78.33，及格 2 人",
     "why": "两个输出都对"
    },
    {
     "t": "常见坑",
     "where": "文件名 tools.py 不要和标准库重名",
     "why": "比如别叫 random.py"
    }
   ],
   "terms": [
    {
     "cn": "模块",
     "en": "module",
     "what": "一个 .py 文件就是一个模块。",
     "use": "tools.py"
    },
    {
     "cn": "导入",
     "en": "from … import …",
     "what": "用别的文件的函数。",
     "use": "main 调用 tools"
    },
    {
     "cn": "职责分离",
     "en": "拆文件",
     "what": "各管一件事。",
     "use": "好维护"
    }
   ],
   "topic": "模块与依赖",
   "topicKey": "py08"
  },
  {
   "id": "py08-02",
   "group": "py08",
   "lv": 4,
   "type": "py",
   "title": "if __name__ == '__main__'",
   "task": "给 tools.py 加测试代码，要求直接运行时执行、被 import 时不执行。写出来并说明原理。",
   "starter": "# 演示这个结构\n",
   "reference": "def add(a, b):\n    return a + b\n\nif __name__ == '__main__':\n    print('测试：', add(1, 2))",
   "hints": [
    {
     "t": "这个判断是什么",
     "where": "__name__ 是当前模块名",
     "why": "直接运行是 '__main__'，被导入是文件名"
    },
    {
     "t": "放什么进去",
     "where": "测试代码、演示代码",
     "why": "不想被别人 import 时执行的东西"
    },
    {
     "t": "原理",
     "where": "import 时 __name__ 不等于 '__main__'",
     "why": "所以那段代码被跳过"
    },
    {
     "t": "怎么自查",
     "where": "直接运行输出「测试：3」",
     "why": "被别人导入时无输出"
    },
    {
     "t": "常见坑",
     "where": "把测试代码写在顶层",
     "why": "一 import 就执行，污染对方程序"
    }
   ],
   "terms": [
    {
     "cn": "模块名",
     "en": "__name__",
     "what": "当前模块的名字。",
     "use": "判断是否直接运行"
    },
    {
     "cn": "入口判断",
     "en": "if __name__ == '__main__'",
     "what": "只在直接运行时执行。",
     "use": "放测试代码"
    },
    {
     "cn": "导入",
     "en": "import",
     "what": "执行对方模块的顶层代码。",
     "use": "所以要用入口判断"
    }
   ],
   "topic": "模块与依赖",
   "topicKey": "py08"
  },
  {
   "id": "py08-03",
   "group": "py08",
   "lv": 4,
   "type": "py",
   "title": "虚拟环境与 requirements",
   "task": "说明：如何建虚拟环境、装 requests、生成 requirements.txt。写出三条命令。",
   "starter": "# 写出三条命令：\n# 1) 建虚拟环境\n# 2) 装 requests\n# 3) 生成 requirements.txt\n",
   "reference": "# python -m venv venv\n# venv\\Scripts\\activate   (Windows)\n# pip install requests\n# pip freeze > requirements.txt",
   "hints": [
    {
     "t": "虚拟环境是什么",
     "where": "给项目单独一套依赖",
     "why": "互不污染"
    },
    {
     "t": "三条命令",
     "where": "venv / pip install / pip freeze",
     "why": "建、装、导出"
    },
    {
     "t": "为什么冻结",
     "where": "把版本写进 requirements.txt",
     "why": "别人能装一样的环境"
    },
    {
     "t": "怎么自查",
     "where": "requirements.txt 里有 requests 及版本号",
     "why": "cat 一下看"
    },
    {
     "t": "常见坑",
     "where": "忘了激活",
     "why": "装了却 import 不到"
    }
   ],
   "terms": [
    {
     "cn": "虚拟环境",
     "en": "venv",
     "what": "独立的依赖目录。",
     "use": "每个项目一个"
    },
    {
     "cn": "依赖清单",
     "en": "requirements.txt",
     "what": "项目依赖及版本。",
     "use": "复现环境"
    },
    {
     "cn": "冻结",
     "en": "pip freeze",
     "what": "导出当前已装包。",
     "use": "生成清单"
    }
   ],
   "topic": "模块与依赖",
   "topicKey": "py08"
  },
  {
   "id": "py08-04",
   "group": "py08",
   "lv": 4,
   "type": "py",
   "title": "今天吃什么",
   "task": "用 random 从 <code>['面条','盖饭','沙拉','火锅']</code> 里随机选一个，并打印今天的日期（用 datetime）。",
   "starter": "# 需要 import random 和 datetime（网页环境可能没有 datetime，用注释写出真实写法）\n",
   "reference": "import random\nfoods = ['面条', '盖饭', '沙拉', '火锅']\nprint('今天吃：', random.choice(foods))\n# 真实写法：\n# from datetime import date\n# print(date.today())",
   "hints": [
    {
     "t": "随机选择",
     "where": "random.choice(列表)",
     "why": "每次运行结果可能不同"
    },
    {
     "t": "导入方式",
     "where": "import random",
     "why": "标准库，不用装"
    },
    {
     "t": "日期",
     "where": "date.today()",
     "why": "网页环境可能不支持，用注释写"
    },
    {
     "t": "怎么自查",
     "where": "多运行几次结果会变",
     "why": "日期那行注释掉也能跑"
    },
    {
     "t": "常见坑",
     "where": "把文件命名成 random.py",
     "why": "会覆盖标准库，import 出错"
    }
   ],
   "terms": [
    {
     "cn": "随机",
     "en": "random.choice",
     "what": "从列表随机取一个。",
     "use": "今天吃什么"
    },
    {
     "cn": "日期",
     "en": "date.today()",
     "what": "今天的日期。",
     "use": "打印日期"
    },
    {
     "cn": "标准库",
     "en": "import",
     "what": "Python 自带的模块。",
     "use": "不用 pip 装"
    }
   ],
   "topic": "模块与依赖",
   "topicKey": "py08"
  },
  {
   "id": "py09-01",
   "group": "py09",
   "lv": 4,
   "type": "py",
   "title": "给记账程序加排序",
   "task": "records 是收支记录，加一个功能：按金额从大到小输出。",
   "starter": "records = [\n    {'type': 'in', 'amount': 3000},\n    {'type': 'out', 'amount': 1200},\n    {'type': 'out', 'amount': 800},\n]\n\n# 按金额从大到小输出\n",
   "reference": "for r in sorted(records, key=lambda x: x['amount'], reverse=True):\n    print(r['type'], r['amount'])",
   "hints": [
    {
     "t": "排序",
     "where": "sorted(列表, key=...)",
     "why": "返回新列表，不改原数据"
    },
    {
     "t": "按金额",
     "where": "lambda x: x['amount']",
     "why": "取字段"
    },
    {
     "t": "从大到小",
     "where": "reverse=True",
     "why": "不加是升序"
    },
    {
     "t": "怎么自查",
     "where": "顺序应是 3000、1200、800",
     "why": "三行都对"
    },
    {
     "t": "常见坑",
     "where": "sorted 会返回 None？",
     "why": "不会，sort 才原地改、返回 None"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "sorted()",
     "what": "返回排好序的新列表。",
     "use": "按金额"
    },
    {
     "cn": "关键字",
     "en": "key=",
     "what": "按哪个字段排。",
     "use": "amount"
    },
    {
     "cn": "降序",
     "en": "reverse=True",
     "what": "从大到小。",
     "use": "金额排序"
    }
   ],
   "topic": "项目实战",
   "topicKey": "py09"
  },
  {
   "id": "py09-02",
   "group": "py09",
   "lv": 5,
   "type": "py",
   "title": "加一个本月统计",
   "task": "给定带日期的记录，统计本月（2026-12）的收入、支出和余额。",
   "starter": "records = [\n    {'date': '2026-12-01', 'type': 'in', 'amount': 3000},\n    {'date': '2026-12-05', 'type': 'out', 'amount': 1200},\n    {'date': '2026-11-20', 'type': 'in', 'amount': 500},\n]\n\n# 只统计 2026-12 的\n",
   "reference": "income = expense = 0\nfor r in records:\n    if r['date'].startswith('2026-12'):\n        if r['type'] == 'in':\n            income += r['amount']\n        else:\n            expense += r['amount']\nprint('收入', income, '支出', expense, '余额', income - expense)",
   "hints": [
    {
     "t": "筛选月份",
     "where": "startswith('2026-12')",
     "why": "日期字符串以它开头的就是本月"
    },
    {
     "t": "分层判断",
     "where": "先筛月份，再分收支",
     "why": "两个条件嵌套"
    },
    {
     "t": "余额",
     "where": "income - expense",
     "why": "收入减支出"
    },
    {
     "t": "怎么自查",
     "where": "收入 3000、支出 1200、余额 1800",
     "why": "11 月那条不算"
    },
    {
     "t": "常见坑",
     "where": "忘了过滤月份",
     "why": "会把 500 也算进来"
    }
   ],
   "terms": [
    {
     "cn": "日期筛选",
     "en": "startswith",
     "what": "字符串是否以某段开头。",
     "use": "筛月份"
    },
    {
     "cn": "嵌套判断",
     "en": "if 里再 if",
     "what": "多条件过滤。",
     "use": "月份 + 收支"
    },
    {
     "cn": "累计",
     "en": "income +=",
     "what": "分类累加。",
     "use": "统计"
    }
   ],
   "topic": "项目实战",
   "topicKey": "py09"
  },
  {
   "id": "py09-03",
   "group": "py09",
   "lv": 5,
   "type": "py",
   "title": "按类别存到不同文件",
   "task": "把记录按类别分组，输出「每个类别一个列表」的结构。<br>（真实场景是每类写一个文件，这里先做分组）",
   "starter": "records = [\n    {'kind': '餐饮', 'amount': 30},\n    {'kind': '交通', 'amount': 12},\n    {'kind': '餐饮', 'amount': 45},\n]\n\n# 按 kind 分组\n",
   "reference": "groups = {}\nfor r in records:\n    groups.setdefault(r['kind'], []).append(r['amount'])\nprint(groups)\n# 真实写法：每个 groups[k] 写成 k.txt",
   "hints": [
    {
     "t": "分组思路",
     "where": "用字典：键是类别，值是列表",
     "why": "一类一个列表"
    },
    {
     "t": "setdefault 技巧",
     "where": "groups.setdefault(k, []).append(...)",
     "why": "键不存在就先建空列表"
    },
    {
     "t": "普通写法",
     "where": "if k not in groups: groups[k] = []",
     "why": "一样的效果"
    },
    {
     "t": "怎么自查",
     "where": "应是 {'餐饮':[30,45], '交通':[12]}",
     "why": "两个键都对"
    },
    {
     "t": "常见坑",
     "where": "直接 groups[k].append",
     "why": "首次会 KeyError"
    }
   ],
   "terms": [
    {
     "cn": "分组",
     "en": "dict + list",
     "what": "按类归集。",
     "use": "餐饮/交通"
    },
    {
     "cn": "默认值",
     "en": "setdefault",
     "what": "没键就创建。",
     "use": "省一次判断"
    },
    {
     "cn": "写文件",
     "en": "open(w)",
     "what": "把每组写到文件。",
     "use": "真实场景"
    }
   ],
   "topic": "项目实战",
   "topicKey": "py09"
  },
  {
   "id": "py09-04",
   "group": "py09",
   "lv": 5,
   "type": "py",
   "title": "拆成三个模块",
   "task": "把记账程序拆成 storage.py（读写）、logic.py（统计）、main.py（入口），写出三分区的代码。",
   "starter": "# ===== storage.py =====\n\n# ===== logic.py =====\n\n# ===== main.py =====\n",
   "reference": "# storage.py\ndef load():\n    return [\n        {'type': 'in', 'amount': 3000},\n        {'type': 'out', 'amount': 1200},\n    ]\n\n# logic.py\ndef summary(records):\n    income = sum(r['amount'] for r in records if r['type'] == 'in')\n    expense = sum(r['amount'] for r in records if r['type'] == 'out')\n    return income, expense, income - expense\n\n# main.py\nrecords = load()\nprint(summary(records))",
   "hints": [
    {
     "t": "三层的职责",
     "where": "storage 管数据、logic 管计算、main 管流程",
     "why": "一层一件事"
    },
    {
     "t": "模块之间",
     "where": "main 导入前两个",
     "why": "from storage import load"
    },
    {
     "t": "logic 只做计算",
     "where": "不打印、不读文件",
     "why": "方便测试"
    },
    {
     "t": "怎么自查",
     "where": "(3000, 1200, 1800)",
     "why": "三个数都对"
    },
    {
     "t": "常见坑",
     "where": "逻辑写进 main",
     "why": "以后复用不了"
    }
   ],
   "terms": [
    {
     "cn": "模块化",
     "en": "storage/logic/main",
     "what": "按职责拆文件。",
     "use": "好维护"
    },
    {
     "cn": "纯函数",
     "en": "summary()",
     "what": "只算不打印。",
     "use": "易测试"
    },
    {
     "cn": "生成器表达式",
     "en": "sum(… for …)",
     "what": "边遍历边求和。",
     "use": "统计收支"
    }
   ],
   "topic": "项目实战",
   "topicKey": "py09"
  },
  {
   "id": "py-proj",
   "group": "py09",
   "lv": 5,
   "type": "py",
   "title": "项目题：个人记账小工具",
   "task": "用 Python 做一个能在命令行运行的记账小工具。<br>数据先用列表模拟，功能要齐：加记录、看统计、按类别查、按金额排序。",
   "starter": "records = [\n    {'date': '2026-12-01', 'kind': '餐饮', 'amount': 30},\n    {'date': '2026-12-02', 'kind': '交通', 'amount': 12},\n    {'date': '2026-12-03', 'kind': '餐饮', 'amount': 45},\n]\n\n# 1) 打印所有记录\n# 2) 统计收入/支出/余额（这里都算支出）\n# 3) 按类别汇总\n# 4) 按金额从大到小排序输出\n",
   "reference": "# 1) 全部记录\nfor r in records:\n    print(r['date'], r['kind'], r['amount'])\n\n# 2) 统计\ntotal = sum(r['amount'] for r in records)\nprint('总支出：', total)\nprint('笔数：', len(records))\nprint('平均单笔：', round(total / len(records), 1))\n\n# 3) 按类别汇总\nby_kind = {}\nfor r in records:\n    by_kind[r['kind']] = by_kind.get(r['kind'], 0) + r['amount']\nprint('分类：', by_kind)\n\n# 4) 按金额排序\nfor r in sorted(records, key=lambda x: x['amount'], reverse=True):\n    print(r['kind'], r['amount'])",
   "hints": [
    {
     "t": "先分块写",
     "where": "四块功能分别写，别一次写到底",
     "why": "每块跑通了再写下一块"
    },
    {
     "t": "用到的知识",
     "where": "循环、字典、sum、sorted、lambda",
     "why": "都是前面课学过的"
    },
    {
     "t": "数据先写死",
     "where": "records 用列表模拟",
     "why": "以后换成读文件只改一处"
    },
    {
     "t": "怎么自查",
     "where": "总额 87、3 笔、平均 29.0",
     "why": "分类应是 餐饮 75、交通 12"
    },
    {
     "t": "常见坑",
     "where": "所有功能挤在一个循环里",
     "why": "分块写、分开调试"
    }
   ],
   "terms": [
    {
     "cn": "求和",
     "en": "sum(… for …)",
     "what": "生成器求和。",
     "use": "总支出"
    },
    {
     "cn": "字典计数",
     "en": "get(k, 0) + v",
     "what": "按类累加。",
     "use": "分类汇总"
    },
    {
     "cn": "排序",
     "en": "sorted(key=…)",
     "what": "按字段排。",
     "use": "金额排序"
    },
    {
     "cn": "项目结构",
     "en": "分块",
     "what": "一块一个功能。",
     "use": "好调试"
    }
   ],
   "steps": [
    "打印出全部记录（日期、类别、金额）",
    "算出总支出和笔数",
    "算出平均单笔金额",
    "按类别汇总（字典）",
    "按金额从大到小输出",
    "代码里至少有 2 处注释说明思路"
   ],
   "topic": "项目实战",
   "topicKey": "py09"
  }
 ]
};
