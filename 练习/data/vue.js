window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['vue'] = {
 "title": "Vue 3",
 "sub": "课程 38 题 + 20 题基础 + 1 道项目题",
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
  },
  {
   "id": "vue01-01",
   "group": "vue01",
   "lv": 1,
   "type": "code",
   "title": "个人主页",
   "task": "写一个个人主页：名字（h1）、一句话介绍（p）、三个爱好（ul 列表）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<h1>你的名字</h1>\n<p>一句话介绍</p>\n<ul>\n  <li>爱好一</li>\n  <li>爱好二</li>\n  <li>爱好三</li>\n</ul>\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "用 h1 放名字、p 放介绍、ul+li 放爱好。这就是最简的 HTML 结构。",
   "hints": [
    {
     "t": "三块内容",
     "where": "h1 / p / ul",
     "why": "各管一件事"
    },
    {
     "t": "列表",
     "where": "ul 包三个 li",
     "why": "圆点自带"
    },
    {
     "t": "文字换成自己的",
     "where": "直接改标签里的文字",
     "why": "别改标签名"
    },
    {
     "t": "怎么自查",
     "where": "预览里看到标题、段落、三个圆点",
     "why": "结构完整"
    },
    {
     "t": "常见坑",
     "where": "li 写在 ul 外面",
     "why": "列表样式会丢"
    }
   ],
   "terms": [
    {
     "cn": "标题",
     "en": "<h1>",
     "what": "一级标题。",
     "use": "名字"
    },
    {
     "cn": "段落",
     "en": "<p>",
     "what": "一段文字。",
     "use": "介绍"
    },
    {
     "cn": "无序列表",
     "en": "<ul><li>",
     "what": "带圆点的列表。",
     "use": "爱好"
    }
   ],
   "topic": "HTML 主页",
   "topicKey": "vue01"
  },
  {
   "id": "vue01-02",
   "group": "vue01",
   "lv": 1,
   "type": "code",
   "title": "加一张图片",
   "task": "在介绍下面加一张图片，地址用 <code>https://picsum.photos/200</code>。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  img { border-radius: 12px; margin: 10px 0; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<h1>你的名字</h1>\n<p>一句话介绍</p>\n<!-- 在下面加 img -->\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<img src=\"https://picsum.photos/200\" alt=\"随机图片\">",
   "hints": [
    {
     "t": "标签",
     "where": "img 是自闭合的",
     "why": "没有 </img>"
    },
    {
     "t": "地址",
     "where": "src 属性",
     "why": "https://picsum.photos/200"
    },
    {
     "t": "替代文字",
     "where": "alt 别忘了",
     "why": "图片加载失败时显示"
    },
    {
     "t": "怎么自查",
     "where": "预览里出现图片",
     "why": "200×200 左右"
    },
    {
     "t": "常见坑",
     "where": "地址不带 https",
     "why": "会被当成相对路径"
    }
   ],
   "terms": [
    {
     "cn": "图片",
     "en": "<img>",
     "what": "插入图片。",
     "use": "头像"
    },
    {
     "cn": "来源",
     "en": "src",
     "what": "图片地址。",
     "use": "picsum"
    },
    {
     "cn": "替代文字",
     "en": "alt",
     "what": "加载失败的说明。",
     "use": "必填"
    }
   ],
   "topic": "HTML 主页",
   "topicKey": "vue01"
  },
  {
   "id": "vue01-03",
   "group": "vue01",
   "lv": 2,
   "type": "code",
   "title": "三个外链",
   "task": "加三个链接（GitHub、B站、学校官网），都要在新标签页打开。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<h1>友情链接</h1>\n<ul>\n  <li><!-- 链接一 --></li>\n  <li><!-- 链接二 --></li>\n  <li><!-- 链接三 --></li>\n</ul>\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<li><a href=\"https://github.com\" target=\"_blank\">GitHub</a></li>\n<li><a href=\"https://www.bilibili.com\" target=\"_blank\">B站</a></li>\n<li><a href=\"https://www.example.com\" target=\"_blank\">学校官网</a></li>",
   "hints": [
    {
     "t": "链接",
     "where": "a 标签 + href",
     "why": "地址写全"
    },
    {
     "t": "新窗口",
     "where": "target=\"_blank\"",
     "why": "别忘记引号"
    },
    {
     "t": "安全",
     "where": "rel=\"noopener\"",
     "why": "新标签页更安全"
    },
    {
     "t": "怎么自查",
     "where": "点链接在新标签打开",
     "why": "当前页不变"
    },
    {
     "t": "常见坑",
     "where": "href 写成 herf",
     "why": "链接就废了"
    }
   ],
   "terms": [
    {
     "cn": "链接",
     "en": "<a href>",
     "what": "跳转元素。",
     "use": "外链"
    },
    {
     "cn": "新窗口",
     "en": "target",
     "what": "_blank 新标签。",
     "use": "不打断当前页"
    },
    {
     "cn": "安全属性",
     "en": "rel",
     "what": "noopener 防篡改。",
     "use": "好习惯"
    }
   ],
   "topic": "HTML 主页",
   "topicKey": "vue01"
  },
  {
   "id": "vue01-04",
   "group": "vue01",
   "lv": 2,
   "type": "choice",
   "title": "用 F12 看别人网站",
   "task": "按 F12 打开开发者工具，想查看某个元素的 HTML 结构和样式，应该用哪个面板？",
   "options": [
    "Elements（元素）面板",
    "Console（控制台）",
    "Network（网络）",
    "Sources（源代码）"
   ],
   "correct": 0,
   "explain": "Elements 显示实时 DOM，右侧 Styles 能看到生效的 CSS 规则，是学布局最快的地方。",
   "hints": [
    {
     "t": "看结构",
     "where": "Elements",
     "why": "实时 DOM"
    },
    {
     "t": "看样式",
     "where": "右侧 Styles",
     "why": "哪些规则生效"
    },
    {
     "t": "改一下试试",
     "where": "双击文字可编辑",
     "why": "所见即所得地学"
    },
    {
     "t": "怎么自查",
     "where": "改完页面立刻变",
     "why": "只影响本地显示"
    },
    {
     "t": "常见坑",
     "where": "在 View Source 里找",
     "why": "那是原始 HTML，不是运行后的 DOM"
    }
   ],
   "terms": [
    {
     "cn": "元素面板",
     "en": "Elements",
     "what": "看 DOM 和样式。",
     "use": "学布局"
    },
    {
     "cn": "控制台",
     "en": "Console",
     "what": "看报错和日志。",
     "use": "调试 JS"
    },
    {
     "cn": "网络面板",
     "en": "Network",
     "what": "看请求。",
     "use": "抓接口"
    }
   ],
   "topic": "HTML 主页",
   "topicKey": "vue01"
  },
  {
   "id": "vue02-01",
   "group": "vue02",
   "lv": 2,
   "type": "code",
   "title": "给主页加样式",
   "task": "给个人主页加：背景色、卡片圆角、内容居中、最大宽度 600px。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  /* 在这里写样式 */\n.card { }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<div class=\"card\">\n  <h1>你的名字</h1>\n  <p>一句话介绍</p>\n</div>\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "body { background:#fdfaf5; }\n.card { max-width:600px; margin:20px auto; background:#fff; border-radius:16px; padding:24px; }",
   "hints": [
    {
     "t": "页面背景",
     "where": "给 body 设 background",
     "why": "先铺底色"
    },
    {
     "t": "卡片",
     "where": ".card 设 max-width 和 margin auto",
     "why": "水平居中"
    },
    {
     "t": "圆角与内边距",
     "where": "border-radius + padding",
     "why": "看起来不那么挤"
    },
    {
     "t": "怎么自查",
     "where": "卡片居中、四周有留白",
     "why": "窗口变窄不溢出"
    },
    {
     "t": "常见坑",
     "where": "只写 width 不写 max-width",
     "why": "小屏会溢出"
    }
   ],
   "terms": [
    {
     "cn": "最大宽度",
     "en": "max-width",
     "what": "限制最宽多少。",
     "use": "600px"
    },
    {
     "cn": "居中",
     "en": "margin: auto",
     "what": "左右自动平分。",
     "use": "卡片居中"
    },
    {
     "cn": "圆角",
     "en": "border-radius",
     "what": "变圆角。",
     "use": "16px"
    }
   ],
   "topic": "CSS 样式",
   "topicKey": "vue02"
  },
  {
   "id": "vue02-02",
   "group": "vue02",
   "lv": 2,
   "type": "code",
   "title": "换主色",
   "task": "把主色换成你喜欢的颜色（比如 #dd7a4e），让标题和链接都用这个颜色。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  :root { --accent: #dd7a4e; }\n.title { }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<h1 class=\"title\">标题</h1>\n<a class=\"link\" href=\"#\">一个链接</a>\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": ".title { color: var(--accent); }\n.link { color: var(--accent); }",
   "hints": [
    {
     "t": "变量",
     "where": "在 :root 定义 --accent",
     "why": "一处改，处处变"
    },
    {
     "t": "使用",
     "where": "color: var(--accent)",
     "why": "用变量取色"
    },
    {
     "t": "还可以",
     "where": "背景、边框都用它",
     "why": "统一视觉"
    },
    {
     "t": "怎么自查",
     "where": "标题和链接同色",
     "why": "改变量两者都变"
    },
    {
     "t": "常见坑",
     "where": "变量名打错",
     "why": "var(--accentt) 会失效"
    }
   ],
   "terms": [
    {
     "cn": "CSS 变量",
     "en": "--accent",
     "what": "可复用的值。",
     "use": "主色"
    },
    {
     "cn": "取值",
     "en": "var(--accent)",
     "what": "使用变量。",
     "use": "统一颜色"
    },
    {
     "cn": "根选择器",
     "en": ":root",
     "what": "全局变量定义处。",
     "use": "主题色"
    }
   ],
   "topic": "CSS 样式",
   "topicKey": "vue02"
  },
  {
   "id": "vue02-03",
   "group": "vue02",
   "lv": 2,
   "type": "code",
   "title": "手机上也好看",
   "task": "让页面在手机上正常显示，需要加什么？",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<h1>标题</h1>\n<!-- 在 head 里加一行 -->\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
   "hints": [
    {
     "t": "关键标签",
     "where": "viewport meta",
     "why": "告诉手机按设备宽度渲染"
    },
    {
     "t": "内容",
     "where": "width=device-width, initial-scale=1",
     "why": "不加会被缩小显示"
    },
    {
     "t": "放哪",
     "where": "head 里",
     "why": "越早越好"
    },
    {
     "t": "怎么自查",
     "where": "手机打开字号正常",
     "why": "不用手动放大"
    },
    {
     "t": "常见坑",
     "where": "漏了 initial-scale",
     "why": "可能默认缩放"
    }
   ],
   "terms": [
    {
     "cn": "视口",
     "en": "viewport",
     "what": "可视区域设置。",
     "use": "移动适配"
    },
    {
     "cn": "设备宽度",
     "en": "device-width",
     "what": "跟屏幕一样宽。",
     "use": "不出现横向滚动"
    },
    {
     "cn": "初始缩放",
     "en": "initial-scale",
     "what": "初始比例。",
     "use": "=1"
    }
   ],
   "topic": "CSS 样式",
   "topicKey": "vue02"
  },
  {
   "id": "vue02-04",
   "group": "vue02",
   "lv": 2,
   "type": "code",
   "title": "链接悬停变色",
   "task": "给链接加悬停变色效果（鼠标移上去变色）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  .link { color: #333; text-decoration: none; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<a class=\"link\" href=\"#\">鼠标移上来</a>\n</div>\n<script>\nVue.createApp({}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": ".link:hover { color: #dd7a4e; }",
   "hints": [
    {
     "t": "伪类",
     "where": ":hover",
     "why": "鼠标悬停时生效"
    },
    {
     "t": "写法",
     "where": ".link:hover { color: … }",
     "why": "冒号紧贴选择器"
    },
    {
     "t": "加过渡更好看",
     "where": "transition: color .2s",
     "why": "不要突变的"
    },
    {
     "t": "怎么自查",
     "where": "鼠标移上去颜色变",
     "why": "移开恢复"
    },
    {
     "t": "常见坑",
     "where": "写成 .link :hover",
     "why": "多一个空格就选到子元素了"
    }
   ],
   "terms": [
    {
     "cn": "悬停",
     "en": ":hover",
     "what": "鼠标移上去时。",
     "use": "交互反馈"
    },
    {
     "cn": "过渡",
     "en": "transition",
     "what": "平滑变化。",
     "use": "更自然"
    },
    {
     "cn": "选择器",
     "en": ".link:hover",
     "what": "中间不能有空格。",
     "use": "别写错"
    }
   ],
   "topic": "CSS 样式",
   "topicKey": "vue02"
  },
  {
   "id": "vue03-01",
   "group": "vue03",
   "lv": 2,
   "type": "code",
   "title": "计数器每次加 2",
   "task": "用原生 JS：点按钮数字每次加 2。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p id=\"num\">0</p>\n<button id=\"btn\">+2</button>\n</div>\n<script>\n\nvar n = 0;\nvar num = document.getElementById('num');\nvar btn = document.getElementById('btn');\n// 绑定点击，每次 +2 并更新文字\n\n</script>\n</body>\n</html>",
   "reference": "btn.addEventListener('click', function () {\n  n += 2;\n  num.textContent = n;\n});",
   "hints": [
    {
     "t": "变量",
     "where": "var n = 0",
     "why": "存当前值"
    },
    {
     "t": "事件",
     "where": "addEventListener('click', fn)",
     "why": "点击时执行"
    },
    {
     "t": "更新",
     "where": "num.textContent = n",
     "why": "把数字写回页面"
    },
    {
     "t": "怎么自查",
     "where": "连点三次显示 6",
     "why": "不是 3"
    },
    {
     "t": "常见坑",
     "where": "忘了更新页面",
     "why": "变量变了但页面不变"
    }
   ],
   "terms": [
    {
     "cn": "事件监听",
     "en": "addEventListener",
     "what": "绑定事件。",
     "use": "点击"
    },
    {
     "cn": "累加",
     "en": "n += 2",
     "what": "每次加 2。",
     "use": "计数"
    },
    {
     "cn": "更新文本",
     "en": "textContent",
     "what": "改显示内容。",
     "use": "刷新数字"
    }
   ],
   "topic": "原生 JS",
   "topicKey": "vue03"
  },
  {
   "id": "vue03-02",
   "group": "vue03",
   "lv": 2,
   "type": "code",
   "title": "加一个翻倍按钮",
   "task": "在上面的计数器旁边加一个「翻倍」按钮，点一下数字乘 2。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p id=\"num\">1</p>\n<button id=\"add\">+2</button>\n<button id=\"dbl\">翻倍</button>\n</div>\n<script>\n\nvar n = 1;\nvar num = document.getElementById('num');\n// 两个按钮分别绑定\n\n</script>\n</body>\n</html>",
   "reference": "document.getElementById('add').addEventListener('click', function(){ n += 2; num.textContent = n; });\ndocument.getElementById('dbl').addEventListener('click', function(){ n *= 2; num.textContent = n; });",
   "hints": [
    {
     "t": "两个按钮",
     "where": "分别 getElementById",
     "why": "各自的 id"
    },
    {
     "t": "乘法",
     "where": "n *= 2",
     "why": "等价于 n = n * 2"
    },
    {
     "t": "统一更新",
     "where": "抽成一个函数 render()",
     "why": "减少重复"
    },
    {
     "t": "怎么自查",
     "where": "1 → +2 得 3 → 翻倍得 6",
     "why": "顺序对"
    },
    {
     "t": "常见坑",
     "where": "两个按钮用了同一个 id",
     "why": "只能拿到一个"
    }
   ],
   "terms": [
    {
     "cn": "乘法赋值",
     "en": "*=",
     "what": "乘后赋值。",
     "use": "翻倍"
    },
    {
     "cn": "函数复用",
     "en": "function render()",
     "what": "统一更新页面。",
     "use": "少重复"
    },
    {
     "cn": "id 唯一",
     "en": "id",
     "what": "页面里不能重复。",
     "use": "两个按钮要不同 id"
    }
   ],
   "topic": "原生 JS",
   "topicKey": "vue03"
  },
  {
   "id": "vue03-03",
   "group": "vue03",
   "lv": 2,
   "type": "code",
   "title": "边打字边显示",
   "task": "做一个输入框，边打字边把内容显示在下面（原生 JS）。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input id=\"inp\" placeholder=\"打字试试\">\n<p id=\"out\">这里显示</p>\n</div>\n<script>\n\nvar inp = document.getElementById('inp');\nvar out = document.getElementById('out');\n// 监听 input 事件\n\n</script>\n</body>\n</html>",
   "reference": "inp.addEventListener('input', function () {\n  out.textContent = inp.value;\n});",
   "hints": [
    {
     "t": "事件选哪个",
     "where": "input 事件",
     "why": "每敲一个字都触发"
    },
    {
     "t": "取值",
     "where": "inp.value",
     "why": "不是 textContent"
    },
    {
     "t": "显示",
     "where": "out.textContent = inp.value",
     "why": "实时同步"
    },
    {
     "t": "怎么自查",
     "where": "打一个字下面变一个字",
     "why": "不用回车"
    },
    {
     "t": "常见坑",
     "where": "用了 change 事件",
     "why": "要失焦才触发"
    }
   ],
   "terms": [
    {
     "cn": "输入事件",
     "en": "input",
     "what": "输入时触发。",
     "use": "实时"
    },
    {
     "cn": "输入值",
     "en": "value",
     "what": "输入框内容。",
     "use": "取值"
    },
    {
     "cn": "输出",
     "en": "textContent",
     "what": "显示文字。",
     "use": "更新"
    }
   ],
   "topic": "原生 JS",
   "topicKey": "vue03"
  },
  {
   "id": "vue03-04",
   "group": "vue03",
   "lv": 3,
   "type": "code",
   "title": "三个按钮换背景色",
   "task": "做三个按钮，点了分别把页面背景改成红/绿/蓝。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<button class=\"c\" data-color=\"#fdd\">红</button>\n<button class=\"c\" data-color=\"#dfd\">绿</button>\n<button class=\"c\" data-color=\"#ddf\">蓝</button>\n</div>\n<script>\n\nvar btns = document.querySelectorAll('.c');\n// 遍历绑定，读取 data-color\n\n</script>\n</body>\n</html>",
   "reference": "btns.forEach(function (b) {\n  b.addEventListener('click', function () {\n    document.body.style.background = b.dataset.color;\n  });\n});",
   "hints": [
    {
     "t": "取一组元素",
     "where": "querySelectorAll",
     "why": "得到类数组"
    },
    {
     "t": "遍历绑定",
     "where": "forEach + addEventListener",
     "why": "每个都绑"
    },
    {
     "t": "读自定义属性",
     "where": "b.dataset.color",
     "why": "对应 data-color"
    },
    {
     "t": "怎么自查",
     "where": "点三个按钮背景分别变",
     "why": "颜色对得上"
    },
    {
     "t": "常见坑",
     "where": "用 querySelector 只拿到第一个",
     "why": "要 All"
    }
   ],
   "terms": [
    {
     "cn": "选择多个",
     "en": "querySelectorAll",
     "what": "拿到所有匹配元素。",
     "use": "三个按钮"
    },
    {
     "cn": "自定义数据",
     "en": "dataset",
     "what": "读 data-* 属性。",
     "use": "data-color"
    },
    {
     "cn": "改样式",
     "en": "style.background",
     "what": "直接改内联样式。",
     "use": "换背景"
    }
   ],
   "topic": "原生 JS",
   "topicKey": "vue03"
  },
  {
   "id": "vue04-01",
   "group": "vue04",
   "lv": 2,
   "type": "code",
   "title": "Vue 计数器 +2",
   "task": "用 Vue 写计数器：点按钮数字 +2。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>{{ count }}</p>\n<button @click=\"count += 2\">+2</button>\n</div>\n<script>\nVue.createApp({\n  data() { return { count: 0 }; }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<p>{{ count }}</p>\n<button @click=\"count += 2\">+2</button>",
   "hints": [
    {
     "t": "数据",
     "where": "data 里返回 count",
     "why": "Vue 管着它"
    },
    {
     "t": "插值",
     "where": "{{ count }}",
     "why": "显示到页面"
    },
    {
     "t": "事件",
     "where": "@click=\"count += 2\"",
     "why": "表达式直接写"
    },
    {
     "t": "怎么自查",
     "where": "点三次显示 6",
     "why": "页面自动更新"
    },
    {
     "t": "常见坑",
     "where": "用 :click",
     "why": "应该是 @click 或 v-on:click"
    }
   ],
   "terms": [
    {
     "cn": "响应式数据",
     "en": "data()",
     "what": "Vue 管理的变量。",
     "use": "count"
    },
    {
     "cn": "插值",
     "en": "{{ }}",
     "what": "显示变量。",
     "use": "数字"
    },
    {
     "cn": "事件",
     "en": "@click",
     "what": "点击时执行。",
     "use": "加 2"
    }
   ],
   "topic": "Vue 入门",
   "topicKey": "vue04"
  },
  {
   "id": "vue04-02",
   "group": "vue04",
   "lv": 2,
   "type": "code",
   "title": "加一个减一按钮",
   "task": "在计数器上加一个「减一」按钮。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>{{ count }}</p>\n<button @click=\"count += 2\">+2</button>\n</div>\n<script>\nVue.createApp({\n  data() { return { count: 0 }; }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<button @click=\"count -= 1\">-1</button>",
   "hints": [
    {
     "t": "同一种写法",
     "where": "@click=\"count -= 1\"",
     "why": "减号同理"
    },
    {
     "t": "放哪",
     "where": "另一个 button",
     "why": "两个按钮并列"
    },
    {
     "t": "怎么自查",
     "where": "减到负数也正常",
     "why": "不用特判"
    },
    {
     "t": "常见坑",
     "where": "写成 count--",
     "why": "在模板里也可以，但表达式要完整"
    },
    {
     "t": "补充 · 常见坑",
     "where": "检查括号和引号是否配对",
     "why": "模板表达式写错时页面会整块不渲染，控制台能看到报错"
    }
   ],
   "terms": [
    {
     "cn": "自减",
     "en": "-=",
     "what": "减后赋值。",
     "use": "减一"
    },
    {
     "cn": "事件",
     "en": "@click",
     "what": "点击触发。",
     "use": "按钮"
    },
    {
     "cn": "表达式",
     "en": "模板里可写",
     "what": "简单逻辑直接写在模板里。",
     "use": "不用方法"
    }
   ],
   "topic": "Vue 入门",
   "topicKey": "vue04"
  },
  {
   "id": "vue04-03",
   "group": "vue04",
   "lv": 2,
   "type": "code",
   "title": "大于 10 就提示",
   "task": "数字大于 10 时显示「太大了」，用 v-if 实现。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>{{ count }}</p>\n<button @click=\"count++\">+1</button>\n<!-- 加 v-if 提示 -->\n</div>\n<script>\nVue.createApp({\n  data() { return { count: 0 }; }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<p v-if=\"count > 10\">太大了</p>",
   "hints": [
    {
     "t": "条件渲染",
     "where": "v-if=\"count > 10\"",
     "why": "条件为真才显示"
    },
    {
     "t": "位置",
     "where": "单独一个 p",
     "why": "别和数字挤一起"
    },
    {
     "t": "和 v-show 区别",
     "where": "v-if 会移除元素",
     "why": "v-show 只是隐藏"
    },
    {
     "t": "怎么自查",
     "where": "数到 11 才出现",
     "why": "10 时不出现"
    },
    {
     "t": "常见坑",
     "where": "用了 > 的转义",
     "why": "直接写 > 即可"
    }
   ],
   "terms": [
    {
     "cn": "条件渲染",
     "en": "v-if",
     "what": "满足条件才渲染。",
     "use": "提示"
    },
    {
     "cn": "比较",
     "en": ">",
     "what": "大于。",
     "use": "count > 10"
    },
    {
     "cn": "另一种",
     "en": "v-show",
     "what": "只是隐藏。",
     "use": "频繁切换"
    }
   ],
   "topic": "Vue 入门",
   "topicKey": "vue04"
  },
  {
   "id": "vue04-04",
   "group": "vue04",
   "lv": 3,
   "type": "code",
   "title": "待办加完成勾选",
   "task": "把待办清单加上完成状态：点一下变灰加删除线。数据结构用 <code>{ text, done }</code>。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  li { cursor:pointer; padding:6px 0; }\nli.done { color:#999; text-decoration: line-through; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li v-for=\"t in list\" :key=\"t.text\">{{ t.text }}</li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { list: [{ text: '读书', done: false }, { text: '跑步', done: false }] };\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<li v-for=\"t in list\" :key=\"t.text\" :class=\"{ done: t.done }\" @click=\"t.done = !t.done\">{{ t.text }}</li>",
   "hints": [
    {
     "t": "数据结构",
     "where": "{ text, done }",
     "why": "一个对象两项信息"
    },
    {
     "t": "显示文字",
     "where": "{{ t.text }}",
     "why": "不是 t"
    },
    {
     "t": "点击切换",
     "where": "@click=\"t.done = !t.done\"",
     "why": "取反"
    },
    {
     "t": "条件类",
     "where": ":class=\"{ done: t.done }\"",
     "why": "完成时加类"
    },
    {
     "t": "怎么自查",
     "where": "点一下变灰划线，再点恢复",
     "why": "两项互不影响"
    }
   ],
   "terms": [
    {
     "cn": "对象数组",
     "en": "[{text, done}]",
     "what": "每条含两个字段。",
     "use": "待办"
    },
    {
     "cn": "取反",
     "en": "!t.done",
     "what": "真假互换。",
     "use": "切换完成"
    },
    {
     "cn": "动态类",
     "en": ":class",
     "what": "按条件加类。",
     "use": "删除线"
    }
   ],
   "topic": "Vue 入门",
   "topicKey": "vue04"
  },
  {
   "id": "vue04-05",
   "group": "vue04",
   "lv": 3,
   "type": "code",
   "title": "全部清空",
   "task": "给待办清单加一个「全部清空」按钮。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<button @click=\"list = []\">全部清空</button>\n<ul><li v-for=\"t in list\" :key=\"t.text\">{{ t.text }}</li></ul>\n</div>\n<script>\nVue.createApp({\n  data() { return { list: ['读书', '跑步'] }; }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<button @click=\"list = []\">全部清空</button>",
   "hints": [
    {
     "t": "清空",
     "where": "list = []",
     "why": "赋空数组"
    },
    {
     "t": "为什么不 pop 循环",
     "where": "直接替换更简单",
     "why": "Vue 会更新视图"
    },
    {
     "t": "确认一下更好",
     "where": "加 confirm",
     "why": "防误点"
    },
    {
     "t": "怎么自查",
     "where": "点完列表为空",
     "why": "剩余数量也归零"
    },
    {
     "t": "常见坑",
     "where": "用 list.length = 0",
     "why": "Vue 3 也能响应，但直接赋值更清楚"
    }
   ],
   "terms": [
    {
     "cn": "清空数组",
     "en": "list = []",
     "what": "换成空数组。",
     "use": "全部删除"
    },
    {
     "cn": "确认框",
     "en": "confirm()",
     "what": "点之前问一句。",
     "use": "防误操作"
    },
    {
     "cn": "响应式",
     "en": "重新赋值",
     "what": "触发视图更新。",
     "use": "赋值即生效"
    }
   ],
   "topic": "Vue 入门",
   "topicKey": "vue04"
  },
  {
   "id": "vue05-01",
   "group": "vue05",
   "lv": 3,
   "type": "code",
   "title": "成绩单：按姓名过滤",
   "task": "成绩单列表，输入框过滤姓名，不及格的分数标红。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  .fail { color: #c0504d; font-weight: 700; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<input v-model=\"kw\" placeholder=\"搜姓名\">\n<ul>\n  <li v-for=\"s in filtered\" :key=\"s.name\" :class=\"{ fail: s.score < 60 }\">\n    {{ s.name }}：{{ s.score }}\n  </li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return {\n      kw: '',\n      list: [\n        { name: '小明', score: 88 },\n        { name: '小红', score: 55 },\n        { name: '小刚', score: 72 }\n      ]\n    };\n  },\n  computed: {\n    filtered() { /* 补 */ }\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "filtered() {\n  var k = this.kw.trim();\n  if (!k) return this.list;\n  return this.list.filter(s => s.name.includes(k));\n}",
   "hints": [
    {
     "t": "双向绑定",
     "where": "v-model=\"kw\"",
     "why": "输入即变量"
    },
    {
     "t": "计算属性",
     "where": "computed.filtered",
     "why": "自动重算"
    },
    {
     "t": "过滤条件",
     "where": "s.name.includes(k)",
     "why": "姓名包含关键词"
    },
    {
     "t": "标红",
     "where": ":class=\"{ fail: s.score < 60 }\"",
     "why": "条件类"
    },
    {
     "t": "怎么自查",
     "where": "输入「小」剩三人，输入「红」剩一人",
     "why": "55 分那条是红的"
    }
   ],
   "terms": [
    {
     "cn": "过滤",
     "en": "filter",
     "what": "返回满足条件的元素。",
     "use": "按姓名"
    },
    {
     "cn": "计算属性",
     "en": "computed",
     "what": "依赖变化自动重算。",
     "use": "过滤结果"
    },
    {
     "cn": "条件类",
     "en": ":class",
     "what": "按分数加样式。",
     "use": "不及格标红"
    }
   ],
   "topic": "模板与条件",
   "topicKey": "vue05"
  },
  {
   "id": "vue05-02",
   "group": "vue05",
   "lv": 3,
   "type": "code",
   "title": "只看及格",
   "task": "加一个「只看及格」复选框，勾上时列表只显示 ≥60 的。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<label><input type=\"checkbox\" v-model=\"onlyPass\"> 只看及格</label>\n<ul>\n  <li v-for=\"s in filtered\" :key=\"s.name\">{{ s.name }}：{{ s.score }}</li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() {\n    return { onlyPass: false, list: [{name:'小明',score:88},{name:'小红',score:55}] };\n  },\n  computed: {\n    filtered() { /* 补 */ }\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "filtered() {\n  if (!this.onlyPass) return this.list;\n  return this.list.filter(s => s.score >= 60);\n}",
   "hints": [
    {
     "t": "复选框绑定",
     "where": "v-model=\"onlyPass\"",
     "why": "布尔值"
    },
    {
     "t": "条件过滤",
     "where": "if (!this.onlyPass) return this.list",
     "why": "不勾就全显示"
    },
    {
     "t": "筛选",
     "where": "filter(s => s.score >= 60)",
     "why": "只要及格的"
    },
    {
     "t": "怎么自查",
     "where": "勾上后只剩及格的那条",
     "why": "取消勾选恢复"
    },
    {
     "t": "常见坑",
     "where": "用 v-model 到数组",
     "why": "单选复选框要用布尔值"
    }
   ],
   "terms": [
    {
     "cn": "复选框",
     "en": "checkbox",
     "what": "勾选/取消。",
     "use": "只看及格"
    },
    {
     "cn": "绑定布尔",
     "en": "v-model",
     "what": "自动 true/false。",
     "use": "开关"
    },
    {
     "cn": "条件返回",
     "en": "return this.list",
     "what": "不筛选时原样返回。",
     "use": "恢复全部"
    }
   ],
   "topic": "模板与条件",
   "topicKey": "vue05"
  },
  {
   "id": "vue05-03",
   "group": "vue05",
   "lv": 3,
   "type": "code",
   "title": "v-if 和 v-show 各写一遍",
   "task": "做一个「切换显示」按钮，用 v-if 和 v-show 各写一遍，观察区别。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<button @click=\"show = !show\">切换</button>\n<p v-if=\"show\">v-if 的内容</p>\n<p v-show=\"show\">v-show 的内容</p>\n</div>\n<script>\nVue.createApp({ data() { return { show: true }; } }).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<p v-if=\"show\">v-if 的内容</p>\n<p v-show=\"show\">v-show 的内容</p>",
   "hints": [
    {
     "t": "v-if",
     "where": "条件为假元素消失",
     "why": "DOM 里没有"
    },
    {
     "t": "v-show",
     "where": "元素在，display:none",
     "why": "只是看不见"
    },
    {
     "t": "怎么观察",
     "where": "用 F12 的 Elements 面板看",
     "why": "一个消失一个还在"
    },
    {
     "t": "怎么自查",
     "where": "切换时两者表现不同",
     "why": "给元素加边框更容易看出来"
    },
    {
     "t": "常见坑",
     "where": "以为一样",
     "why": "频繁切换用 v-show 更省"
    }
   ],
   "terms": [
    {
     "cn": "条件渲染",
     "en": "v-if",
     "what": "销毁/重建。",
     "use": "偶尔显示"
    },
    {
     "cn": "显示隐藏",
     "en": "v-show",
     "what": "切 display。",
     "use": "频繁切换"
    },
    {
     "cn": "区别验证",
     "en": "F12",
     "what": "看 DOM 是否还在。",
     "use": "观察"
    }
   ],
   "topic": "模板与条件",
   "topicKey": "vue05"
  },
  {
   "id": "vue05-04",
   "group": "vue05",
   "lv": 3,
   "type": "code",
   "title": "空状态提示",
   "task": "列表为空时显示「还没有数据」，用 v-if 实现。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li v-for=\"t in list\" :key=\"t\">{{ t }}</li>\n</ul>\n<!-- 加空状态 -->\n</div>\n<script>\nVue.createApp({ data() { return { list: [] }; } }).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "<p v-if=\"list.length === 0\">还没有数据</p>",
   "hints": [
    {
     "t": "判空",
     "where": "list.length === 0",
     "why": "长度为 0"
    },
    {
     "t": "位置",
     "where": "列表下面",
     "why": "看着自然"
    },
    {
     "t": "样式",
     "where": "灰色居中",
     "why": "弱化提示"
    },
    {
     "t": "怎么自查",
     "where": "空数组时出现提示",
     "why": "有数据时消失"
    },
    {
     "t": "常见坑",
     "where": "用 v-show",
     "why": "空状态用 v-if 更合适"
    }
   ],
   "terms": [
    {
     "cn": "空状态",
     "en": "empty state",
     "what": "没数据时的提示。",
     "use": "体验"
    },
    {
     "cn": "长度判断",
     "en": "length === 0",
     "what": "是否为空。",
     "use": "条件"
    },
    {
     "cn": "条件渲染",
     "en": "v-if",
     "what": "按条件显示。",
     "use": "空提示"
    }
   ],
   "topic": "模板与条件",
   "topicKey": "vue05"
  },
  {
   "id": "vue06-01",
   "group": "vue06",
   "lv": 4,
   "type": "code",
   "title": "双击编辑待办",
   "task": "双击待办项变成输入框，回车保存。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul>\n  <li v-for=\"(t, i) in list\" :key=\"i\" @dblclick=\"editing = i\">\n    <input v-if=\"editing === i\" v-model=\"t.text\" @keyup.enter=\"editing = -1\">\n    <span v-else>{{ t.text }}</span>\n  </li>\n</ul>\n</div>\n<script>\nVue.createApp({\n  data() { return { editing: -1, list: [{ text: '读书' }] }; }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "@dblclick=\"editing = i\"\n<input v-if=\"editing === i\" v-model=\"t.text\" @keyup.enter=\"editing = -1\">\n<span v-else>{{ t.text }}</span>",
   "hints": [
    {
     "t": "双击事件",
     "where": "@dblclick",
     "why": "双击进入编辑"
    },
    {
     "t": "记录编辑中",
     "where": "editing = i",
     "why": "存下标"
    },
    {
     "t": "回车保存",
     "where": "@keyup.enter",
     "why": "回车时退出编辑"
    },
    {
     "t": "怎么自查",
     "where": "双击出现输入框，回车变回文字",
     "why": "内容已更新"
    },
    {
     "t": "常见坑",
     "where": "用 click",
     "why": "单击就触发，体验差"
    }
   ],
   "terms": [
    {
     "cn": "双击",
     "en": "@dblclick",
     "what": "双击触发。",
     "use": "进入编辑"
    },
    {
     "cn": "编辑态",
     "en": "editing",
     "what": "记录哪一项在编辑。",
     "use": "下标"
    },
    {
     "cn": "回车",
     "en": "@keyup.enter",
     "what": "回车触发。",
     "use": "保存"
    }
   ],
   "topic": "事件与监听",
   "topicKey": "vue06"
  },
  {
   "id": "vue06-02",
   "group": "vue06",
   "lv": 3,
   "type": "code",
   "title": "清除已完成",
   "task": "加一个「清除已完成」按钮，把 done 为 true 的项删掉。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<button @click=\"clearDone\">清除已完成</button>\n<ul><li v-for=\"t in list\" :key=\"t.text\">{{ t.text }}</li></ul>\n</div>\n<script>\nVue.createApp({\n  data() { return { list: [{text:'读书',done:true},{text:'跑步',done:false}] }; },\n  methods: { /* clearDone */ }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "clearDone() {\n  this.list = this.list.filter(t => !t.done);\n}",
   "hints": [
    {
     "t": "方法",
     "where": "methods 里写 clearDone",
     "why": "点击调用"
    },
    {
     "t": "过滤",
     "where": "filter(t => !t.done)",
     "why": "留下未完成"
    },
    {
     "t": "重新赋值",
     "where": "this.list = ...",
     "why": "触发视图更新"
    },
    {
     "t": "怎么自查",
     "where": "点完只剩未完成项",
     "why": "列表变短"
    },
    {
     "t": "常见坑",
     "where": "忘了赋值回去",
     "why": "列表不变"
    }
   ],
   "terms": [
    {
     "cn": "方法",
     "en": "methods",
     "what": "组件函数。",
     "use": "clearDone"
    },
    {
     "cn": "筛选",
     "en": "filter",
     "what": "留下满足条件的。",
     "use": "未完成"
    },
    {
     "cn": "重新赋值",
     "en": "this.list =",
     "what": "触发更新。",
     "use": "必要步骤"
    }
   ],
   "topic": "事件与监听",
   "topicKey": "vue06"
  },
  {
   "id": "vue06-03",
   "group": "vue06",
   "lv": 4,
   "type": "code",
   "title": "watch 监听切换",
   "task": "用 watch 监听 filter 变量，切换时打印一条日志。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<button @click=\"filter = filter === 'all' ? 'done' : 'all'\">切换筛选</button>\n<p>当前：{{ filter }}</p>\n</div>\n<script>\nVue.createApp({\n  data() { return { filter: 'all' }; },\n  watch: { /* 补 */ }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "watch: {\n  filter(newVal, oldVal) {\n    console.log('筛选变了：', oldVal, '→', newVal);\n  }\n}",
   "hints": [
    {
     "t": "watch 写哪",
     "where": "watch 选项",
     "why": "和 data 平级"
    },
    {
     "t": "两个参数",
     "where": "newVal, oldVal",
     "why": "新旧值"
    },
    {
     "t": "打印",
     "where": "console.log",
     "why": "F12 控制台看"
    },
    {
     "t": "怎么自查",
     "where": "点按钮控制台就输出",
     "why": "能看到新旧值"
    },
    {
     "t": "常见坑",
     "where": "想在 watch 里 return",
     "why": "watch 没有返回值"
    }
   ],
   "terms": [
    {
     "cn": "监听",
     "en": "watch",
     "what": "数据变化时执行。",
     "use": "副作用"
    },
    {
     "cn": "新旧值",
     "en": "newVal, oldVal",
     "what": "变化前后。",
     "use": "对比"
    },
    {
     "cn": "控制台",
     "en": "console.log",
     "what": "打印日志。",
     "use": "调试"
    }
   ],
   "topic": "事件与监听",
   "topicKey": "vue06"
  },
  {
   "id": "vue06-04",
   "group": "vue06",
   "lv": 4,
   "type": "code",
   "title": "computed 还是方法",
   "task": "把「已完成数量」从 computed 改成方法，用 console.log 数调用次数，会观察到什么？",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<p>已完成：{{ doneCountMethod() }}</p>\n<p>已完成：{{ doneCountMethod() }}</p>\n<p>已完成：{{ doneCountMethod() }}</p>\n</div>\n<script>\nVue.createApp({\n  data() { return { list: [{done:true},{done:false}] }; },\n  methods: {\n    doneCountMethod() {\n      console.log('方法被调用');\n      return this.list.filter(t => t.done).length;\n    }\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "方法会在模板里被调用 3 次（控制台打印 3 次）；computed 只计算一次并缓存。",
   "hints": [
    {
     "t": "方法特性",
     "where": "每次都执行",
     "why": "没有缓存"
    },
    {
     "t": "computed 特性",
     "where": "依赖不变就不重算",
     "why": "有缓存"
    },
    {
     "t": "怎么验证",
     "where": "看控制台打印次数",
     "why": "3 次 vs 1 次"
    },
    {
     "t": "怎么选择",
     "where": "纯计算用 computed",
     "why": "要参数或副作用用方法"
    },
    {
     "t": "常见坑",
     "where": "在 computed 里做副作用",
     "why": "会难以追踪"
    }
   ],
   "terms": [
    {
     "cn": "方法",
     "en": "methods",
     "what": "每次调用都执行。",
     "use": "有参数时"
    },
    {
     "cn": "计算属性",
     "en": "computed",
     "what": "缓存结果。",
     "use": "纯计算"
    },
    {
     "cn": "调用次数",
     "en": "console.log",
     "what": "观察执行次数。",
     "use": "验证缓存"
    }
   ],
   "topic": "事件与监听",
   "topicKey": "vue06"
  },
  {
   "id": "vue07-01",
   "group": "vue07",
   "lv": 4,
   "type": "code",
   "title": "拆成两个组件",
   "task": "把待办清单拆成 TodoItem（一项）和 TodoList（列表）两个组件。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<todo-list></todo-list>\n</div>\n<script>\nvar app = Vue.createApp({\n  data() { return { list: [{ text: '读书' }] }; }\n});\n\n// 定义 TodoItem 和 TodoList\napp.mount('#app');\n</script>\n</body>\n</html>",
   "reference": "app.component('todo-item', {\n  props: ['item'],\n  template: '<li>{{ item.text }}</li>'\n});\n\napp.component('todo-list', {\n  props: ['list'],\n  template: '<ul><todo-item v-for=\"t in list\" :key=\"t.text\" :item=\"t\"></todo-item></ul>'\n});",
   "hints": [
    {
     "t": "先定义子组件",
     "where": "app.component('todo-item', …)",
     "why": "props 接收 item"
    },
    {
     "t": "再定义列表组件",
     "where": "todo-list 用 v-for 渲染子组件",
     "why": "props 接收 list"
    },
    {
     "t": "使用",
     "where": "<todo-list :list=\"list\">",
     "why": "记得传数据"
    },
    {
     "t": "怎么自查",
     "where": "页面显示列表",
     "why": "组件名短横线写法"
    },
    {
     "t": "常见坑",
     "where": "组件名用驼峰当标签",
     "why": "HTML 里要写 todo-list"
    }
   ],
   "terms": [
    {
     "cn": "组件",
     "en": "app.component",
     "what": "注册组件。",
     "use": "复用"
    },
    {
     "cn": "属性",
     "en": "props",
     "what": "接收父组件数据。",
     "use": "item/list"
    },
    {
     "cn": "标签命名",
     "en": "kebab-case",
     "what": "短横线写法。",
     "use": "todo-item"
    }
   ],
   "topic": "组件",
   "topicKey": "vue07"
  },
  {
   "id": "vue07-02",
   "group": "vue07",
   "lv": 3,
   "type": "code",
   "title": "Card 组件用插槽",
   "task": "做一个 Card 组件，用 <code>&lt;slot&gt;</code> 接收内容，在页面用三次。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  card { display:block; border:1px solid #eee; border-radius:12px; padding:16px; margin-bottom:10px; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<card>第一张卡片</card>\n<card>第二张卡片</card>\n<card>第三张卡片</card>\n</div>\n<script>\nvar app = Vue.createApp({});\n// 定义 card 组件\napp.mount('#app');\n</script>\n</body>\n</html>",
   "reference": "app.component('card', {\n  template: '<div class=\"box\"><slot></slot></div>'\n});",
   "hints": [
    {
     "t": "插槽",
     "where": "<slot></slot>",
     "why": "父组件写的内容会填进来"
    },
    {
     "t": "模板",
     "where": "template 里包一层 div",
     "why": "方便加样式"
    },
    {
     "t": "复用",
     "where": "用三次 card 标签",
     "why": "各自内容不同"
    },
    {
     "t": "怎么自查",
     "where": "三张卡片样式相同、内容不同",
     "why": "结构清晰"
    },
    {
     "t": "常见坑",
     "where": "slot 写成 props",
     "why": "插槽是内容，不是数据"
    }
   ],
   "terms": [
    {
     "cn": "插槽",
     "en": "<slot>",
     "what": "占位，父内容填入。",
     "use": "卡片内容"
    },
    {
     "cn": "组件模板",
     "en": "template",
     "what": "组件的 HTML。",
     "use": "结构"
    },
    {
     "cn": "复用",
     "en": "多次使用",
     "what": "一处定义多处用。",
     "use": "卡片"
    }
   ],
   "topic": "组件",
   "topicKey": "vue07"
  },
  {
   "id": "vue07-03",
   "group": "vue07",
   "lv": 4,
   "type": "code",
   "title": "Button 组件带 type",
   "task": "做一个 Button 组件，支持 <code>type</code>（primary / danger）两个样式。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  .btn { padding:8px 16px; border:0; border-radius:8px; color:#fff; }\n.btn.primary { background:#dd7a4e; }\n.btn.danger { background:#c0504d; }\n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<my-btn type=\"primary\">保存</my-btn>\n<my-btn type=\"danger\">删除</my-btn>\n</div>\n<script>\nvar app = Vue.createApp({});\n// 定义 my-btn\napp.mount('#app');\n</script>\n</body>\n</html>",
   "reference": "app.component('my-btn', {\n  props: ['type'],\n  template: '<button class=\"btn\" :class=\"type\"><slot></slot></button>'\n});",
   "hints": [
    {
     "t": "props",
     "where": "props: ['type']",
     "why": "接收类型"
    },
    {
     "t": "动态类",
     "where": ":class=\"type\"",
     "why": "类名等于 type"
    },
    {
     "t": "插槽放文字",
     "where": "<slot></slot>",
     "why": "按钮文字"
    },
    {
     "t": "怎么自查",
     "where": "两个按钮颜色不同",
     "why": "文字正确"
    },
    {
     "t": "常见坑",
     "where": "class 写死",
     "why": "type 就不生效"
    }
   ],
   "terms": [
    {
     "cn": "属性",
     "en": "props",
     "what": "接收配置。",
     "use": "type"
    },
    {
     "cn": "动态类",
     "en": ":class",
     "what": "按属性加类。",
     "use": "样式"
    },
    {
     "cn": "插槽",
     "en": "slot",
     "what": "按钮文字。",
     "use": "内容"
    }
   ],
   "topic": "组件",
   "topicKey": "vue07"
  },
  {
   "id": "vue07-04",
   "group": "vue07",
   "lv": 5,
   "type": "code",
   "title": "TodoItem 编辑并 emit",
   "task": "给 TodoItem 加双击编辑，回车后把新值 emit 给父组件保存。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul><li v-for=\"(t,i) in list\" :key=\"i\">{{ t.text }}</li></ul>\n</div>\n<script>\nvar app = Vue.createApp({\n  data() { return { list: [{text:'读书'}] }; }\n});\n// todo-item：双击变输入框，回车 emit('save', 新值)\napp.mount('#app');\n</script>\n</body>\n</html>",
   "reference": "app.component('todo-item', {\n  props: ['item'],\n  emits: ['save'],\n  data() { return { editing: false, draft: '' }; },\n  template: '<li><input v-if=\"editing\" v-model=\"draft\" @keyup.enter=\"commit\">' +\n            '<span v-else @dblclick=\"start\">{{ item.text }}</span></li>',\n  methods: {\n    start() { this.draft = this.item.text; this.editing = true; },\n    commit() { this.$emit('save', this.draft); this.editing = false; }\n  }\n});",
   "hints": [
    {
     "t": "子组件状态",
     "where": "editing + draft",
     "why": "是否编辑、草稿值"
    },
    {
     "t": "开始编辑",
     "where": "双击时 draft = item.text",
     "why": "带入原值"
    },
    {
     "t": "保存",
     "where": "回车 $emit('save', draft)",
     "why": "交给父组件"
    },
    {
     "t": "父组件",
     "where": "@save=\"item.text = $event\"",
     "why": "接收新值"
    },
    {
     "t": "怎么自查",
     "where": "双击改字回车，列表更新",
     "why": "其他项不受影响"
    }
   ],
   "terms": [
    {
     "cn": "自定义事件",
     "en": "$emit",
     "what": "子通知父。",
     "use": "保存"
    },
    {
     "cn": "编辑态",
     "en": "editing",
     "what": "是否在编辑。",
     "use": "切换显示"
    },
    {
     "cn": "草稿",
     "en": "draft",
     "what": "暂存新值。",
     "use": "回车提交"
    }
   ],
   "topic": "组件",
   "topicKey": "vue07"
  },
  {
   "id": "vue08-01",
   "group": "vue08",
   "lv": 3,
   "type": "choice",
   "title": "三页小站的组成",
   "task": "用 Vue Router 做首页/关于/联系三页，最少需要什么？",
   "options": [
    "createRouter + 三条路由记录 + <router-view>",
    "三个 HTML 文件互相链接",
    "写三个组件不用路由",
    "用 iframe 嵌套"
   ],
   "correct": 0,
   "explain": "路由记录把路径映射到组件，router-view 是显示位置，router-link 负责跳转。",
   "hints": [
    {
     "t": "路由表",
     "where": "routes: [{path, component}]",
     "why": "路径→组件"
    },
    {
     "t": "容器",
     "where": "<router-view>",
     "why": "显示当前页"
    },
    {
     "t": "跳转",
     "where": "<router-link to=\"/about\">",
     "why": "无刷新跳转"
    },
    {
     "t": "怎么自查",
     "where": "点链接地址变、内容换",
     "why": "页面不刷新"
    },
    {
     "t": "常见坑",
     "where": "忘了 createWebHistory",
     "why": "刷新会 404"
    }
   ],
   "terms": [
    {
     "cn": "路由",
     "en": "Vue Router",
     "what": "单页应用的路由。",
     "use": "多页面"
    },
    {
     "cn": "出口",
     "en": "<router-view>",
     "what": "组件显示位置。",
     "use": "布局"
    },
    {
     "cn": "导航",
     "en": "router-link",
     "what": "声明式跳转。",
     "use": "菜单"
    }
   ],
   "topic": "路由",
   "topicKey": "vue08"
  },
  {
   "id": "vue08-02",
   "group": "vue08",
   "lv": 4,
   "type": "choice",
   "title": "动态路由 :id",
   "task": "要做「用户详情」页，地址是 /user/123，路由应该怎么写？",
   "options": [
    "path: '/user/:id'，组件里用 route.params.id 取",
    "path: '/user?id='",
    "path: '/user/123' 写死",
    "path: '*'"
   ],
   "correct": 0,
   "explain": ":id 是动态段，能匹配任意值；通过 route.params.id 拿到。",
   "hints": [
    {
     "t": "动态段",
     "where": "':id'",
     "why": "冒号表示变量"
    },
    {
     "t": "取值",
     "where": "route.params.id",
     "why": "当前路由参数"
    },
    {
     "t": "跳转传参",
     "where": "router.push('/user/123')",
     "why": "或 router-link"
    },
    {
     "t": "怎么自查",
     "where": "/user/1 和 /user/2 显示不同人",
     "why": "参数能取到"
    },
    {
     "t": "常见坑",
     "where": "写成 ?id=1",
     "why": "那是 query，不是 params"
    }
   ],
   "terms": [
    {
     "cn": "动态路由",
     "en": "/user/:id",
     "what": "路径带参数。",
     "use": "详情页"
    },
    {
     "cn": "参数",
     "en": "params",
     "what": "路径里的变量。",
     "use": "取 id"
    },
    {
     "cn": "查询参数",
     "en": "query",
     "what": "? 后面的。",
     "use": "筛选条件"
    }
   ],
   "topic": "路由",
   "topicKey": "vue08"
  },
  {
   "id": "vue08-03",
   "group": "vue08",
   "lv": 4,
   "type": "choice",
   "title": "登录后存 token",
   "task": "登录成功后要把 token 存下来供后续请求使用，一般存哪？",
   "options": [
    "localStorage（或 sessionStorage）",
    "存到 CSS 变量里",
    "写进 HTML 注释",
    "放在数组里"
   ],
   "correct": 0,
   "explain": "token 存 localStorage 能在刷新后保留；敏感场景要考虑 XSS 风险，可用 httpOnly cookie。",
   "hints": [
    {
     "t": "为什么不用变量",
     "where": "刷新就丢",
     "why": "路由跳转会重置"
    },
    {
     "t": "localStorage",
     "where": "localStorage.setItem('token', t)",
     "why": "持久保存"
    },
    {
     "t": "请求时带",
     "where": "headers: { Authorization: 'Bearer ' + token }",
     "why": "后端校验"
    },
    {
     "t": "怎么自查",
     "where": "刷新后仍保持登录态",
     "why": "请求头带上了 token"
    },
    {
     "t": "常见坑",
     "where": "token 写死在代码里",
     "why": "泄露风险"
    }
   ],
   "terms": [
    {
     "cn": "令牌",
     "en": "token",
     "what": "登录凭证。",
     "use": "身份校验"
    },
    {
     "cn": "本地存储",
     "en": "localStorage",
     "what": "持久键值存储。",
     "use": "存 token"
    },
    {
     "cn": "请求头",
     "en": "Authorization",
     "what": "带凭证的请求头。",
     "use": "鉴权"
    }
   ],
   "topic": "路由",
   "topicKey": "vue08"
  },
  {
   "id": "vue08-04",
   "group": "vue08",
   "lv": 4,
   "type": "choice",
   "title": "未登录跳转",
   "task": "访问 /admin 时如果没登录，要自动跳到 /login，应该用什么？",
   "options": [
    "路由守卫 beforeEach，检查 token 后 next('/login')",
    "在组件里 setTimeout 检查",
    "CSS 隐藏内容",
    "靠用户自觉"
   ],
   "correct": 0,
   "explain": "全局守卫在每次跳转前执行，判断登录态后决定放行还是重定向。",
   "hints": [
    {
     "t": "守卫",
     "where": "router.beforeEach",
     "why": "跳转前拦截"
    },
    {
     "t": "判断",
     "where": "if (!token && to.path === '/admin')",
     "why": "目标需要权限"
    },
    {
     "t": "重定向",
     "where": "next('/login')",
     "why": "或 return '/login'"
    },
    {
     "t": "怎么自查",
     "where": "未登录访问 /admin 自动跳到登录页",
     "why": "登录后可进"
    },
    {
     "t": "常见坑",
     "where": "只在组件 mounted 里判断",
     "why": "页面会闪一下"
    }
   ],
   "terms": [
    {
     "cn": "路由守卫",
     "en": "beforeEach",
     "what": "跳转前执行。",
     "use": "权限"
    },
    {
     "cn": "重定向",
     "en": "next('/login')",
     "what": "改跳目标。",
     "use": "未登录"
    },
    {
     "cn": "登录态",
     "en": "token",
     "what": "是否登录。",
     "use": "判断依据"
    }
   ],
   "topic": "路由",
   "topicKey": "vue08"
  },
  {
   "id": "vue08-05",
   "group": "vue08",
   "lv": 3,
   "type": "choice",
   "title": "404 页面",
   "task": "访问不存在的地址时显示 404 页，路由要加什么？",
   "options": [
    "path: '/:pathMatch(.*)*'（或 '*'）指向 404 组件",
    "不用处理，浏览器自己报",
    "把所有路径都指向首页",
    "写个 CSS 覆盖"
   ],
   "correct": 0,
   "explain": "兜底路由放在最后，匹配所有未命中路径。Vue Router 4 用 /:pathMatch(.*)*。",
   "hints": [
    {
     "t": "兜底路由",
     "where": "放最后",
     "why": "前面都没匹配才走它"
    },
    {
     "t": "写法",
     "where": "/:pathMatch(.*)*",
     "why": "Vue Router 4 的匹配所有"
    },
    {
     "t": "组件",
     "where": "NotFound.vue",
     "why": "显示 404 和返回首页"
    },
    {
     "t": "怎么自查",
     "where": "乱输地址出现 404 页",
     "why": "首页不受影响"
    },
    {
     "t": "常见坑",
     "where": "放在路由表最前面",
     "why": "所有路径都被它吃掉"
    }
   ],
   "terms": [
    {
     "cn": "兜底路由",
     "en": "pathMatch",
     "what": "匹配所有未命中。",
     "use": "404"
    },
    {
     "cn": "顺序",
     "en": "最后一条",
     "what": "先匹配具体路径。",
     "use": "别放前面"
    },
    {
     "cn": "组件",
     "en": "NotFound",
     "what": "404 页面。",
     "use": "提示"
    }
   ],
   "topic": "路由",
   "topicKey": "vue08"
  },
  {
   "id": "vue09-01",
   "group": "vue09",
   "lv": 4,
   "type": "code",
   "title": "从接口加载列表",
   "task": "用 fetch 从 https://jsonplaceholder.typicode.com/todos 拉前 5 条标题，显示成列表。",
   "starter": "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n<style>\n  body { font-family: \"Microsoft YaHei\", sans-serif; padding: 16px; }\n  \n</style>\n<script src=\"lib/vue.global.prod.js\"></script>\n</head>\n<body>\n<div id=\"app\">\n<ul><li v-for=\"t in list\" :key=\"t.id\">{{ t.title }}</li></ul>\n</div>\n<script>\nVue.createApp({\n  data() { return { list: [] }; },\n  mounted() {\n    // 在这里 fetch\n  }\n}).mount('#app');\n</script>\n</body>\n</html>",
   "reference": "mounted() {\n  fetch('https://jsonplaceholder.typicode.com/todos')\n    .then(r => r.json())\n    .then(data => { this.list = data.slice(0, 5); });\n}",
   "hints": [
    {
     "t": "生命周期",
     "where": "mounted",
     "why": "组件挂载后请求"
    },
    {
     "t": "fetch",
     "where": "fetch(url).then(r => r.json())",
     "why": "拿 JSON"
    },
    {
     "t": "赋值",
     "where": "this.list = data.slice(0,5)",
     "why": "前 5 条"
    },
    {
     "t": "怎么自查",
     "where": "预览里出现 5 条待办标题",
     "why": "不是空的"
    },
    {
     "t": "常见坑",
     "where": "忘了 .json()",
     "why": "拿到的是 Response 对象"
    }
   ],
   "terms": [
    {
     "cn": "请求",
     "en": "fetch",
     "what": "发 HTTP 请求。",
     "use": "拉数据"
    },
    {
     "cn": "生命周期",
     "en": "mounted",
     "what": "挂载后执行。",
     "use": "初始化请求"
    },
    {
     "cn": "截取",
     "en": "slice",
     "what": "取一部分。",
     "use": "前 5 条"
    }
   ],
   "topic": "请求与状态",
   "topicKey": "vue09"
  },
  {
   "id": "vue09-02",
   "group": "vue09",
   "lv": 4,
   "type": "choice",
   "title": "加载三态",
   "task": "接口请求的「加载中 / 出错 / 空」三种状态，通常用什么变量表示？",
   "options": [
    "loading、error、list.length 三个判断",
    "只用一个布尔值",
    "靠 CSS 判断",
    "不需要状态"
   ],
   "correct": 0,
   "explain": "典型写法：loading 表示请求中，error 存错误信息，list.length 判断空数据。",
   "hints": [
    {
     "t": "加载中",
     "where": "loading = true",
     "why": "请求开始时"
    },
    {
     "t": "出错",
     "where": "error = 错误信息",
     "why": "catch 里设置"
    },
    {
     "t": "空",
     "where": "list.length === 0 && !loading",
     "why": "没数据也不在加载"
    },
    {
     "t": "怎么自查",
     "where": "断网时显示错误提示",
     "why": "正常时显示列表"
    },
    {
     "t": "常见坑",
     "where": "只做加载中",
     "why": "出错时页面空白"
    }
   ],
   "terms": [
    {
     "cn": "加载态",
     "en": "loading",
     "what": "是否请求中。",
     "use": "显示骨架"
    },
    {
     "cn": "错误态",
     "en": "error",
     "what": "请求失败信息。",
     "use": "提示重试"
    },
    {
     "cn": "空态",
     "en": "empty",
     "what": "没有数据。",
     "use": "友好提示"
    }
   ],
   "topic": "请求与状态",
   "topicKey": "vue09"
  },
  {
   "id": "vue09-03",
   "group": "vue09",
   "lv": 4,
   "type": "fill",
   "title": "封装接口函数",
   "task": "把「拉待办列表」封装成一个函数 getTodos()，返回 Promise。写出关键代码。",
   "answer": [
    "async function gettodos() { const r = await fetch('https://jsonplaceholder.typicode.com/todos'); return r.json(); }",
    "export async function getTodos() { const res = await fetch(URL); if (!res.ok) throw new Error(res.status); return res.json(); }"
   ],
   "explain": "封装后组件只调用函数，不关心地址和错误处理细节。",
   "hintTip": "关键：`async function getTodos() { const r = await fetch(URL); return r.json(); }`",
   "hints": [
    {
     "t": "函数",
     "where": "async function getTodos()",
     "why": "返回 Promise"
    },
    {
     "t": "请求",
     "where": "await fetch(url)",
     "why": "等结果"
    },
    {
     "t": "返回数据",
     "where": "return r.json()",
     "why": "直接给调用方"
    },
    {
     "t": "怎么自查",
     "where": "组件里 getTodos().then(...)",
     "why": "能拿到数组"
    },
    {
     "t": "常见坑",
     "where": "忘了 async",
     "why": "await 会报错"
    }
   ],
   "terms": [
    {
     "cn": "异步函数",
     "en": "async",
     "what": "返回 Promise。",
     "use": "封装"
    },
    {
     "cn": "等待",
     "en": "await",
     "what": "等结果再继续。",
     "use": "请求"
    },
    {
     "cn": "封装",
     "en": "API 层",
     "what": "统一管理请求。",
     "use": "好维护"
    }
   ],
   "topic": "请求与状态",
   "topicKey": "vue09"
  },
  {
   "id": "vue09-04",
   "group": "vue09",
   "lv": 5,
   "type": "choice",
   "title": "Pinia 存主题色",
   "task": "用 Pinia 存一个「主题色」，多个组件都要读它，正确做法是？",
   "options": [
    "定义 store（state: themeColor），组件里 useThemeStore() 读取和修改",
    "每个组件各存一份",
    "用 localStorage 每处读一遍",
    "写在 window 全局变量"
   ],
   "correct": 0,
   "explain": "Pinia 的 store 是共享状态，改一处所有用到的地方都会更新。",
   "hints": [
    {
     "t": "定义",
     "where": "defineStore('theme', { state: () => ({ color: '#dd7a4e' }) })",
     "why": "共享状态"
    },
    {
     "t": "使用",
     "where": "const store = useThemeStore()",
     "why": "组件里调用"
    },
    {
     "t": "改",
     "where": "store.color = '#4f9d63'",
     "why": "所有组件跟着变"
    },
    {
     "t": "怎么自查",
     "where": "改一处，多个组件颜色都变",
     "why": "不用刷新"
    },
    {
     "t": "常见坑",
     "where": "每个组件各读 localStorage",
     "why": "彼此不同步"
    }
   ],
   "terms": [
    {
     "cn": "状态管理",
     "en": "Pinia",
     "what": "跨组件共享状态。",
     "use": "主题色"
    },
    {
     "cn": "仓库",
     "en": "store",
     "what": "一份共享数据。",
     "use": "useThemeStore"
    },
    {
     "cn": "响应式",
     "en": "自动更新",
     "what": "改一处全局变。",
     "use": "省心"
    }
   ],
   "topic": "请求与状态",
   "topicKey": "vue09"
  },
  {
   "id": "vue-proj",
   "group": "vue09",
   "lv": 5,
   "type": "choice",
   "title": "项目题：做一个「个人作品集」单页站",
   "task": "把 9 课学的东西串起来做一个作品集：首页自我介绍、作品列表（可筛选）、关于页、联系页，还要能加载远程数据。哪个方案最完整？",
   "options": [
    "Vue Router 做多页（首页/作品/关于/联系/404），作品数据用 fetch 拉取，加载/出错/空三种状态都处理，组件拆分（卡片、按钮），路由守卫保护未公开页",
    "一个 HTML 文件堆全部内容",
    "只用 CSS 做页面，不写 JS",
    "把所有内容写死在一个组件里"
   ],
   "correct": 0,
   "explain": "完整项目要覆盖：路由（多页）、数据（fetch）、状态（loading/error/empty）、组件化（复用）、权限（守卫）。这五样正好对应 vue01~vue09 的内容。",
   "hints": [
    {
     "t": "页面怎么分",
     "where": "路由 + 五个页面组件",
     "why": "别挤一个文件"
    },
    {
     "t": "数据从哪来",
     "where": "fetch 拉 JSON",
     "why": "别写死"
    },
    {
     "t": "异常怎么处理",
     "where": "loading/error/empty",
     "why": "界面不空白"
    },
    {
     "t": "怎么复用",
     "where": "卡片、按钮拆组件",
     "why": "props + slot"
    },
    {
     "t": "怎么自查",
     "where": "断网能看到错误提示，刷新不丢页面",
     "why": "体验完整"
    }
   ],
   "terms": [
    {
     "cn": "路由",
     "en": "Vue Router",
     "what": "多页面切换。",
     "use": "5 个页面"
    },
    {
     "cn": "请求",
     "en": "fetch",
     "what": "拉远程数据。",
     "use": "作品列表"
    },
    {
     "cn": "组件",
     "en": "component",
     "what": "可复用 UI。",
     "use": "卡片/按钮"
    },
    {
     "cn": "状态",
     "en": "loading/error",
     "what": "请求过程状态。",
     "use": "体验"
    },
    {
     "cn": "守卫",
     "en": "beforeEach",
     "what": "跳转前检查。",
     "use": "权限"
    }
   ],
   "steps": [
    "搭 Vue 项目结构：App + 5 个页面组件",
    "配路由：/、/works、/about、/contact、404 兜底",
    "首页写自我介绍（h1/p/列表），用 CSS 卡片布局",
    "作品页用 fetch 拉数据，处理 loading/error/empty",
    "拆 Card 组件（slot）和 Button 组件（props）",
    "加导航栏 router-link，当前页高亮",
    "给 /admin 之类页面加路由守卫"
   ],
   "topic": "请求与状态",
   "topicKey": "vue09"
  }
 ]
};
