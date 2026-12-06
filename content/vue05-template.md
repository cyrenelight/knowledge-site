# 第 5 课：模板与指令

> 上一课的 `v-if`、`v-for`、`@click` —— **现在把它们一个个讲清楚。**

## 这一课在整条路的哪里

```
第4课 Vue 是什么
第5课 模板与指令 ← 你在这里
第6课 事件与列表（进阶）
```

## 一、模板是什么

**模板 = 写在 HTML 里的"带占位符的页面"。**

```html
<div id="app">
  <h1>{{ title }}</h1>
</div>
```

Vue 会把 `{{ title }}` 换成真实的值，然后渲染到页面上。

**你写"长什么样"，Vue 负责"变成真的"。**

## 二、插值：`{{ }}` 里能放什么

```html
{{ name }}           变量
{{ count + 1 }}      表达式
{{ price * 0.8 }}    计算
{{ isOk ? "是" : "否" }}  三元
{{ list.length }}    属性
```

**不能放**：

```html
{{ if (x) {} }}       ❌ 不能写语句
{{ let a = 1 }}       ❌ 不能声明
```

::: warn 复杂逻辑别写模板里
```html
<!-- ❌ 太长 -->
{{ list.filter(i => i.done).map(i => i.name).join("、") }}

<!-- ✅ 用 computed -->
{{ doneNames }}
```
:::

## 三、指令：`v-` 开头的属性

**指令 = 告诉 Vue "这个元素该怎么做"。**

| 指令 | 作用 |
|---|---|
| `v-bind` | 绑定属性（可简写 `:`） |
| `v-on` | 绑定事件（可简写 `@`） |
| `v-model` | 双向绑定表单 |
| `v-if` / `v-else` | 条件渲染 |
| `v-show` | 显示隐藏 |
| `v-for` | 列表渲染 |

## 四、v-bind：让属性"跟着数据变"

**问题**：`<img src="avatar">` 里的 `avatar` 是字面量，不是变量。

```html
<img :src="avatar">
<a :href="url">链接</a>
<div :class="{ active: isActive }">卡片</div>
<button :disabled="loading">提交</button>
```

**`:` 就是 `v-bind:` 的简写。**

### class 绑定的三种写法

```html
<!-- 字符串 -->
<div :class="'card ' + (isActive ? 'active' : '')">

<!-- 对象：键是类名，值是布尔 -->
<div :class="{ card: true, active: isActive }">

<!-- 数组 -->
<div :class="['card', isActive ? 'active' : '']">
```

**对象写法最常用**——加不加某个类，一眼看出条件。

### style 绑定

```html
<div :style="{ color: textColor, fontSize: size + 'px' }">
```

::: warn 属性名要用驼峰
`font-size` → `fontSize`，`background-color` → `backgroundColor`。

**CSS 里的短横线，在 JS 对象里要改驼峰。**
:::

## 五、v-model：双向绑定

**输入框和变量，双向同步。**

```html
<input v-model="name">
<p>你输入的是：{{ name }}</p>
```

```js
const name = ref("");
```

**你打字 → `name` 变；`name` 变 → 输入框变。**

### 三种修饰符

```html
<input v-model.trim="name">      去首尾空格
<input v-model.number="age">     转成数字
<input v-model.lazy="text">      失焦才更新
```

### 不同类型

```html
<input v-model="text">                    文本框
<textarea v-model="desc"></textarea>      多行
<input type="checkbox" v-model="agree">   勾选
<select v-model="city">…</select>         下拉
```

::: danger .number 很重要
```js
const age = ref("");
// 输入 18，age 是字符串 "18"
age.value + 1     // "181"  不是 19
```

**加 `.number` 才是数字。**
:::

## 六、v-if 与 v-show

```html
<p v-if="show">会从 DOM 里删掉</p>
<p v-show="show">只是 display:none</p>
```

| | v-if | v-show |
|---|---|---|
| 原理 | 销毁/重建 | 切换 CSS |
| 初始开销 | 条件假时不渲染（省） | 总要渲染 |
| 切换开销 | 大 | 小 |
| 适合 | 很少变的条件 | 频繁切换 |

**弹窗用 `v-if`，标签页用 `v-show`。**

### 配套的 v-else

```html
<p v-if="loading">加载中…</p>
<p v-else-if="error">出错了：{{ error }}</p>
<p v-else>内容：{{ data }}</p>
```

**必须紧挨着写，中间不能插别的元素。**

## 七、v-for：列表渲染

```html
<ul>
  <li v-for="item in list" :key="item.id">{{ item.name }}</li>
</ul>

<!-- 带索引 -->
<li v-for="(item, index) in list" :key="item.id">{{ index }} - {{ item.name }}</li>

<!-- 遍历对象 -->
<li v-for="(value, key) in obj" :key="key">{{ key }}: {{ value }}</li>

<!-- 数字 -->
<span v-for="n in 5" :key="n">{{ n }}</span>
```

## 八、key 为什么必须有

**key 是 Vue 判断"这是不是同一个元素"的依据。**

```html
<!-- ❌ 用索引 -->
<li v-for="(item, i) in list" :key="i">

<!-- ✅ 用唯一 id -->
<li v-for="item in list" :key="item.id">
```

::: danger 用索引当 key 的后果
在列表中间插入或删除时，Vue 按位置复用元素。

**结果：输入框内容错位、组件状态串、动画错乱。**

**永远用唯一 id。**
:::

## 九、一个综合例子

```html
<div id="app">
  <h1>学生列表</h1>

  <input v-model.trim="keyword" placeholder="搜索姓名">
  <p>共 {{ filtered.length }} 人</p>

  <ul>
    <li v-for="s in filtered" :key="s.id"
        :class="{ pass: s.score >= 60 }">
      {{ s.name }}：{{ s.score }} 分
      <span v-if="s.score >= 90">🌟</span>
    </li>
  </ul>

  <p v-if="filtered.length === 0">没有匹配的学生</p>
</div>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
<script>
  const { createApp, ref, computed } = Vue;

  createApp({
    setup() {
      const keyword = ref("");
      const list = ref([
        { id: 1, name: "张三", score: 92 },
        { id: 2, name: "李四", score: 58 },
        { id: 3, name: "王五", score: 75 }
      ]);

      const filtered = computed(() =>
        list.value.filter(s => s.name.includes(keyword.value))
      );

      return { keyword, list, filtered };
    }
  }).mount("#app");
</script>
```

**这一页用到了：插值、v-model、v-for、v-if、:class、computed。**

## 十、指令速查

| 写法 | 简写 | 作用 |
|---|---|---|
| `v-bind:src` | `:src` | 绑定属性 |
| `v-on:click` | `@click` | 绑定事件 |
| `v-model` | — | 双向绑定 |
| `v-if` | — | 条件（销毁重建） |
| `v-show` | — | 条件（CSS 隐藏） |
| `v-for` | — | 循环 |
| `v-text` | — | 相当于 textContent |
| `v-html` | — | 渲染 HTML（**危险**） |

::: danger v-html 有安全风险
把用户输入塞进 `v-html`，等于允许别人在你页面执行代码（XSS）。

**99% 的情况用 `{{ }}` 就够。**
:::

## 十一、常见错误

| 现象 | 原因 |
|---|---|
| 属性没反应 | 忘了冒号（`:src` 不是 `src`） |
| `v-model` 不更新 | 绑的不是 ref，或没 return |
| `v-if` 和 `v-for` 同元素 | 优先级问题，用 `<template v-for>` 包一层 |
| 列表内容错位 | key 用了索引 |
| 改了对象属性没更新 | 替换整个对象，或用 `reactive` |

## 十二、课后练习

1. 做一个"成绩单"，输入框过滤姓名，不及格的标红
2. 加一个"只看及格"的复选框（用 `v-model` + `computed`）
3. 做一个"切换显示"按钮，用 `v-if` 和 `v-show` 各写一次，观察区别
4. 给列表加空状态提示

## 下一课

列表会渲染了，但**点了之后的事还没讲透**。

[第 6 课：事件与列表进阶 →](vue06-event.html)

## 速查

- [事件与列表（速查版）](14-vue-event.html)
- [模板与响应式（速查版）](13-vue-template.html)

