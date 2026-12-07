window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['vue'] = {
 "title": "Vue 3",
 "sub": "20 题 · 从零开始，由易到难",
 "items": [
  {
   "id": "vue-01",
   "lv": 1,
   "type": "code",
   "title": "第一个插值",
   "task": "把页面上写死的「你好」改成用变量 <code>message</code> 显示（插值）。<br>改完运行，应显示「你好，Vue」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>你好</p>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { message: '你好，Vue' };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · Vue 的模板语法",
     "where": "把「你好」换成 <code>{{ message }}</code>",
     "why": "双大括号是「插值」：把变量的值显示在这里。"
    },
    {
     "t": "第 2 层 · 变量在哪",
     "where": "看 script 里的 data() 返回的 message",
     "why": "data 里返回的对象就是「页面上能直接用的变量」。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "运行后应显示「你好，Vue」",
     "why": "如果显示「{{ message }}」原文，说明没挂载成功（检查 mount('#app')）。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看预览里的文字",
     "why": "应显示「你好，Vue」。如果直接看到 {{ message }} 原文，说明 Vue 没挂载成功（检查 mount('#app')）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "双大括号别写在属性里",
     "why": "<img src=\"{{ url }}\"> 不会生效，属性要用 :src=\"url\"。"
    }
   ],
   "terms": [
    {
     "cn": "插值",
     "en": "{{ }}",
     "what": "把变量的值显示到页面。",
     "use": "显示 message"
    },
    {
     "cn": "响应式数据",
     "en": "data()",
     "what": "Vue 管理的变量，变了页面自动更新。",
     "use": "存 message"
    },
    {
     "cn": "挂载",
     "en": "mount('#app')",
     "what": "把 Vue 应用绑到某个元素上。",
     "use": "绑到 #app"
    }
   ],
   "reference": "<p>{{ message }}</p>  // 插值：把变量显示出来",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 17 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 20 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "模板与插值",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "vue-02",
   "lv": 1,
   "type": "code",
   "title": "用 v-bind 绑定图片地址",
   "task": "图片 src 现在写死了。请改成绑定变量 <code>imgUrl</code>（用 <code>:src</code> 简写）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<img src=\"https://picsum.photos/200/120\" alt=\"图\">\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { imgUrl: 'https://picsum.photos/300/180' };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 属性不能直接插值",
     "where": "不能写 <code>src=\"{{ imgUrl }}\"</code>",
     "why": "HTML 属性里不能放双大括号，要用 v-bind。"
    },
    {
     "t": "第 2 层 · v-bind 的简写",
     "where": "<code>:src=\"imgUrl\"</code>",
     "why": "冒号开头就是 v-bind 的简写。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "运行后图片宽度应变成 300",
     "why": "如果图没变，看看变量名是否一致。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看图片尺寸变没变",
     "why": "图片应从 200×120 变成 300×180；没变说明还在用写死的 src。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "冒号不能丢",
     "why": "src=\"imgUrl\" 会把 imgUrl 当普通字符串；必须是 :src=\"imgUrl\"。"
    }
   ],
   "terms": [
    {
     "cn": "属性绑定",
     "en": "v-bind 或 :",
     "what": "把变量值绑到 HTML 属性上。",
     "use": "绑定 src"
    },
    {
     "cn": "简写",
     "en": ":src",
     "what": "v-bind:src 的缩写。",
     "use": "更常用"
    },
    {
     "cn": "插值 vs 绑定",
     "en": "{{}} vs :",
     "what": "{{}} 用于文字内容，: 用于属性。",
     "use": "别混用"
    }
   ],
   "reference": "<img :src=\"imgUrl\" alt=\"图\">  // 冒号是 v-bind 简写",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 17 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 20 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "模板与插值",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "vue-03",
   "lv": 2,
   "type": "code",
   "title": "v-if：按条件显示",
   "task": "有一个变量 <code>isLogin</code>，为 true 时显示「欢迎回来」，否则显示「请先登录」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>状态在这里</p>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { isLogin: true };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 两个分支",
     "where": "<code>v-if=\"isLogin\"</code> 和 <code>v-else</code>",
     "why": "v-if 为真渲染第一个元素，v-else 渲染另一个。"
    },
    {
     "t": "第 2 层 · 必须挨着写",
     "where": "v-else 的元素要紧跟在 v-if 后面",
     "why": "中间隔了别的元素，v-else 就不认识了。"
    },
    {
     "t": "第 3 层 · 试一下",
     "where": "把 isLogin 改成 false 再运行",
     "why": "v-if 会真的把元素从页面上移除（不是隐藏）。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改 isLogin 跑两次",
     "why": "true 显示「欢迎回来」，false 显示「请先登录」；只测一种看不出分支。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "v-else 要紧挨着",
     "why": "v-if 和 v-else 之间不能插别的元素，否则 v-else 找不到配对、直接不渲染。"
    }
   ],
   "terms": [
    {
     "cn": "条件渲染",
     "en": "v-if",
     "what": "条件为真才渲染这个元素。",
     "use": "登录与否"
    },
    {
     "cn": "否则",
     "en": "v-else",
     "what": "上一个 v-if 不成立时渲染。",
     "use": "请先登录"
    },
    {
     "cn": "真假变量",
     "en": "isLogin",
     "what": "布尔值，控制显示。",
     "use": "切换状态"
    }
   ],
   "reference": "<p v-if=\"isLogin\">欢迎回来</p>  // 条件为真才渲染\n<p v-else>请先登录</p>  // 否则渲染这个",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 17 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 20 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "条件与列表",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "vue-04",
   "lv": 2,
   "type": "choice",
   "title": "v-if 和 v-show 的区别",
   "task": "v-if 和 v-show 都能控制显示，它们的本质区别是？",
   "options": [
    "v-if 是销毁/重建元素，v-show 是切换 display 样式",
    "两者完全一样，只是写法不同",
    "v-show 会销毁元素，v-if 只改样式",
    "v-if 只能在组件上用"
   ],
   "correct": 0,
   "explain": "v-if 会真正把元素加入/移出 DOM；v-show 元素一直在，只是切换 display:none。频繁切换用 v-show 更省，条件很少变用 v-if 更干净。",
   "hints": [
    {
     "t": "第 1 层 · 看 DOM",
     "where": "想想「元素还在不在页面上」",
     "why": "v-if 为假时元素不在 DOM 里；v-show 为假时元素在，只是看不见。"
    },
    {
     "t": "第 2 层 · 性能差别",
     "where": "频繁开关的场景",
     "why": "v-if 每次都要创建/销毁节点，开销大；v-show 只是改一个样式。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "记住一句：**v-if 管存亡，v-show 管显隐**。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想元素在不在 DOM",
     "why": "v-if 为假元素消失；v-show 为假元素还在，只是 display:none。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "选谁都别用 v-if 做高频切换",
     "why": "频繁创建销毁节点很费；频繁开关用 v-show 更省。"
    }
   ],
   "terms": [
    {
     "cn": "条件渲染",
     "en": "v-if",
     "what": "真假决定元素是否存在于 DOM。",
     "use": "偶尔切换"
    },
    {
     "cn": "显示隐藏",
     "en": "v-show",
     "what": "元素始终存在，只切 display。",
     "use": "频繁切换"
    },
    {
     "cn": "DOM",
     "en": "document",
     "what": "页面元素树。",
     "use": "判断元素在不在"
    }
   ],
   "topic": "条件与列表",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "vue-05",
   "lv": 2,
   "type": "code",
   "title": "v-for：把数组渲染成列表",
   "task": "用 <code>v-for</code> 把 <code>fruits</code> 数组渲染成 <code>&lt;li&gt;</code> 列表。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li>写死的第一项</li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { fruits: ['苹果', '香蕉', '橘子'] };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 语法",
     "where": "<code>v-for=\"fruit in fruits\"</code>",
     "why": "in 前面是「每一项的名字」，后面是数组。"
    },
    {
     "t": "第 2 层 · 显示内容",
     "where": "li 里写 <code>{{ fruit }}</code>",
     "why": "v-for 会把 li 复制成 3 份，每份的 fruit 不同。"
    },
    {
     "t": "第 3 层 · 加 key（好习惯）",
     "where": "<code>:key=\"fruit\"</code>",
     "why": "key 帮 Vue 认出每个节点，更新列表时更准更快。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数列表项",
     "why": "应出现 3 个 li；如果出现 4 个，说明你把写死的那一项留着了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别忘了 :key",
     "why": "不是语法强制，但更新列表时容易错位；用唯一值（这里用水果名）最稳。"
    }
   ],
   "terms": [
    {
     "cn": "列表渲染",
     "en": "v-for",
     "what": "按数组长度生成多个元素。",
     "use": "渲染 3 个水果"
    },
    {
     "cn": "循环变量",
     "en": "fruit in fruits",
     "what": "每轮取一个元素。",
     "use": "显示名称"
    },
    {
     "cn": "唯一标识",
     "en": ":key",
     "what": "帮 Vue 区分每个节点。",
     "use": "列表必须加"
    }
   ],
   "reference": "<ul>\n  <li v-for=\"fruit in fruits\" :key=\"fruit\">{{ fruit }}</li>  // 按数组长度生成元素\n</ul>",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 19 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 22 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "条件与列表",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "vue-06",
   "lv": 3,
   "type": "code",
   "title": "列表里带序号",
   "task": "渲染列表时，每项前面加序号：1. 苹果、2. 香蕉…（用 v-for 的第二个参数）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li v-for=\"fruit in fruits\">{{ fruit }}</li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { fruits: ['苹果', '香蕉', '橘子'] };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 第二个参数",
     "where": "<code>v-for=\"(fruit, index) in fruits\"</code>",
     "why": "括号里第二个就是下标，从 0 开始。"
    },
    {
     "t": "第 2 层 · 显示序号",
     "where": "<code>{{ index + 1 }}. {{ fruit }}</code>",
     "why": "下标从 0 开始，显示时要加 1。"
    },
    {
     "t": "第 3 层 · key 用什么",
     "where": "列表没唯一 id 时可以用 index",
     "why": "但如果列表会增删排序，用 index 当 key 可能出错，最好用唯一 id。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看序号",
     "why": "应为 1. 苹果、2. 香蕉、3. 橘子；如果从 0 开始，说明忘了 +1。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "index 当 key 的隐患",
     "why": "列表增删后 index 会变，Vue 可能复用错节点；有唯一 id 就用 id。"
    }
   ],
   "terms": [
    {
     "cn": "带下标的循环",
     "en": "(item, index) in list",
     "what": "v-for 支持第二个参数拿到下标。",
     "use": "显示序号"
    },
    {
     "cn": "下标",
     "en": "index",
     "what": "从 0 开始的位置。",
     "use": "序号要 +1"
    },
    {
     "cn": "key 的选择",
     "en": ":key",
     "what": "优先用唯一 id，不得已才用 index。",
     "use": "本例用 name 更好"
    }
   ],
   "reference": "<ul>\n  <li v-for=\"(fruit, index) in fruits\" :key=\"fruit\">  // 第二个参数是下标\n    {{ index + 1 }}. {{ fruit }}  // 下标从 0 开始，显示要加一\n  </li>\n</ul>",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 19 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 22 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "条件与列表",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "vue-07",
   "lv": 2,
   "type": "code",
   "title": "点击加一",
   "task": "点按钮让数字加 1（用 <code>@click</code>）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>当前：{{ count }}</p>\n<button>点我 +1</button>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { count: 0 };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 绑定事件",
     "where": "<code>@click=\"count++\"</code>",
     "why": "@click 是 v-on:click 的简写，引号里写「点击时做什么」。"
    },
    {
     "t": "第 2 层 · 写在哪",
     "where": "写在 button 标签上",
     "why": "事件要绑在触发它的那个元素上。"
    },
    {
     "t": "第 3 层 · 也可以调方法",
     "where": "<code>@click=\"add\"</code> 配合 methods",
     "why": "逻辑复杂时用方法，简单表达式可以直接写。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "连点三次",
     "why": "数字应依次变 1、2、3；不涨说明 @click 没绑上或写成了 :click。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "表达式 vs 方法",
     "why": "@click=\"count++\" 可以直接写表达式；写方法名时不加括号也能收到事件对象。"
    }
   ],
   "terms": [
    {
     "cn": "事件绑定",
     "en": "@click",
     "what": "点击时执行后面的表达式或方法。",
     "use": "数字加一"
    },
    {
     "cn": "自增",
     "en": "count++",
     "what": "让变量加 1。",
     "use": "计数"
    },
    {
     "cn": "方法",
     "en": "methods",
     "what": "组件的函数集合。",
     "use": "复杂逻辑放这里"
    }
   ],
   "reference": "<button @click=\"count++\">点我 +1</button>  // 点击时执行表达式",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 21 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "事件与表单",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "vue-08",
   "lv": 2,
   "type": "code",
   "title": "v-model：输入框双向绑定",
   "task": "输入框输入什么，下面立刻显示「你好，XXX」。用 <code>v-model</code> 实现。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input placeholder=\"输入名字\">\n<p>你好，</p>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { name: '' };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 双向绑定",
     "where": "<code>&lt;input v-model=\"name\"&gt;</code>",
     "why": "v-model 把输入框的值和变量「绑在一起」：输入变变量变，变量变输入也变。"
    },
    {
     "t": "第 2 层 · 显示",
     "where": "<code>&lt;p&gt;你好，{{ name }}&lt;/p&gt;</code>",
     "why": "变量一变，插值自动更新，不用手写监听。"
    },
    {
     "t": "第 3 层 · 等价写法",
     "where": "其实是 <code>:value</code> + <code>@input</code> 的语法糖",
     "why": "理解这一点，遇到自定义组件双向绑定就不会懵。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "边输入边看下面",
     "why": "每敲一个字，下面「你好，XXX」应立刻变；要按回车才变说明用了 @change 而不是 v-model。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "v-model 别加冒号",
     "why": ":v-model 是错的；v-model 本身就是双向绑定的指令。"
    }
   ],
   "terms": [
    {
     "cn": "双向绑定",
     "en": "v-model",
     "what": "表单值和变量自动同步。",
     "use": "输入名字"
    },
    {
     "cn": "语法糖",
     "en": "syntactic sugar",
     "what": "写起来更简单，底层是别的写法。",
     "use": "v-model 的本质"
    },
    {
     "cn": "自动更新",
     "en": "响应式",
     "what": "数据变，页面自动变。",
     "use": "不用手动改 DOM"
    }
   ],
   "reference": "<input v-model=\"name\" placeholder=\"输入名字\">  // 双向绑定\n<p>你好，{{ name }}</p>  // 变量一变自动更新",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 21 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "事件与表单",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "vue-09",
   "lv": 3,
   "type": "code",
   "title": "computed：算总价",
   "task": "有单价和数量，用 <b>computed</b> 算出总价并显示。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>单价：{{ price }} 元，数量：{{ count }}</p>\n<p>总价：___</p>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { price: 12, count: 3 };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 为什么用 computed",
     "where": "在 app 配置里加 <code>computed: { total() { return this.price * this.count; } }</code>",
     "why": "依赖的变量一变，computed 会自动重算；模板里直接写 {{ total }}。"
    },
    {
     "t": "第 2 层 · 和方法的区别",
     "where": "方法要写 total()，computed 不用括号",
     "why": "computed 是「属性」不是「函数调用」，且会缓存结果。"
    },
    {
     "t": "第 3 层 · 显示",
     "where": "模板里 <code>{{ total }}</code>",
     "why": "注意别写成 {{ total() }}。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改数量看总价",
     "why": "count 从 3 改成 4，总价应从 36 变成 48；不变说明 computed 没被模板使用。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别写成 total()",
     "why": "computed 是属性，模板里用 {{ total }}；加括号会报错或得到函数文本。"
    }
   ],
   "terms": [
    {
     "cn": "计算属性",
     "en": "computed",
     "what": "根据其他数据算出来的值，自动更新且带缓存。",
     "use": "算总价"
    },
    {
     "cn": "依赖",
     "en": "this.price",
     "what": "computed 里用到的数据。",
     "use": "变了就重算"
    },
    {
     "cn": "模板引用",
     "en": "{{ total }}",
     "what": "像普通变量一样用。",
     "use": "显示总价"
    }
   ],
   "reference": "<p>总价：{{ total }} 元</p>\n\ncomputed: {\n  total() {  // computed 是属性，不加括号\n    return this.price * this.count;  // 依赖的数据变了会自动重算\n  }\n}",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 21 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "计算属性",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "vue-10",
   "lv": 3,
   "type": "choice",
   "title": "computed 和 methods 有什么区别？",
   "task": "同样是根据数据算一个值，computed 和 methods 最大区别是？",
   "options": [
    "computed 有缓存（依赖不变就不重算），methods 每次调用都执行",
    "computed 只能返回数字",
    "methods 不能用 this",
    "两者完全等价"
   ],
   "correct": 0,
   "explain": "computed 会缓存：依赖没变时直接返回上次结果；methods 每次调用都重新执行。渲染频繁时 computed 更省。",
   "hints": [
    {
     "t": "第 1 层 · 想想缓存",
     "where": "同一个值在模板里被引用 5 次",
     "why": "computed 只算一次；方法会被调用 5 次。"
    },
    {
     "t": "第 2 层 · 什么时候该用方法",
     "where": "需要参数或副作用时",
     "why": "computed 不该有副作用（不要在里面改数据）。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "一句记法：**computed 是「值得缓存的值」，methods 是「要做的事」**。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想模板里引用 5 次",
     "why": "computed 只算一次并缓存；方法会被调用 5 次。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "computed 里别改数据",
     "why": "computed 应该只读；在里面改别的变量会造成难以追踪的循环更新。"
    }
   ],
   "terms": [
    {
     "cn": "缓存",
     "en": "cache",
     "what": "算过就存着，依赖不变不再算。",
     "use": "computed 的优势"
    },
    {
     "cn": "副作用",
     "en": "side effect",
     "what": "改外部状态，比如改别的数据、发请求。",
     "use": "别写在 computed 里"
    },
    {
     "cn": "方法",
     "en": "methods",
     "what": "每次调用都执行的函数。",
     "use": "需要参数时用"
    }
   ],
   "topic": "计算属性",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "vue-11",
   "lv": 3,
   "type": "code",
   "title": "往数组里加一项",
   "task": "输入框写内容，点「添加」把它 push 到列表里并清空输入框。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input v-model=\"text\" placeholder=\"新事项\">\n<button>添加</button>\n<ul><li v-for=\"t in list\" :key=\"t\">{{ t }}</li></ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { text: '', list: ['读书'] };\n  },\n  methods: {\n    // 在这里写 add\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 方法",
     "where": "methods 里写 <code>add() { … }</code>",
     "why": "方法里用 <code>this.list</code> 访问数据。"
    },
    {
     "t": "第 2 层 · 判断空值",
     "where": "<code>if (!this.text.trim()) return;</code>",
     "why": "避免加进空字符串。"
    },
    {
     "t": "第 3 层 · push + 清空",
     "where": "<code>this.list.push(this.text.trim()); this.text = '';</code>",
     "why": "Vue 3 能监听到 push 这种数组变更方法，页面自动更新。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "添加三项试试",
     "why": "列表应逐条增加、输入框每次清空；空输入时不该多出一条空白项。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "push 后视图没更新",
     "why": "Vue 3 能监听 push；如果你把数组整个替换成新数组再赋值失败，检查是不是写成了 this.list = this.list.push(...)"
    }
   ],
   "terms": [
    {
     "cn": "方法",
     "en": "methods",
     "what": "组件里的函数。",
     "use": "add()"
    },
    {
     "cn": "数组追加",
     "en": "push",
     "what": "在末尾加一个元素。",
     "use": "加入待办"
    },
    {
     "cn": "this",
     "en": "this.list",
     "what": "在方法里访问组件数据。",
     "use": "读写数据"
    }
   ],
   "reference": "<button @click=\"add\">添加</button>\n\nmethods: {\n  add() {\n    var v = this.text.trim();  // 去掉首尾空格\n    if (!v) return;\n    this.list.push(v);  // 加到数组末尾\n    this.text = '';  // 清空输入框\n  }\n}",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 19 行",
     "what": "数据写在这里"
    },
    {
     "where": "methods",
     "line": "第 22 行",
     "what": "方法写在这里"
    },
    {
     "where": "mount",
     "line": "第 25 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "综合",
   "topicKey": "t-7",
   "group": "t-7"
  },
  {
   "id": "vue-12",
   "lv": 3,
   "type": "code",
   "title": "class 绑定（对象语法）",
   "task": "变量 <code>isActive</code> 为 true 时，给盒子加上 <code>active</code> 类（变大变橙）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  .box { padding:20px; background:#eee; border-radius:10px; width:120px; text-align:center; }\n.active { background:#dd7a4e; color:#fff; transform:scale(1.1); }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<div class=\"box\">盒子</div>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { isActive: true };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 对象语法",
     "where": "<code>:class=\"{ active: isActive }\"</code>",
     "why": "键是类名，值是「加不加」的布尔条件。"
    },
    {
     "t": "第 2 层 · 和固定 class 共存",
     "where": "<code>class=\"box\" :class=\"…\"</code>",
     "why": "静态 class 和动态 class 可以同时存在，Vue 会合并。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "把 isActive 改成 false 再运行",
     "why": "类名被移除，盒子恢复原样。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "切 isActive 两次",
     "why": "true 时盒子变大变橙，false 时恢复灰底；没变化说明 :class 写成了 class。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "静态 class 要保留",
     "why": "写 :class 会覆盖 class 吗？不会——两个可以并存，Vue 会合并，所以 box 不会丢。"
    }
   ],
   "terms": [
    {
     "cn": "class 绑定",
     "en": ":class",
     "what": "用变量控制类名。",
     "use": "切换 active"
    },
    {
     "cn": "对象语法",
     "en": "{ active: isActive }",
     "what": "键是类名、值是条件。",
     "use": "条件加类"
    },
    {
     "cn": "合并",
     "en": "class + :class",
     "what": "静态和动态可同时写。",
     "use": "box 一直保留"
    }
   ],
   "reference": "<div class=\"box\" :class=\"{ active: isActive }\">盒子</div>  // 动态类名",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 21 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "样式绑定",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "vue-13",
   "lv": 3,
   "type": "code",
   "title": "style 绑定（对象语法）",
   "task": "用 <code>:style</code> 让文字颜色跟着变量 <code>color</code> 变（默认红色）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>我的颜色是变量控制的</p>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { color: '#dd7a4e' };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 对象写法",
     "where": "<code>:style=\"{ color: color }\"</code>",
     "why": "键是 CSS 属性名（驼峰），值是变量。"
    },
    {
     "t": "第 2 层 · 多个样式",
     "where": "<code>{ color: color, fontSize: '20px' }</code>",
     "why": "一个对象里可以写多条，注意属性名用驼峰写法。"
    },
    {
     "t": "第 3 层 · 检查",
     "where": "改 data 里的 color 再运行",
     "why": "颜色应跟着变，不用改模板。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "改 color 看颜色",
     "why": "文字颜色应跟着 data 里的值变；不变说明样式写死在了 CSS 里。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "属性名用驼峰",
     "why": "CSS 的 font-size 在 :style 对象里必须写 fontSize，写 font-size 不会生效。"
    }
   ],
   "terms": [
    {
     "cn": "style 绑定",
     "en": ":style",
     "what": "用变量控制内联样式。",
     "use": "控制颜色"
    },
    {
     "cn": "驼峰命名",
     "en": "fontSize",
     "what": "CSS 的 font-size 在 JS 对象里写成 fontSize。",
     "use": "多条样式"
    },
    {
     "cn": "内联样式",
     "en": "inline style",
     "what": "直接写在元素上的样式，优先级高。",
     "use": "临时覆盖"
    }
   ],
   "reference": "<p :style=\"{ color: color }\">我的颜色是变量控制的</p>  // 动态样式",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 17 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 20 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "样式绑定",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "vue-14",
   "lv": 4,
   "type": "code",
   "title": "已完成的事项加删除线",
   "task": "列表项点击后切换「完成」状态；完成时加 <code>done</code> 类（灰色 + 删除线）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  ul { list-style:none; padding:0; }\nli { padding:8px 10px; cursor:pointer; border-bottom:1px solid #eee; }\nli.done { color:#999; text-decoration: line-through; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li v-for=\"t in list\" :key=\"t\">{{ t }}</li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { list: [{ text: '读书', done: false }, { text: '跑步', done: false }] };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 数据结构变了",
     "where": "list 里是对象，不是字符串",
     "why": "所以显示文字要用 <code>t.text</code>，不是 t。"
    },
    {
     "t": "第 2 层 · 点击切换",
     "where": "<code>@click=\"t.done = !t.done\"</code>",
     "why": "在模板里直接改对象属性，Vue 也能监听到。"
    },
    {
     "t": "第 3 层 · 条件加类",
     "where": "<code>:class=\"{ done: t.done }\"</code>",
     "why": "两者配合：点击改变数据 → 数据驱动类名 → 样式变化。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点两项试试",
     "why": "点一下出现删除线，再点一下恢复；两项应互不影响（说明状态存在对象里）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "别用数组下标做 key",
     "why": "这里列表不增删还好；一旦会增删，用下标当 key 会导致状态错位。"
    }
   ],
   "terms": [
    {
     "cn": "对象数组",
     "en": "[{text, done}]",
     "what": "列表里每项是个对象。",
     "use": "同时存文字和状态"
    },
    {
     "cn": "取反",
     "en": "!t.done",
     "what": "真假互换。",
     "use": "切换完成状态"
    },
    {
     "cn": "条件类",
     "en": ":class=\"{done:…}\"",
     "what": "按状态加类名。",
     "use": "加删除线"
    }
   ],
   "reference": "<li v-for=\"t in list\" :key=\"t.text\"\n    :class=\"{ done: t.done }\"  // 按状态加类\n    @click=\"t.done = !t.done\">  // 点击切换完成状态\n  {{ t.text }}\n</li>",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 21 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 24 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "样式绑定",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "vue-15",
   "lv": 4,
   "type": "code",
   "title": "搜索过滤列表",
   "task": "输入关键词，列表只显示包含该关键词的项（用 computed 过滤）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input v-model=\"kw\" placeholder=\"搜索\">\n<ul><li v-for=\"t in list\" :key=\"t\">{{ t }}</li></ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { kw: '', list: ['苹果', '香蕉', '橘子', '苹果汁'] };\n  },\n  computed: {\n    // 在这里写 filtered\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · computed 返回新数组",
     "where": "<code>filtered() { return this.list.filter(...) }</code>",
     "why": "computed 里用 filter 不改变原数组，只是「算出一个视图用的列表」。"
    },
    {
     "t": "第 2 层 · 过滤条件",
     "where": "<code>t.includes(this.kw)</code>",
     "why": "includes 判断字符串里有没有这段文字，空字符串时全部匹配。"
    },
    {
     "t": "第 3 层 · 模板换掉",
     "where": "v-for 改成遍历 <code>filtered</code>",
     "why": "数据一变，列表自动重算。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "输入不同关键词",
     "why": "输入「苹」应剩两项（苹果、苹果汁）；清空关键词应恢复全部。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "空关键词的处理",
     "why": "不判断直接 includes('') 其实永远为真，但显式写 if (!k) return this.list 更清晰。"
    }
   ],
   "terms": [
    {
     "cn": "计算属性",
     "en": "computed",
     "what": "依赖变化时自动重算的值。",
     "use": "过滤结果"
    },
    {
     "cn": "包含判断",
     "en": "includes",
     "what": "字符串/数组里是否含有某个值。",
     "use": "匹配关键词"
    },
    {
     "cn": "筛选",
     "en": "filter",
     "what": "返回满足条件的元素组成的新数组。",
     "use": "只留匹配项"
    }
   ],
   "reference": "<li v-for=\"t in filtered\" :key=\"t\">{{ t }}</li>  // 用 computed 过滤\n\ncomputed: {\n  filtered() {  // 用 computed 过滤\n    var k = this.kw.trim();\n    if (!k) return this.list;\n    return this.list.filter(function (t) { return t.includes(k); });  // 只留匹配项\n  }\n}",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "computed",
     "line": "第 21 行",
     "what": "计算属性写在这里"
    },
    {
     "where": "mount",
     "line": "第 24 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "计算属性",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "vue-16",
   "lv": 4,
   "type": "code",
   "title": "第一个组件",
   "task": "定义一个全局组件 <code>user-card</code>，显示「我是组件」，然后在模板里使用它。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<user-card></user-card>\n</div>\n<script>\nvar app = Vue.createApp({});\n\n// 用 app.component('user-card', { template: '…' }) 定义组件\n\napp.mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 先定义再挂载",
     "where": "<code>app.component('user-card', { template: '&lt;div&gt;我是组件&lt;/div&gt;' })</code>",
     "why": "component 要在 mount 之前调用。"
    },
    {
     "t": "第 2 层 · 组件名和标签名",
     "where": "模板里写 <code>&lt;user-card&gt;</code>",
     "why": "HTML 标签不区分大小写，所以组件名用短横线（kebab-case）。"
    },
    {
     "t": "第 3 层 · 为什么要组件",
     "where": "想想复用",
     "why": "把一段 UI 封装起来，多用几次只维护一处。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看组件有没有渲染",
     "why": "页面上应出现「我是组件」；如果标签原地消失，说明组件没注册成功。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "注册顺序",
     "why": "component 要在 mount 之前调用；顺序反了，标签会被当成未知元素忽略。"
    }
   ],
   "terms": [
    {
     "cn": "组件",
     "en": "component",
     "what": "可复用的 UI 单元。",
     "use": "user-card"
    },
    {
     "cn": "注册",
     "en": "app.component",
     "what": "把组件注册到应用上。",
     "use": "挂载前调用"
    },
    {
     "cn": "短横线命名",
     "en": "kebab-case",
     "what": "HTML 里用 user-card 这种写法。",
     "use": "标签名"
    }
   ],
   "reference": "app.component('user-card', {  // 注册组件\n  template: '<div>我是组件</div>'  // 组件长什么样\n});\napp.mount('#app');",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    },
    {
     "where": "mount",
     "line": "第 20 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "组件",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "vue-17",
   "lv": 4,
   "type": "code",
   "title": "props：父传子",
   "task": "给 <code>user-card</code> 组件加一个 <code>name</code> 属性，父组件传「小明」，组件里显示「你好，小明」。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<user-card name=\"小明\"></user-card>\n</div>\n<script>\nvar app = Vue.createApp({});\n\napp.component('user-card', {\n  // 声明 props，并在 template 里用\n  template: '<div>你好，</div>'\n});\n\napp.mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 声明 props",
     "where": "组件选项里加 <code>props: ['name']</code>",
     "why": "不声明的话，父组件传的值会被当成普通属性，拿不到。"
    },
    {
     "t": "第 2 层 · 模板里用",
     "where": "<code>template: '&lt;div&gt;你好，{{ name }}&lt;/div&gt;'</code>",
     "why": "props 在模板里跟 data 一样直接用。"
    },
    {
     "t": "第 3 层 · 单向数据流",
     "where": "子组件不要直接改 props",
     "why": "props 是父给的，改了会警告；需要变就用本地 data 或 emit 通知父。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看是否显示「你好，小明」",
     "why": "如果只显示「你好，」，说明 props 没声明或模板里没写 {{ name }}。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "props 是只读的",
     "why": "子组件里直接改 this.name 会警告；要变就在子组件里用 data 接一份。"
    }
   ],
   "terms": [
    {
     "cn": "属性",
     "en": "props",
     "what": "父组件传给子组件的数据。",
     "use": "传 name"
    },
    {
     "cn": "声明",
     "en": "props: ['name']",
     "what": "告诉组件它接受哪些属性。",
     "use": "必须写"
    },
    {
     "cn": "单向数据流",
     "en": "one-way",
     "what": "数据从父流向子，不反向改。",
     "use": "子组件别改 props"
    }
   ],
   "reference": "app.component('user-card', {\n  props: ['name'],  // 声明接收的属性\n  template: '<div>你好，{{ name }}</div>'  // 模板里直接用\n});",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 16 行",
     "what": "数据定义在这一行"
    },
    {
     "where": "mount",
     "line": "第 23 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "组件",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "vue-18",
   "lv": 5,
   "type": "code",
   "title": "子组件通知父组件（emit）",
   "task": "组件里有个按钮，点击后通知父组件把外部文字改成「子组件被点了」。用 <code>emit</code> 实现。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>{{ msg }}</p>\n<child-btn @ping=\"msg = '子组件被点了'\"></child-btn>\n</div>\n<script>\nvar app = Vue.createApp({\n  data() { return { msg: '还没点' }; }\n});\n\napp.component('child-btn', {\n  // emits + 按钮点击 this.$emit('ping')\n  template: '<button>通知父组件</button>'\n});\n\napp.mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · 声明事件",
     "where": "组件里加 <code>emits: ['ping']</code>",
     "why": "声明后 Vue 才知道这个组件会抛出哪些事件。"
    },
    {
     "t": "第 2 层 · 触发",
     "where": "按钮 <code>@click=\"$emit('ping')\"</code>",
     "why": "$emit 的第一个参数是事件名，后面可以跟参数。"
    },
    {
     "t": "第 3 层 · 父组件接收",
     "where": "<code>@ping=\"msg = '子组件被点了'\"</code>",
     "why": "父组件用 @事件名 监听，和原生事件写法一致。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "点按钮看父组件的字",
     "why": "点一下文字应变成「子组件被点了」；不变说明 emit 的名字和 @ 监听的名字不一致。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "事件名大小写",
     "why": "emit('ping') 要配 @ping；写成 @Ping 或 @onPing 都收不到。"
    }
   ],
   "terms": [
    {
     "cn": "自定义事件",
     "en": "emit",
     "what": "子组件向父组件发信号。",
     "use": "通知点击"
    },
    {
     "cn": "声明事件",
     "en": "emits: ['ping']",
     "what": "列出组件会抛的事件。",
     "use": "避免警告"
    },
    {
     "cn": "监听",
     "en": "@ping",
     "what": "父组件接收子组件事件。",
     "use": "更新文字"
    }
   ],
   "reference": "app.component('child-btn', {\n  emits: ['ping'],  // 声明会抛出的事件\n  template: '<button @click=\"$emit(\\'ping\\')\">通知父组件</button>'  // 通知父组件\n});",
   "lineMap": [
    {
     "where": "var ",
     "line": "第 17 行",
     "what": "数据定义在这一行"
    },
    {
     "where": "data()",
     "line": "第 18 行",
     "what": "数据写在这里"
    },
    {
     "where": "mount",
     "line": "第 26 行",
     "what": "挂载到页面"
    }
   ],
   "topic": "组件",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "vue-19",
   "lv": 3,
   "type": "choice",
   "title": "什么时候该用 v-for 的 key？",
   "task": "关于列表渲染的 :key，下面说法正确的是？",
   "options": [
    "每个列表项都该加 key，用唯一的 id 最稳",
    "key 可有可无，不加也行",
    "key 必须是数字",
    "key 只能用在数组上"
   ],
   "correct": 0,
   "explain": "key 帮 Vue 在更新列表时识别每个节点。用 index 做 key 在列表会增删/排序时容易出错，优先用唯一 id。",
   "hints": [
    {
     "t": "第 1 层 · key 干什么",
     "where": "想想「列表顺序变了」的场景",
     "why": "没有 key 时 Vue 可能复用错节点，导致输入框内容串位等怪现象。"
    },
    {
     "t": "第 2 层 · 用什么是好 key",
     "where": "唯一 id > 内容字符串 > index",
     "why": "index 会随增删变化，起不到「稳定标识」的作用。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "实践里 ESLint 也会提醒你加 key。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想列表增删场景",
     "why": "有 key 时 Vue 能准确复用；用 index 做 key，删中间一项后后面所有项都可能错位。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "key 要唯一且稳定",
     "why": "用随机数当 key 会导致每次渲染都重建，性能反而更差。"
    }
   ],
   "terms": [
    {
     "cn": "唯一标识",
     "en": ":key",
     "what": "帮 Vue 认出每个节点。",
     "use": "列表必加"
    },
    {
     "cn": "复用",
     "en": "reuse",
     "what": "Vue 会尽量复用已有节点。",
     "use": "key 错会复用错"
    },
    {
     "cn": "下标做 key 的坑",
     "en": ":key=\"index\"",
     "what": "增删后下标变化，可能对应错。",
     "use": "尽量避免"
    }
   ],
   "topic": "列表与 key",
   "topicKey": "t-6",
   "group": "t-6"
  },
  {
   "id": "vue-20",
   "lv": 5,
   "type": "code",
   "title": "综合：Vue 版待办清单",
   "task": "用 Vue 实现待办清单：① 输入添加 ② 点击标记完成（删除线）③ 显示剩余数量 ④ 点「清除已完成」删掉完成的。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  ul { list-style:none; padding:0; }\nli { padding:6px 0; }\nspan { cursor:pointer; }\n.done { color:#999; text-decoration: line-through; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input v-model=\"text\" placeholder=\"要做的事\" @keyup.enter=\"add\">\n<button @click=\"add\">添加</button>\n<ul>\n  <li v-for=\"(t, i) in list\" :key=\"i\">\n    <span :class=\"{ done: t.done }\" @click=\"t.done = !t.done\">{{ t.text }}</span>\n  </li>\n</ul>\n<p>剩余：{{ left }} 项</p>\n<button>清除已完成</button>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { text: '', list: [{ text: '读书', done: false }] };\n  },\n  computed: {\n    // left: 未完成的数量\n  },\n  methods: {\n    // add() 和 clearDone()\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "hints": [
    {
     "t": "第 1 层 · add 方法",
     "where": "<code>add() { var v=this.text.trim(); if(!v) return; this.list.push({text:v, done:false}); this.text=''; }</code>",
     "why": "列表项是对象，push 时要把 done 一起给上，否则模板里 t.done 是 undefined。"
    },
    {
     "t": "第 2 层 · 剩余数量用 computed",
     "where": "<code>left() { return this.list.filter(t =&gt; !t.done).length; }</code>",
     "why": "computed 会自动跟着 list 变化重算，不用手动更新。"
    },
    {
     "t": "第 3 层 · 清除已完成",
     "where": "<code>this.list = this.list.filter(t =&gt; !t.done);</code>",
     "why": "要给 list 重新赋值（新数组），Vue 才能确认数据变了。"
    },
    {
     "t": "第 4 层 · 回车也能添加",
     "where": "输入框加 <code>@keyup.enter=\"add\"</code>",
     "why": "这是 Vue 的事件修饰符，比手写 keyCode 判断更清楚。"
    },
    {
     "t": "第 5 层 · 自查",
     "where": "改成全部完成后，剩余应该显示 0",
     "why": "如果不变，检查 left 是不是写成了普通方法而不是 computed。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "四项验收",
     "why": "①添加 ②点完成加删除线 ③剩余数量跟着变 ④清除已完成只删完成的。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "filter 要重新赋值",
     "why": "this.list.filter(...) 返回新数组，不赋值回去列表不会变；写 this.list = this.list.filter(...)。"
    }
   ],
   "terms": [
    {
     "cn": "双向绑定",
     "en": "v-model",
     "what": "输入框和变量同步。",
     "use": "输入待办"
    },
    {
     "cn": "计算属性",
     "en": "computed",
     "what": "自动重算的派生值。",
     "use": "剩余数量"
    },
    {
     "cn": "事件修饰符",
     "en": "@keyup.enter",
     "what": "只在按回车时触发。",
     "use": "回车添加"
    },
    {
     "cn": "数组筛选",
     "en": "filter",
     "what": "返回满足条件的新数组。",
     "use": "清除已完成"
    },
    {
     "cn": "重新赋值",
     "en": "this.list = …",
     "what": "替换整个数组以触发更新。",
     "use": "删除后刷新视图"
    }
   ],
   "reference": "methods: {\n  add() {\n    var v = this.text.trim();\n    if (!v) return;\n    this.list.push({ text: v, done: false });  // 新增时一起给 done\n    this.text = '';\n  },\n  clearDone() {\n    this.list = this.list.filter(function (t) { return !t.done; });  // 清除已完成\n  }\n},\ncomputed: {\n  left() {  // computed 自动更新\n    return this.list.filter(function (t) { return !t.done; }).length;  // 清除已完成\n  }\n}\n\n模板里清除按钮：<button @click=\"clearDone\">清除已完成</button>",
   "lineMap": [
    {
     "where": "data()",
     "line": "第 28 行",
     "what": "数据写在这里"
    },
    {
     "where": "methods",
     "line": "第 34 行",
     "what": "方法写在这里"
    },
    {
     "where": "computed",
     "line": "第 31 行",
     "what": "计算属性写在这里"
    }
   ],
   "topic": "综合",
   "topicKey": "t-7",
   "group": "t-7"
  }
 ]
};
