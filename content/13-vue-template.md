# 模板与响应式

::: tip 这一篇是速查
想系统学，走课程：**[Vue 第 5 课：模板与指令](vue05-template.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 这一篇是 Vue 的地基。**看懂它，后面全部顺。**

## 插值：把数据放到页面上

```vue
<script setup>
import { ref } from 'vue'
const name = ref('张三')
const age = ref(18)
</script>

<template>
  <p>我叫 {{ name }}，今年 {{ age }} 岁</p>
  <p>明年 {{ age + 1 }} 岁</p>
</template>
```

**`{{ }}` 里可以放任何 JS 表达式**：加减、三元、调函数。

::: warn 不能放语句
`{{ if (x) {} }}` 是错的。`{{ }}` 里只能放**有返回值**的表达式：

```
✅ {{ age > 18 ? '成年' : '未成年' }}
❌ {{ if (age > 18) { ... } }}
```
:::

## ref：让数据「活」起来

```js
import { ref } from 'vue'
const count = ref(0)      // 定义一个响应式变量
```

**为什么要 `ref`？** 因为普通的 `let count = 0` 改了之后，Vue 不知道，界面不会更新。

::: tip 在脚本里改值
```js
count.value = 5       // ✅ 用 .value
```
但在模板里**不用** `.value`：

```
{{ count }}           <!-- ✅ 自动解包 -->
```
:::

## ref 和 reactive 的区别

| | `ref` | `reactive` |
|---|---|---|
| 存什么 | 任意类型（数字、字符串、对象） | 只能存对象 |
| 脚本里访问 | `x.value` | 直接 `x.xxx` |
| 推荐度 | **更常用** | 对象时可以用 |

::: tip 新手建议
先只用 `ref`，等熟了再看 `reactive`。**一个工具用熟，胜过两个都半懂。**
:::

## v-bind：把数据绑定到属性

```vue
<script setup>
const imgUrl = ref('https://example.com/a.png')
const id = ref('box1')
</script>

<template>
  <!-- 完整写法 -->
  <img v-bind:src="imgUrl">
  <!-- 简写（最常用） -->
  <img :src="imgUrl">
  <div :id="id">内容</div>
</template>
```

**`:属性名="表达式"`** 就是 v-bind 的简写。

| 写法 | 结果 |
|---|---|
| `src="imgUrl"` | 属性就是字符串 `imgUrl` |
| `:src="imgUrl"` | 属性是变量 `imgUrl` 的值 |

**加不加冒号，差一个世界。**

## 一个完整的小例子

```vue
<script setup>
import { ref } from 'vue'
const user = ref({ name: '张三', age: 18 })
</script>

<template>
  <div class="card">
    <h2>{{ user.name }}</h2>
    <p>年龄：{{ user.age }}</p>
    <p>状态：{{ user.age >= 18 ? '成年' : '未成年' }}</p>
  </div>
</template>

<style scoped>
.card { padding: 16px; border-radius: 12px; background: #f5f7fa; }
</style>
```

## 动手练

把上面的例子放进 `vue-study/src/App.vue`，改改名字和年龄，看页面是不是跟着变。

## 下一步

数据能显示了，接下来让它**响应用户操作**：[事件与列表](14-vue-event.html)。

