# 第 4 课：Vue 是什么

> 上一课的计数器，**每次改数据都要手动同步界面。**

## 这一课在整条路的哪里

```
第3课 JavaScript
第4课 Vue ← 你在这里
第5课 模板与指令
```

## 一、先看手动同步有多烦

上一课的例子，三个按钮各自改 `count`，然后都要调 `render()`。

**如果界面有 10 个地方显示这个数字呢？**

```js
count++;
document.getElementById("a").textContent = count;
document.getElementById("b").textContent = count;
document.getElementById("c").textContent = count;
// ……
```

**漏一处，就是 bug。**

## 二、Vue 的做法：不碰 DOM

```html
<div id="app">
  <p>{{ count }}</p>
  <button @click="count++">+1</button>
</div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script>
  const { createApp, ref } = Vue;
  createApp({
    setup() {
      const count = ref(0);
      return { count };
    }
  }).mount("#app");
</script>
```

**打开这个文件，点按钮，数字会变。**

**你一行 DOM 操作都没写。**

::: tip 对比一下
| | 原生 JS | Vue |
|---|---|---|
| 改数据 | `count++` | `count.value++`（模板里 `count++`） |
| 更新界面 | **手动改 DOM** | **自动** |

**这就是"数据驱动视图"。**
:::

## 三、为什么它能自动

因为 Vue 在背后做了两件事：

```
1. 记住"哪些地方用到了 count"（依赖收集）
2. count 一变，就把用到它的地方重新画一遍（派发更新）
```

**这不是魔法，是 `Proxy` + 虚拟 DOM。**

细节可以以后看 [组合式 API 深入](118-vue-composition.html)，现在只需要知道：**改数据，界面自动变。**

## 四、怎么开始写（先不装 Node）

很多人一上来就 `npm create vite`，然后被一堆配置搞晕。

**第一课就用 CDN，一个文件就能跑。**

新建 `index.html`：

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>第一个 Vue 页面</title>
</head>
<body>
  <div id="app">
    <h1>{{ message }}</h1>
    <p>当前计数：{{ count }}</p>
    <button @click="count++">点我 +1</button>
  </div>

  <!-- 引入 Vue -->
  <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>

  <script>
    const { createApp, ref } = Vue;

    createApp({
      setup() {
        const message = ref("你好，Vue");
        const count = ref(0);
        return { message, count };
      }
    }).mount("#app");
  </script>
</body>
</html>
```

**双击打开，就能看到效果。**

::: warn 要联网
CDN 是从网上加载 Vue 的。

**断网就打不开。** 想离线用，把那个 js 下载到本地。
:::

## 五、三行代码看懂结构

```js
const { createApp, ref } = Vue;   // 1. 从 Vue 里取出工具
createApp({ setup() { ... } })    // 2. 创建应用
  .mount("#app");                 // 3. 挂到页面上 id="app" 的元素
```

**`#app` 是 CSS 选择器写法，对应 `<div id="app">`。**

## 六、ref 是什么

```js
const count = ref(0);
```

**`ref` 是"会变的值"，Vue 会盯着它。**

| 在哪用 | 怎么写 |
|---|---|
| 模板里 | `{{ count }}`（自动拆包） |
| JS 里 | `count.value` |

::: warn 忘了 .value
```js
count = count + 1;        // ❌ 改的是变量，不是 ref
count.value = count.value + 1;  // ✅
```

**模板里不用 `.value`，JS 里要。**
:::

## 七、事件：@click

```html
<button @click="count++">+1</button>
<button @click="reset">归零</button>
```

```js
function reset() {
  count.value = 0;
}
```

**`@click` 是 `v-on:click` 的简写。**

| 写法 | 说明 |
|---|---|
| `@click="count++"` | 内联表达式 |
| `@click="reset"` | 方法名（不加括号） |
| `@click="reset()"` | **会立即执行**，别这样写 |

## 八、条件与列表（先看一眼）

**条件**：

```html
<p v-if="count > 5">超过 5 了</p>
```

**列表**：

```html
<ul>
  <li v-for="item in list" :key="item.id">{{ item.name }}</li>
</ul>
```

```js
const list = ref([
  { id: 1, name: "苹果" },
  { id: 2, name: "香蕉" }
]);
```

**这两句细节下一课讲，现在知道有就行。**

## 九、一个完整的小应用：待办清单

```html
<div id="app">
  <h1>待办</h1>
  <input v-model="text" placeholder="输入后回车">
  <button @click="add">添加</button>

  <ul>
    <li v-for="(item, i) in todos" :key="i">
      {{ item }}
      <button @click="remove(i)">×</button>
    </li>
  </ul>

  <p v-if="todos.length === 0">还没有待办</p>
</div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script>
  const { createApp, ref } = Vue;

  createApp({
    setup() {
      const text = ref("");
      const todos = ref([]);

      function add() {
        if (!text.value.trim()) return;
        todos.value.push(text.value);
        text.value = "";
      }

      function remove(i) {
        todos.value.splice(i, 1);
      }

      return { text, todos, add, remove };
    }
  }).mount("#app");
</script>
```

**二十行，一个能用的待办清单。**

## 十、什么时候该换成 Vite

CDN 版适合学习和单页小 demo。但：

| 问题 | 说明 |
|---|---|
| 不能写 `.vue` 文件 | 单文件组件用不了 |
| 不能装组件库 | Element Plus 要 npm |
| 不能打包部署 | 上线要构建 |

**学到第 7 课（组件）时会切到 Vite。**

## 十一、常见错误

| 现象 | 原因 |
|---|---|
| `{{ count }}` 原样显示 | 没用 `mount` / Vue 没加载 |
| `Vue is not defined` | CDN 没加载成功（断网/地址错） |
| 点了没变 | 忘了 `.value`，或 return 里没导出 |
| 页面全空白 | 挂载点 id 写错，或 setup 报错 |
| 控制台报错 `Cannot read properties` | return 里漏了变量 |

::: tip 页面空白第一步
**F12 看 Console。**

Vue 挂载失败一定会报错，红字会告诉你哪里错了。
:::

## 十二、课后练习

1. 把计数器改成"每次 +2"
2. 加一个"减一"按钮
3. 加一句 `v-if`：数字大于 10 时显示"太大了"
4. 把待办清单加上"完成"勾选（提示：用 `{ text, done }` 结构）
5. 加一个"全部清空"按钮

## 下一课

现在你只是"抄"了指令。下一课把它们**一个个讲透**。

[第 5 课：模板与指令 →](vue05-template.html)

