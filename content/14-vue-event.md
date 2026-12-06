# 事件、条件与列表

::: tip 这一篇是速查
想系统学，走课程：**[Vue 第 6 课：事件与列表进阶](vue06-event.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 页面上最常写的三件事：**点了做什么、什么情况下显示、一列怎么渲染。**

## 一、事件绑定

```vue
<button @click="count++">+1</button>
<button @click="add(1)">加一</button>
<button @click="handleClick">调用方法</button>
```

`@click` 是 `v-on:click` 的简写。

| 写法 | 说明 |
|---|---|
| `@click="count++"` | 内联表达式 |
| `@click="add(1)"` | 调用方法 |
| `@click="handleClick"` | 传方法引用（事件对象自动传） |

::: warn 别写成 @click="handleClick()"
带括号会**立即执行**，而不是"点击时执行"。

要传参就写成 `@click="handleClick(1)"`，此时想拿事件对象用 `$event`。
:::

## 二、事件对象

```vue
<button @click="handle($event)">点我</button>
```

```js
function handle(e) {
  console.log(e.target)       // 被点的元素
  console.log(e.clientX)      // 坐标
}
```

## 三、事件修饰符

```vue
<form @submit.prevent="onSubmit">
<a @click.stop>不冒泡</a>
<div @click.once>只响应一次</div>
<input @keyup.enter="search">
<input @keyup.esc="clear">
```

| 修饰符 | 作用 |
|---|---|
| `.prevent` | 阻止默认行为 |
| `.stop` | 阻止冒泡 |
| `.once` | 只触发一次 |
| `.self` | 只有自己触发才响应 |
| `.enter` / `.esc` | 按键别名 |

**`.prevent` 最常用**——表单提交不刷新页面就靠它。

## 四、v-if 与 v-show

```vue
<p v-if="show">真的会从 DOM 里删掉</p>
<p v-show="show">只是 display: none</p>
```

| | v-if | v-show |
|---|---|---|
| 原理 | 销毁/重建 | 切换 CSS |
| 初始开销 | 大（条件假时不渲染） | 小（总要渲染） |
| 切换开销 | 大 | 小 |
| 适合 | 很少切换 | 频繁切换 |

::: tip 怎么选
**频繁切换用 v-show，条件很少变用 v-if。**

比如"弹窗"适合 v-if，"标签页"适合 v-show。
:::

## 五、v-for 列表渲染

```vue
<ul>
  <li v-for="item in list" :key="item.id">{{ item.name }}</li>
</ul>

<!-- 带索引 -->
<li v-for="(item, index) in list" :key="item.id">{{ index }} - {{ item.name }}</li>

<!-- 对象 -->
<li v-for="(value, key) in obj" :key="key">{{ key }}: {{ value }}</li>
```

## 六、key 为什么重要

**key 是 Vue 判断"这是不是同一个元素"的依据。**

```vue
<!-- ❌ 用索引 -->
<li v-for="(item, i) in list" :key="i">

<!-- ✅ 用唯一 id -->
<li v-for="item in list" :key="item.id">
```

::: danger 用索引当 key 的后果
在列表中间插入或删除时，Vue 会按位置复用元素。

**结果：输入框里的内容错位、动画乱、组件状态串。**

**永远用唯一 id。**
:::

## 七、列表里的事件怎么写

```vue
<li v-for="item in list" :key="item.id">
  {{ item.name }}
  <button @click="remove(item.id)">删除</button>
</li>
```

**传 item.id 而不是 item**，避免后续修改影响原数据。

## 八、常见组合：搜索 + 列表

```vue
<input v-model="keyword">
<ul>
  <li v-for="item in filtered" :key="item.id">{{ item.name }}</li>
</ul>
<p v-if="!filtered.length">没有结果</p>
```

```js
const keyword = ref('')
const filtered = computed(() =>
  list.value.filter(i => i.name.includes(keyword.value))
)
```

**"没有结果"这个空状态，很多人会忘——比空白好得多。**

## 九、常见坑

| 坑 | 说明 |
|---|---|
| `@click="fn()"` 写在 setup 顶层 | 立即执行了 |
| v-for 里用 index 当 key | 状态错位 |
| v-if 和 v-for 同元素 | v-if 优先级问题（Vue3 中 v-if 先求值） |
| 直接改数组下标 | Vue3 能检测，但 React 不行，别养成习惯 |
| 事件里改了 props | 报错，要用 emit |

## 十、一个小实验

做一个"待办清单"：

```vue
<input v-model="text" @keyup.enter="add">
<ul>
  <li v-for="t in todos" :key="t.id">
    <input type="checkbox" v-model="t.done">
    <span :style="{ textDecoration: t.done ? 'line-through' : 'none' }">{{ t.text }}</span>
    <button @click="remove(t.id)">×</button>
  </li>
</ul>
```

**这个练熟，Vue 的基本功就有了。**

## 延伸阅读

- 组件与 emit：[组件](15-vue-component.html)
- 表单与校验：[表单与校验](125-vue-form.html)

## 下一步

把页面拆成积木：[组件](15-vue-component.html)。

