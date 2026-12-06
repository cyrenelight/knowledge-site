# 路由：单页应用怎么"换页"

> 地址变了、页面变了，**但浏览器没有重新加载。**

## 一、传统多页 vs 单页

**多页**：

```
点链接 → 浏览器请求新页面 → 整个页面重新加载 → 白屏一下
```

**单页（SPA）**：

```
点链接 → JS 拦下来 → 换掉组件 → 只有内容区变化
```

**体验更顺，但代价是首次加载变慢、SEO 要额外处理。**

## 二、不刷新页面怎么改地址

浏览器提供两个 API：

```js
history.pushState({}, '', '/user/1')     // 改地址，不留刷新
history.replaceState({}, '', '/login')   // 替换当前记录
window.onpopstate = () => { /* 后退时触发 */ }
```

**Vue Router 就是在这些 API 上封装的。**

## 三、两种模式

```js
createWebHistory()      // /user/1     需要服务端配合
createWebHashHistory()  // /#/user/1   不需要
```

| | history | hash |
|---|---|---|
| 地址美观 | ✅ | ❌ 带 # |
| 刷新 404 | **需要配服务端** | 不会 |
| SEO | 好 | 差 |

::: warn history 模式必须配 nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```
**不配的话，刷新子页面就是 404。**
:::

## 四、路由表

```js
const routes = [
  { path: '/', component: Home },
  { path: '/user/:id', component: User },
  { path: '/:pathMatch(.*)*', component: NotFound }
]
```

**匹配是从上到下，所以 404 放最后。**

## 五、传参两种方式

### ① 路径参数（params）

```js
{ path: '/user/:id', component: User }
```

```js
router.push('/user/1')
route.params.id    // '1'
```

**刷新后还在**，适合"详情页"。

### ② 查询参数（query）

```js
router.push({ path: '/list', query: { page: 2, keyword: '张三' } })
// 地址变成 /list?page=2&keyword=张三
```

```js
route.query.page
```

**适合"筛选条件"，可分享、可回退。**

::: tip 怎么选
- 资源身份（谁）→ params
- 展示条件（怎么看）→ query
:::

## 六、跳转

```vue
<!-- 声明式 -->
<router-link to="/user/1">详情</router-link>
<router-link :to="{ name: 'user', params: { id: 1 } }">详情</router-link>
```

```js
// 编程式
router.push('/user/1')      // 留历史
router.replace('/login')    // 不留历史
router.back()               // 后退
```

## 七、导航守卫

```js
router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) return '/login'
})
```

路由标记：

```js
{ path: '/admin', component: Admin, meta: { requiresAuth: true } }
```

**这是登录校验的标准做法。**

## 八、懒加载

```js
{ path: '/about', component: () => import('@/views/About.vue') }
```

**首屏只加载首页代码**，其他页面点了才下载。

**这是单页应用最重要的性能优化之一。**

## 九、常见坑

| 现象 | 原因 |
|---|---|
| 刷新 404 | history 模式没配服务端 |
| 参数变了页面不更新 | 组件复用，没监听 `route.params` |
| 跳转后滚动位置不对 | 没配 `scrollBehavior` |
| 守卫里死循环 | 重定向到自己 |
| `router-link` 样式不对 | 类名是 `router-link-active` |

### 参数变化不更新的解法

```js
watch(() => route.params.id, (id) => {
  load(id)
}, { immediate: true })
```

## 十、一个完整例子

```js
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('@/views/Home.vue') },
    { path: '/user/:id', component: () => import('@/views/User.vue') },
    { path: '/:pathMatch(.*)*', component: () => import('@/views/404.vue') }
  ],
  scrollBehavior(to, from, saved) {
    return saved || { top: 0 }
  }
})

export default router
```

## 延伸阅读

- 深入（守卫、嵌套、权限）：[路由深入](123-vue-router-deep.html)
- 状态管理：[状态管理](120-vue-state.html)
- 项目实践：[项目实战](126-vue-project.html)

## 下一步

路由会了，学着发请求：[接口联调与跨域](72-cors.html)。

