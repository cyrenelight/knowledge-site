# 状态管理

> 组件多了，**数据传来传去就乱了。** 状态管理解决这个。

::: tip 前置知识
先看 [组件](15-vue-component.html)、[组合式 API 深入](118-vue-composition.html)。
:::

## 一、问题从哪来

```
App
├── Header（要显示用户名）
├── Sidebar（要显示用户名）
└── Content
    └── Card（要显示用户名）
```

用户名要一层层传下去：**props 钻透（prop drilling）**。

三层以上就难受了。而且兄弟组件之间没法直接传。

## 二、三种方案

| 方案 | 适合 | 复杂度 |
|---|---|---|
| **provide / inject** | 少数层级、简单数据 | 低 |
| **Pinia** | 全局状态（用户、购物车、主题） | 中 |
| **事件总线** | 已不推荐（Vue 3 移除） | — |

## 三、provide / inject

**父组件提供，任意深度的后代都能拿。**

```js
// 祖先
import { provide, ref } from 'vue'
const theme = ref('light')
provide('theme', theme)
```

```js
// 后代（任意层级）
import { inject } from 'vue'
const theme = inject('theme', 'light')   // 第二个参数是默认值
```

::: warn 它不是响应式的容器
传 `ref` 进去是响应式的；传普通对象改了不会触发更新。

**要响应式就传 ref。**
:::

## 四、Pinia 入门

**Vue 官方推荐的状态管理库。**

```bash
npm install pinia
```

`main.js`：

```js
import { createPinia } from 'pinia'
app.use(createPinia())
```

### 定义一个 store

```js
// stores/user.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  // state
  const name = ref('')
  const token = ref('')

  // getters
  const isLogin = computed(() => !!token.value)

  // actions
  function login(newName, newToken) {
    name.value = newName
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function logout() {
    name.value = ''
    token.value = ''
    localStorage.removeItem('token')
  }

  return { name, token, isLogin, login, logout }
})
```

### 在组件里用

```js
import { useUserStore } from '@/stores/user'

const user = useUserStore()

console.log(user.isLogin)     // 直接用
user.login('张三', 'xxx')      // 直接调
```

::: tip 这就是组合式 API 的写法
**和写 composable 一模一样**，只是它自动是全局单例。
:::

## 五、什么时候需要全局状态

| 需要 | 不需要 |
|---|---|
| 登录用户信息 | 某个页面的列表数据 |
| 购物车 | 表单临时输入 |
| 主题 / 语言 | 弹窗开关 |
| 全局配置 | 组件内部状态 |

::: warn 别什么都往 store 里塞
状态放得越远，越难追踪来源。

**能用 props / emit 解决的，就别上 store。**
:::

## 六、持久化

刷新页面 store 就没了。常见做法：

**① 手动存取**

```js
const token = ref(localStorage.getItem('token') || '')
```

**② 用插件**

```bash
npm install pinia-plugin-persistedstate
```

```js
pinia.use(piniaPluginPersistedstate)

// store 里加
defineStore('user', () => { ... }, { persist: true })
```

## 七、常见坑

| 坑 | 说明 |
|---|---|
| 解构丢响应式 | `const { name } = store` 会丢，要用 `storeToRefs` |
| 在 store 外改 state | 直接改 `store.name` 可以，但建议走 action |
| store 循环依赖 | A 引 B，B 引 A，会报错 |

```js
import { storeToRefs } from 'pinia'
const { name, isLogin } = storeToRefs(user)   // ✅ 保留响应式
```

## 八、一个判断流程

```
这个数据几个组件用？
├─ 1 个 → 组件内 ref
├─ 父子 → props / emit
├─ 跨 2~3 层 → provide / inject
└─ 很多地方 → Pinia
```

## 九、真实项目里的 store 划分

```
stores/
├── user.js      用户信息、登录态
├── app.js       主题、语言、侧栏折叠
├── cart.js      购物车（如果是电商）
└── ...
```

**按业务域分，别一个 store 装所有。**

## 下一步

回到生活，手机怎么用得更顺：[手机使用与优化](121-phone.html)。

