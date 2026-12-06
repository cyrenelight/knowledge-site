# 第 6 课：事件与列表进阶

> 上一课会绑事件、会渲染列表了。**这一课把它们用到位。**

## 这一课在整条路的哪里

```
第5课 模板与指令
第6课 事件与列表进阶 ← 你在这里
第7课 组件
```

## 一、事件的三层

```html
<button @click="count++">最简单</button>
<button @click="add(1)">传参数</button>
<button @click="handler">传函数引用</button>
```

```js
function handler(event) {
  console.log(event.target);   // 被点的元素
}
```

::: warn 加括号和不加括号的区别
```html
<button @click="doIt">   ✅ 点击时执行
<button @click="doIt()"> ❌ 渲染时立即执行
```

**要传参才加括号**：`@click="doIt(1)"`。
:::

## 二、拿到原生事件对象

```html
<button @click="handle($event)">点我</button>
<input @keyup="onKey($event)">
```

```js
function handle(e) {
  console.log(e.target);   // 元素
  console.log(e.key);      // 按了哪个键（键盘事件）
}
```

## 三、事件修饰符（省很多代码）

```html
<form @submit.prevent="onSubmit">     阻止表单默认提交（不刷新页面）
<a @click.stop>阻止冒泡</a>
<div @click.self>只有自己触发才响应</div>
<button @click.once>只响应一次</button>
<input @keyup.enter="search">
<input @keyup.esc="clear">
```

| 修饰符 | 作用 | 什么时候用 |
|---|---|---|
| `.prevent` | 阻止默认行为 | **表单提交、链接跳转** |
| `.stop` | 阻止冒泡 | 卡片里的按钮 |
| `.self` | 只有自己是目标才触发 | 遮罩层关闭弹窗 |
| `.once` | 只触发一次 | 引导提示 |
| `.enter` / `.esc` | 按键别名 | 搜索框回车 |
| `.trim` / `.number` | 输入修饰 | v-model 上用 |

::: tip `.prevent` 用得最多
```html
<form @submit.prevent="save">
```
**不加的话，页面会刷新，你的数据全丢。**
:::

## 四、列表的增删改

```js
const list = ref([
  { id: 1, name: "张三", done: false },
  { id: 2, name: "李四", done: true }
]);
```

```js
// 增
list.value.push({ id: 3, name: "王五", done: false });

// 删（按索引）
list.value.splice(0, 1);

// 删（按条件）
list.value = list.value.filter(item => item.id !== 2);

// 改
const item = list.value.find(i => i.id === 1);
item.done = !item.done;

// 清空
list.value = [];
```

::: warn 别用下标直接赋值删除
```js
delete list.value[0];    // ❌ 留下空洞，长度不变
list.value.splice(0, 1); // ✅
```
:::

## 五、key 再强调一次

```html
<li v-for="item in list" :key="item.id">
```

**为什么要唯一 id？**

Vue 用 key 来判断"这个元素还是不是原来那个"。

```html
<!-- 用索引 -->
<li v-for="(item, i) in list" :key="i">
```

**在列表中间插入时**，索引全变了，Vue 会以为"所有元素都换了"，于是复用错误的 DOM → **输入框内容串位**。

## 六、computed vs 方法（重要）

```js
// 方法：每次调用都重新算
function total() {
  return list.value.reduce((s, i) => s + i.price, 0);
}

// 计算属性：依赖不变就不重算
const total = computed(() => list.value.reduce((s, i) => s + i.price, 0));
```

| | 方法 | computed |
|---|---|---|
| 缓存 | ❌ 每次都算 | ✅ 依赖不变就用缓存 |
| 模板写法 | `{{ total() }}` | `{{ total }}` |
| 适合 | 有副作用、需要参数 | 由数据算出来的值 |

::: tip 判断标准
**"这个值是不是由其他数据算出来的？"** 是 → computed。

**"这个操作要不要执行一次？"** 是 → 方法。
:::

## 七、watch：数据变了要做事

```js
import { watch } from "vue";

watch(keyword, (newVal) => {
  console.log("搜索词变了：", newVal);
  // 可以在这里发请求
});
```

**computed 用于"算出一个值"，watch 用于"变化时做动作"。**

```js
// 防抖搜索
let timer;
watch(keyword, (val) => {
  clearTimeout(timer);
  timer = setTimeout(() => search(val), 300);
});
```

## 八、完整例子：待办清单（完整版）

```html
<div id="app">
  <h1>待办清单</h1>

  <form @submit.prevent="add">
    <input v-model.trim="text" placeholder="要做什么？">
    <button>添加</button>
  </form>

  <div>
    <button @click="filter = 'all'">全部</button>
    <button @click="filter = 'todo'">未完成</button>
    <button @click="filter = 'done'">已完成</button>
  </div>

  <ul>
    <li v-for="item in shown" :key="item.id">
      <input type="checkbox" v-model="item.done">
      <span :style="{ textDecoration: item.done ? 'line-through' : 'none' }">
        {{ item.text }}
      </span>
      <button @click="remove(item.id)">×</button>
    </li>
  </ul>

  <p v-if="shown.length === 0">这里什么都没有</p>
  <p>共 {{ list.length }} 项，已完成 {{ doneCount }}</p>
</div>
```

```js
const { createApp, ref, computed } = Vue;

createApp({
  setup() {
    const text = ref("");
    const list = ref([]);
    const filter = ref("all");

    function add() {
      if (!text.value) return;
      list.value.push({ id: Date.now(), text: text.value, done: false });
      text.value = "";
    }

    function remove(id) {
      list.value = list.value.filter(i => i.id !== id);
    }

    const shown = computed(() => {
      if (filter.value === "todo") return list.value.filter(i => !i.done);
      if (filter.value === "done") return list.value.filter(i => i.done);
      return list.value;
    });

    const doneCount = computed(() => list.value.filter(i => i.done).length);

    return { text, list, filter, add, remove, shown, doneCount };
  }
}).mount("#app");
```

**这一页用到了：表单修饰符、v-model、v-for、:style、computed、方法传参。**

## 九、常见错误

| 现象 | 原因 |
|---|---|
| 提交后页面刷新 | 没写 `.prevent` |
| 点了两个按钮都触发 | 事件冒泡，加 `.stop` |
| 列表删了但显示没变 | 直接改了数组长度，或没替换引用 |
| computed 不更新 | 依赖的不是响应式数据 |
| `v-for` 里的按钮传值错了 | 传了 item 对象而不是 id |

## 十、课后练习

1. 给待办加"编辑"功能（双击变输入框）
2. 加"清除已完成"
3. 用 `watch` 监听 `filter`，切换时打印一条日志
4. 把"已完成数量"从 computed 改成方法，观察性能差异（用 `console.log` 数调用次数）

## 下一课

现在所有代码都在一个文件里，**已经 300 行了。**

[第 7 课：组件 →](vue07-component.html)

