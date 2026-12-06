# 第 7 课：组件

> 页面拆成积木，**每块只管自己那点事。**

## 这一课在整条路的哪里

```
第5课 模板与指令
第6课 事件与列表
第7课 组件 ← 你在这里
第8课 路由
```

## 一、为什么要拆组件

上一课的待办清单，如果再加上：

```
登录框、导航栏、卡片列表、弹窗、分页器……
```

**一个文件 800 行，改一个地方要翻半天。**

**组件 = 把页面拆成独立的小块，每块有自己的模板、逻辑、样式。**

```
页面
├── 导航栏 NavBar
├── 待办列表 TodoList
│   └── 待办项 TodoItem
└── 弹窗 Dialog
```

## 二、先切换到 Vite（必须了）

CDN 版写不了 `.vue` 文件，**组件必须上工具链**。

```bash
npm create vite@latest my-app -- --template vue
cd my-app
npm install
npm run dev
```

浏览器打开终端提示的地址（通常 `http://localhost:5173`）。

**目录结构**：

```
my-app/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js          入口
    ├── App.vue          根组件
    └── components/      放组件
```

::: tip 第一次跑不起来
① 先确认装了 Node（`node -v`）
② 必须在项目目录里跑命令
③ 端口被占用时，Vite 会自动换端口，看终端输出
:::

## 三、一个组件长什么样

`src/components/TodoItem.vue`：

```vue
<template>
  <li class="item" :class="{ done: item.done }">
    <input type="checkbox" v-model="item.done">
    <span>{{ item.text }}</span>
    <button @click="$emit('remove', item.id)">×</button>
  </li>
</template>

<script setup>
defineProps({
  item: { type: Object, required: true }
});
defineEmits(["remove"]);
</script>

<style scoped>
.item { display: flex; gap: 8px; align-items: center; padding: 6px 0; }
.done span { text-decoration: line-through; color: #999; }
</style>
```

**三个标签块：模板、脚本、样式。**

::: tip `scoped`
加了 `scoped`，样式只作用于这个组件。

**不加的话，`.item` 会影响全站所有 `.item`。**
:::

## 四、props：父传子

**父组件**：

```vue
<TodoItem :item="todo" />
```

**子组件**：

```js
const props = defineProps({
  item: { type: Object, required: true }
});
```

```js
// 用的时候
console.log(props.item.text);
```

**模板里直接用 `item`，不用写 `props.`。**

::: danger props 是只读的
```js
props.item = {};     // ❌ 警告：不要修改 prop
```

**要改就 emit 让父组件去改。**
:::

### props 的写法

```js
defineProps({
  title: String,                                  // 简写
  count: { type: Number, default: 0 },
  list: { type: Array, required: true },
  user: { type: Object, default: () => ({}) }     // 对象/数组默认值要用函数
});
```

## 五、emit：子传父

**子组件要通知父组件"发生了什么"：**

```js
const emit = defineEmits(["remove", "update"]);
emit("remove", item.id);
```

**父组件监听：**

```vue
<TodoItem :item="todo" @remove="handleRemove" />
```

```js
function handleRemove(id) {
  list.value = list.value.filter(i => i.id !== id);
}
```

::: tip 为什么不让子组件直接改
**数据只有一个来源（父组件）。**

子组件只负责"显示"和"报告事件"，这样出问题好排查。
:::

## 六、插槽：让组件更灵活

**父组件想往子组件里塞内容：**

```vue
<!-- 子组件 Dialog.vue -->
<template>
  <div class="mask">
    <div class="box">
      <slot></slot>
    </div>
  </div>
</template>
```

```vue
<!-- 父组件用 -->
<Dialog>
  <p>这里的内容会显示在 slot 的位置</p>
</Dialog>
```

**具名插槽**：

```vue
<!-- 子 -->
<header><slot name="head"></slot></header>
<main><slot></slot></main>

<!-- 父 -->
<Dialog>
  <template #head>标题</template>
  <p>正文</p>
</Dialog>
```

## 七、一个真实的拆分

**拆之前**（一个文件 200 行）：

```vue
<template>
  <div>
    <header>...30 行...</header>
    <ul>...100 行...</ul>
    <footer>...30 行...</footer>
  </div>
</template>
```

**拆之后**：

```
App.vue
├── <AppHeader />
├── <TodoList :list="list" @remove="remove" />
│   └── <TodoItem v-for="..." :item="t" @remove="..." />
└── <AppFooter :total="list.length" />
```

```vue
<!-- App.vue -->
<template>
  <AppHeader />
  <TodoList :list="list" @remove="remove" />
  <AppFooter :total="list.length" />
</template>

<script setup>
import AppHeader from "./components/AppHeader.vue";
import TodoList from "./components/TodoList.vue";
import AppFooter from "./components/AppFooter.vue";
import { ref } from "vue";

const list = ref([...]);

function remove(id) {
  list.value = list.value.filter(i => i.id !== id);
}
</script>
```

**App.vue 变成了"目录"，一眼看出页面结构。**

## 八、组件命名与组织

| 规则 | 例子 |
|---|---|
| 文件名大驼峰 | `TodoItem.vue` |
| 模板里用大驼峰或短横线 | `<TodoItem />` 或 `<todo-item />` |
| 放 `components/` | 通用组件 |
| 放 `views/` | 页面级组件 |

## 九、常见错误

| 错误 | 原因 |
|---|---|
| `Component is not defined` | 忘了 import |
| props 改了报警告 | 直接改 prop |
| 事件没反应 | emit 名字和 @ 监听名字不一致 |
| 样式影响到别处 | 没加 `scoped` |
| 数据不更新 | props 是对象但直接替换了引用 |

## 十、课后练习

1. 把上一课的待办清单拆成 `TodoItem.vue` + `TodoList.vue`
2. 做一个 `Card.vue` 组件，用插槽接收内容，在页面里用三次
3. 做一个 `Button.vue`，支持 `type` 属性（primary/danger）
4. 给 `TodoItem` 加"编辑"功能（双击变输入框，回车保存并 emit）

## 下一课

组件拆好了，但**页面之间还不能切换**。

[第 8 课：路由 →](vue08-router.html)

