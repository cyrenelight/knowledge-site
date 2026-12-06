# 路由深入

> 从"能跳转"到"跳得对、跳得快"。

::: tip 前置知识
先看 [路由与请求](16-vue-router.html)。
:::

## 一、两种路由模式

| 模式 | 地址样子 | 需要服务端配合 |
|---|---|---|
| **history** | `example.com/user/1` | **需要**（否则刷新 404） |
| **hash** | `example.com/#/user/1` | 不需要 |

```js
const router = createRouter({
  history: createWebHistory(),   // 或 createWebHashHistory()
  routes
})
```

::: warn history 模式刷新 404
因为服务器找不到 `/user/1` 这个文件。

**nginx 加 `try_files $uri $uri/ /index.html;` 解决。**
:::

## 二、路由配置的几种写法

```js
const routes = [
  { path: '/', component: Home },

  // 动态参数
  { path: '/user/:id', component: User },

  // 多个参数
  { path: '/post/:category/:id', component: Post },

  // 可选参数
  { path: '/list/:page?', component: List },

  // 嵌套
  {
    path: '/admin',
    component: AdminLayout,
    children: [
      { path: '', component: Dashboard },
      { path: 'users', component: UserManage }
    ]
  },

  // 懒加载（推荐）
  { path: '/about', component: () => import('@/views/About.vue') },

  // 404 兜底（放最后）
  { path: '/:pathMatch(.*)*', component: NotFound }
];
```

## 三、拿参数

```js
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()     // 当前路由信息
const router = useRouter()   // 跳转用

route.params.id        // /user/:id 里的 id
route.query.page       // ?page=2
route.path             // /user/1
route.name             // 路由名
```

::: tip route vs router
- `route`：**我当前在哪**（读）
- `router`：**我要去哪**（写）
:::

## 四、跳转的四种方式

```vue
<!-- 1. 声明式 -->
<router-link to="/user/1">详情</router-link>
<router-link :to="{ name: 'user', params: { id: 1 } }">详情</router-link>
<router-link :to="{ path: '/list', query: { page: 2 } }">第二页</router-link>

<!-- 2. 编程式 -->
<button @click="router.push('/user/1')">跳</button>
<button @click="router.replace('/login')">替换（不能后退）</button>
<button @click="router.back()">返回</button>
```

**`push` 会留历史，`replace` 不会。**

## 五、导航守卫

**在跳转前后做检查**（最常用于登录校验）。

```js
// 全局前置守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')          // 拦下来，去登录
  } else {
    next()                  // 放行
  }
})
```

路由上标记：

```js
{ path: '/admin', component: Admin, meta: { requiresAuth: true } }
```

| 守卫 | 时机 |
|---|---|
| `beforeEach` | 每次跳转前（最常用） |
| `beforeResolve` | 解析完组件后 |
| `afterEach` | 跳转完成后（不能改跳转） |
| `beforeEnter` | 单个路由的守卫 |

::: warn 别忘 next()
不调用 `next()`，导航会**卡住不动**。

Vue Router 4 里也可以直接 `return`（推荐写法）。
:::

## 六、组件内守卫

```js
onBeforeRouteLeave((to, from) => {
  if (hasUnsavedChanges.value) {
    return confirm('有未保存的修改，确定离开？')
  }
})
```

**适合表单页"离开前提醒"。**

## 七、滚动行为

```js
const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition   // 后退时恢复位置
    if (to.hash) return { el: to.hash }       // 锚点
    return { top: 0 }                         // 默认回顶
  }
})
```

## 八、性能：懒加载分包

```js
// 每个页面一个独立 JS 文件，按需加载
const routes = [
  { path: '/a', component: () => import('@/views/A.vue') },
  { path: '/b', component: () => import('@/views/B.vue') }
]
```

**首屏只加载首页代码**，其他页面点进去才加载。

## 九、常见坑

| 现象 | 原因 |
|---|---|
| 刷新 404 | history 模式没配服务端 |
| 参数变了页面没更新 | 没监听 `route.params` |
| 跳转后滚动位置不对 | 没配 scrollBehavior |
| 守卫里死循环 | 重定向到自己 |
| `router-link` 样式不对 | 用 `.router-link-active` 自定义 |

## 下一步

接口怎么封装：请求封装与拦截器。

