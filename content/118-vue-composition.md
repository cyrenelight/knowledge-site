# 组合式 API 深入

> Vue 3 的核心变化。**理解了它，组件就不难了。**

::: tip 前置知识
先看 [模板与响应式](13-vue-template.html)、[组件](15-vue-component.html)。
:::

## 一、两种写法

**选项式（Vue 2 风格）：**

```js
export default {
  data() { return { count: 0 } },
  computed: { double() { return this.count * 2 } },
  methods: { add() { this.count++ } },
  mounted() { console.log('挂载') }
}
```

**组合式（Vue 3 推荐）：**

```js
import { ref, computed, onMounted } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)
function add() { count.value++ }
onMounted(() => console.log('挂载'))
```

::: tip 为什么叫"组合"
**选项式**：同一个功能的代码被拆到 data / methods / mounted 三个地方。

**组合式**：一个功能的代码写在一起，容易抽出来复用。
:::

## 二、ref 与 reactive

```js
import { ref, reactive } from 'vue'

const count = ref(0)                       // 任意类型
const user = reactive({ name: '张三' })     // 只能是对象

count.value++          // ref 用 .value
user.name = '李四'      // reactive 直接改
```

| | ref | reactive |
|---|---|---|
| 类型 | 任意 | 只能对象/数组 |
| 脚本里 | `.value` | 直接 |
| 模板里 | 自动解包 | 直接 |
| 重新赋值 | ✅ 可以 | ❌ 会丢响应式 |
| 推荐 | **更常用** | 对象时用 |

::: warn reactive 解构会丢响应式
```js
const state = reactive({ count: 0 })
const { count } = state      // ❌ 失去响应式

// 解决：用 toRefs
const { count } = toRefs(state)
```
:::

## 三、computed：有缓存

```js
const todos = ref([...])
const doneCount = computed(() => todos.value.filter(t => t.done).length)
```

**数据没变就不重新计算**——这是它和普通函数的区别。

```js
// 普通函数：每次渲染都执行
function getDone() { return todos.value.filter(t => t.done).length }
```

::: tip 什么时候用 computed
**"由其他数据算出来的值"** —— 合计、过滤后的列表、格式化文本。

**别在 computed 里做副作用**（发请求、改数据）。
:::

## 四、watch：监听变化做事

```js
import { watch, watchEffect } from 'vue'

// 监听单个
watch(count, (newVal, oldVal) => {
  console.log(`从 ${oldVal} 变成 ${newVal}`)
})

// 监听多个
watch([count, keyword], ([c, k]) => { })

// 深度监听对象
watch(user, (u) => console.log(u), { deep: true })

// 立刻执行一次
watch(count, (v) => {}, { immediate: true })
```

**watchEffect：自动收集依赖**

```js
watchEffect(() => {
  console.log(count.value)   // 用到哪个就监听哪个
})
```

| | watch | watchEffect |
|---|---|---|
| 依赖 | 手动指定 | 自动收集 |
| 旧值 | 有 | 没有 |
| 适合 | 明确知道监听什么 | 逻辑简单 |

## 五、composable：把逻辑抽出来

**问题**：两个组件都需要"获取窗口宽度"，代码复制两遍。

**解决**：写成 `useXxx.js`。

```js
// composables/useWindowWidth.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useWindowWidth() {
  const width = ref(window.innerWidth)

  function update() { width.value = window.innerWidth }

  onMounted(() => window.addEventListener('resize', update))
  onUnmounted(() => window.removeEventListener('resize', update))

  return { width }
}
```

组件里：

```js
import { useWindowWidth } from '@/composables/useWindowWidth'
const { width } = useWindowWidth()
```

::: tip 这是组合式 API 最大的价值
**逻辑可以像函数一样复用**，不用再搞 mixin。

**命名约定：`useXxx`。**
:::

## 六、常见的几个 composable

| 名字 | 作用 |
|---|---|
| `useFetch` | 封装请求（loading/error/data） |
| `useDebounce` | 防抖 |
| `useLocalStorage` | 读写本地存储 |
| `useWindowWidth` | 响应式窗口宽度 |

**项目里 `composables/` 目录就是放这些的。**

## 七、模板里少写逻辑

```vue
<!-- ❌ 复杂表达式 -->
<p>{{ list.filter(i => i.done).map(i => i.name).join('、') }}</p>

<!-- ✅ 用 computed -->
<p>{{ doneNames }}</p>
```

**模板只负责"展示"，逻辑放 JS 里。**

## 八、script setup 的注意点

```vue
<script setup>
// 顶层定义的变量/函数，模板里直接能用
const msg = ref('hi')
function hello() { }

// 引入的组件直接用，不用注册
import MyCard from './MyCard.vue'

// 定义 props / emits
const props = defineProps({ title: String })
const emit = defineEmits(['update'])
</script>
```

::: tip 没有 this
`script setup` 里没有 `this`。

**所有东西都是变量。**
:::

## 下一步

组件什么时候"出生"和"消失"：[生命周期](119-vue-lifecycle.html)。

