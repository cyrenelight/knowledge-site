# 生命周期

> 组件从创建到销毁，**每个阶段都有钩子。**

::: tip 前置知识
先看 [组合式 API 深入](118-vue-composition.html)。
:::

## 一、四个主要阶段

```
创建 → 挂载 → 更新 → 卸载
      ↑        ↑
   最常见    要清理
```

## 二、常用钩子

| 钩子 | 时机 | 常见用途 |
|---|---|---|
| `onBeforeMount` | 挂载前 | 少用 |
| **`onMounted`** | DOM 已渲染 | **发请求、初始化图表** |
| `onBeforeUpdate` | 数据变了，DOM 还没更新 | 少用 |
| `onUpdated` | DOM 已更新 | 少用（容易死循环） |
| `onBeforeUnmount` | 卸载前 | 清理 |
| **`onUnmounted`** | 已卸载 | **清定时器、解绑事件** |

```vue
<script setup>
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  console.log('组件出现了')
})

onUnmounted(() => {
  console.log('组件没了')
})
</script>
```

## 三、为什么在 onMounted 里发请求

**因为那时 DOM 已经存在**：

```js
onMounted(async () => {
  const res = await axios.get('/api/list')
  list.value = res.data
})
```

::: warn 别在 setup 顶层直接发
```js
// ❌ 组件还没挂载就开始请求
const res = await axios.get('/api/list')
```

虽然能跑，但**服务端渲染（SSR）时会出问题**，也不利于错误处理。

**养成写 onMounted 的习惯。**
:::

## 四、必须清理的三样东西

**不清理 = 内存泄漏。**

### ① 定时器

```js
let timer
onMounted(() => { timer = setInterval(tick, 1000) })
onUnmounted(() => clearInterval(timer))
```

### ② 事件监听

```js
function onResize() { }
onMounted(() => window.addEventListener('resize', onResize))
onUnmounted(() => window.removeEventListener('resize', onResize))
```

### ③ WebSocket / 订阅

```js
onUnmounted(() => {
  ws.close()
})
```

::: danger 一个真实的 bug
一个页面开了定时器没清，用户来回切了 50 次 → 50 个定时器同时跑 → 页面卡死。

**这类问题排查起来非常痛苦。**
:::

## 五、父子组件的顺序

```
父 beforeCreate
父 created
父 beforeMount
  子 beforeCreate
  子 created
  子 beforeMount
  子 mounted
父 mounted
```

**子组件先挂载完，父组件才算挂载完。**

卸载时反过来：父先开始，子后结束。

## 六、keep-alive 的两个钩子

```vue
<keep-alive>
  <component :is="current" />
</keep-alive>
```

被缓存的组件不会销毁，而是"失活"：

```js
onActivated(() => {})    重新显示
onDeactivated(() => {})  被切走
```

**适合标签页切换、列表返回详情。**

## 七、常见误区

| 误区 | 说明 |
|---|---|
| 在 onUpdated 里改数据 | 会无限循环 |
| 在 onMounted 里拿不到子组件 | 要用 `ref` + `nextTick` |
| 以为 onUnmounted 一定会执行 | 页面刷新、关标签时不会 |
| 清理写在 onBeforeUnmount | 也可以，但 onUnmounted 更常见 |

## 八、一个完整例子

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const time = ref('')
const list = ref([])
let timer = null

onMounted(async () => {
  // 1. 发请求
  const res = await fetch('/api/list').then(r => r.json())
  list.value = res

  // 2. 开定时器
  timer = setInterval(() => {
    time.value = new Date().toLocaleTimeString()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(timer)   // 必须清
})
</script>
```

## 下一步

多个组件共享数据：[状态管理](120-vue-state.html)。

