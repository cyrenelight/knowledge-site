# Vue 是什么

> 不用框架也能做网页，**但页面一复杂就撑不住了。**

## 一、原生 JS 的痛

```js
// 数据变了，手动更新页面
let count = 0
document.getElementById('num').textContent = count

button.onclick = () => {
  count++
  document.getElementById('num').textContent = count   // 又写一遍
  document.getElementById('tip').style.display = count > 5 ? 'block' : 'none'
}
```

数据有 5 个，界面有 8 处，**每次改数据都要手动同步 8 处。**

**漏一处就是 bug。**

## 二、Vue 的思路：声明式

```vue
<template>
  <p>{{ count }}</p>
  <p v-if="count > 5">超过 5 了</p>
  <button @click="count++">+1</button>
</template>

<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
```

**你只描述"界面长什么样"，数据变了 Vue 自己更新。**

| 方式 | 你写什么 |
|---|---|
| 命令式（原生） | 怎么一步步改 DOM |
| **声明式（Vue）** | 界面应该是什么样 |

## 三、响应式怎么实现的

**Vue 2**：`Object.defineProperty` 劫持每个属性。

**Vue 3**：`Proxy` 代理整个对象。

```js
const data = { count: 0 }
const proxy = new Proxy(data, {
  get(t, k) { track(t, k); return t[k] },      // 谁读了我
  set(t, k, v) { t[k] = v; trigger(t, k); return true }   // 我变了通知谁
})
```

**读的时候收集依赖，写的时候通知更新。**

::: tip 所以 Vue 3 能检测到这些
```js
obj.newKey = 1        // 新增属性 ✅（Vue2 不行）
arr[0] = 1            // 改数组下标 ✅（Vue2 不行）
delete obj.key        // 删属性 ✅
```
:::

## 四、虚拟 DOM

**问题**：数据一变就重建整个页面？太慢。

**方案**：先在内存里用 JS 对象描述结构（虚拟 DOM），比较前后差异，只更新变化的部分。

```
数据变化 → 生成新 vnode 树 → 和旧树 diff → 打补丁到真实 DOM
```

**好处**：跨平台（能渲染到别的地方）、批量更新。

## 五、单文件组件（SFC）

```vue
<template>
  <!-- 结构 -->
</template>

<script setup>
// 逻辑
</script>

<style scoped>
/* 样式，scoped 只作用于本组件 */
</style>
```

**一个文件写完一个组件，结构、逻辑、样式都在一起。**

## 六、一个完整的小例子

```vue
<template>
  <div>
    <input v-model="keyword" placeholder="搜索">
    <ul>
      <li v-for="item in filtered" :key="item.id">{{ item.name }}</li>
    </ul>
    <p v-if="!filtered.length">没有匹配项</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const keyword = ref('')
const list = ref([
  { id: 1, name: '苹果' },
  { id: 2, name: '香蕉' }
])

const filtered = computed(() =>
  list.value.filter(i => i.name.includes(keyword.value))
)
</script>
```

**5 行 JS 搞定"输入即筛选"，原生要写几十行。**

## 七、生态

| 包 | 作用 |
|---|---|
| **vue-router** | 多页面 |
| **pinia** | 状态管理 |
| **vite** | 开发服务器 + 打包 |
| **Element Plus** | 组件库 |

**Vue 只是核心，实际项目要配这几个。**

## 八、Vue 2 和 Vue 3 的区别

| 项 | Vue 2 | Vue 3 |
|---|---|---|
| 响应式 | defineProperty | **Proxy** |
| API | 选项式 | **组合式 + 选项式** |
| 性能 | 好 | 更好 |
| TypeScript | 一般 | 好 |
| 维护状态 | 已停止新特性 | **活跃** |

::: warn 新项目直接上 Vue 3
Vue 2 已于 2023 年底停止维护。

**网上很多老教程还是 Vue 2 的写法，注意区分。**
:::

## 九、什么时候不该用 Vue

| 场景 | 建议 |
|---|---|
| 一个静态展示页 | 原生 HTML/CSS 就够 |
| 只加一点交互 | 几行原生 JS |
| 极重性能（游戏） | 别用框架 |
| 需要 SEO 的营销页 | 考虑 Nuxt 或纯静态 |

**别为了用框架而用框架。**

## 延伸阅读

| 想深入 | 看这篇 |
|---|---|
| 模板语法 | [模板与响应式](13-vue-template.html) |
| 事件与列表 | [事件与列表](14-vue-event.html) |
| 组件化 | [组件](15-vue-component.html) |
| 底层原理 | [组合式 API 深入](118-vue-composition.html) |
| 完整项目 | [项目实战](126-vue-project.html) |

## 下一步

先学模板语法：[模板与响应式](13-vue-template.html)。

