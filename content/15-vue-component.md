# 组件

::: tip 这一篇是速查
想系统学，走课程：**[Vue 第 7 课：组件](vue07-component.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 组件 = **可复用的界面块**。就像乐高，一个按钮、一张卡片，都能做成组件。

## 为什么要拆

一个页面写上千行，改一处要找半天。拆成组件后：

```
页面
├── 头部 Header
├── 列表 List
│   └── 每一项 Item
└── 底部 Footer
```

每个文件几十行，**谁的事谁管**。

## 定义和使用一个组件

新建 `src/components/Card.vue`：

```vue
<script setup>
defineProps({
  title: String,
  desc: String
})
</script>

<template>
  <div class="card">
    <h3>{{ title }}</h3>
    <p>{{ desc }}</p>
  </div>
</template>
```

在 `App.vue` 里用：

```vue
<script setup>
import Card from './components/Card.vue'
</script>

<template>
  <Card title="第一张卡片" desc="这是描述" />
  <Card title="第二张卡片" desc="复用一次" />
</template>
```

**`import` 进来，直接当标签用。**

## props：父组件给子组件传值

```vue
<!-- 子组件 -->
<script setup>
const props = defineProps({
  name: String,
  age: { type: Number, default: 18 }
})
</script>

<template>
  <p>{{ name }} - {{ age }}</p>
</template>
```

```vue
<!-- 父组件 -->
<Child name="张三" :age="20" />
```

::: warn props 是只读的
子组件**不能直接改 props**。想改，要么让父组件改，要么复制一份到自己状态里。

```js
const local = ref(props.name)   // ✅ 复制一份
props.name = '李四'              // ❌ 会警告
```
:::

## emit：子组件通知父组件

```vue
<!-- 子组件 Button.vue -->
<script setup>
const emit = defineEmits(['del'])
</script>

<template>
  <button @click="emit('del')">删除</button>
</template>
```

```vue
<!-- 父组件 -->
<script setup>
function handleDel() { console.log('子组件让我删') }
</script>

<template>
  <Button @del="handleDel" />
</template>
```

**数据往下走（props），事件往上走（emit）。**

## 插槽 slot：让组件能「装东西」

```vue
<!-- Card.vue -->
<template>
  <div class="card">
    <slot>默认内容</slot>
  </div>
</template>
```

```vue
<Card>
  <p>这里放什么，卡片里就显示什么</p>
</Card>
```

## 生命周期：组件什么时候挂载 / 卸载

```js
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件出现了')
  // 最常用来：发请求拿数据
})

onUnmounted(() => {
  console.log('组件没了')
  // 最常用来：清理定时器
})
```

::: tip 什么时候发请求
**`onMounted`**——组件显示到页面上了，再去拿数据。这也是最常被问的面试题之一。
:::

## 一个判断标准

> **这段界面会不会在别处再用一次？**
> 会 → 做成组件；不会 → 先写在页面里，别过度拆分。

::: warn 新手常见错误
为了「看起来专业」把什么都拆成组件，结果一个页面十个文件、传值传得晕头转向。

**先写在一起，第二次需要复用时再拆。**
:::

## 下一步

页面多了，就要在不同页面之间跳转：[路由与请求](16-vue-router.html)。

