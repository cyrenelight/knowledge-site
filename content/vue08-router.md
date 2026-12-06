# 第 8 课：路由

> 一个项目不可能只有一页。**路由负责"去哪一页"。**

## 这一课在整条路的哪里

```
第6课 事件与列表
第7课 组件
第8课 路由 ← 你在这里
第9课 请求与状态
```

## 一、传统多页 vs 单页应用

**传统网站**：点链接 → 浏览器请求新页面 → **整页刷新**（白屏一下）。

**单页应用（SPA）**：点链接 → JS 拦下来 → **只换中间的内容**。

| | 多页 | 单页 |
|---|---|---|
| 体验 | 每次刷新 | 顺滑 |
| 首屏 | 快 | 慢（要下全部 JS） |
| SEO | 好 | 需要额外处理 |

**Vue 项目基本都是单页。**

## 二、装 vue-router

```bash
npm install vue-router@4
```

`src/router/index.js`：

```js
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", component: () => import("../views/Home.vue") },
  { path: "/about", component: () => import("../views/About.vue") },
  { path: "/:pathMatch(.*)*", component: () => import("../views/NotFound.vue") }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
```

`src/main.js`：

```js
import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";

createApp(App).use(router).mount("#app");
```

`App.vue`：

```vue
<template>
  <nav>
    <router-link to="/">首页</router-link>
    <router-link to="/about">关于</router-link>
  </nav>

  <router-view />
</template>
```

::: tip router-view 是"占位符"
**页面内容会渲染在 `<router-view />` 的位置。**

导航栏写在它外面，就不会被替换。
:::

## 三、带参数的路由

**路由表**：

```js
{ path: "/user/:id", component: () => import("../views/User.vue") }
```

**跳转**：

```vue
<router-link :to="`/user/${user.id}`">详情</router-link>

<!-- 或者用名字 -->
<router-link :to="{ name: 'user', params: { id: user.id } }">详情</router-link>
```

**接收**：

```js
import { useRoute } from "vue-router";
const route = useRoute();

console.log(route.params.id);   // 路径参数
console.log(route.query.page);  // ?page=2 这种
```

## 四、编程式跳转

```js
import { useRouter } from "vue-router";
const router = useRouter();

router.push("/about");                    // 留历史（能后退）
router.push({ path: "/list", query: { page: 2 } });
router.replace("/login");                 // 不留历史
router.back();                            // 后退
```

::: warn route 和 router 别搞混
```js
const route = useRoute();    // 我在哪（读）
const router = useRouter();  // 我要去哪（写）
```
:::

## 五、导航守卫：登录校验

**需求**：没登录的人不能进后台。

路由表里标记：

```js
{ path: "/admin", component: Admin, meta: { requiresAuth: true } }
```

`router/index.js` 里加：

```js
router.beforeEach((to) => {
  const token = localStorage.getItem("token");
  if (to.meta.requiresAuth && !token) {
    return "/login";        // 跳去登录页
  }
});
```

**每次跳转都会先过这道检查。**

::: danger 忘了 return
```js
router.beforeEach((to) => {
  if (... && !token) router.push("/login");   // ❌ 会继续跳
});
```
**直接 `return "/login"` 才会拦住。**
:::

## 六、懒加载

```js
{ path: "/about", component: () => import("../views/About.vue") }
```

**`() => import(...)` 就是懒加载**——访问这个页面时才下载它的代码。

**首页只加载首页的代码，首屏更快。**

## 七、history 模式的两个坑

### ① 打包后刷新 404

开发时正常，`npm run build` 部署后一刷新就 404。

**因为服务器找不到 `/user/1` 这个文件。**

解决（nginx）：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

### ② 想省事就用 hash 模式

```js
import { createWebHashHistory } from "vue-router";
const router = createRouter({ history: createWebHashHistory(), routes });
```

地址会变成 `/#/user/1`，但**不需要服务端配置**。

## 八、完整例子

```
src/
├── router/index.js
├── views/
│   ├── Home.vue
│   ├── About.vue
│   ├── User.vue
│   ├── Login.vue
│   └── NotFound.vue
└── App.vue
```

`router/index.js`：

```js
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/", component: () => import("../views/Home.vue") },
  { path: "/about", component: () => import("../views/About.vue") },
  { path: "/user/:id", component: () => import("../views/User.vue") },
  { path: "/login", component: () => import("../views/Login.vue") },
  {
    path: "/admin",
    component: () => import("../views/Admin.vue"),
    meta: { requiresAuth: true }
  },
  { path: "/:pathMatch(.*)*", component: () => import("../views/NotFound.vue") }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };      // 切页面回到顶部
  }
});

router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem("token")) {
    return "/login";
  }
});

export default router;
```

## 九、常见错误

| 现象 | 原因 |
|---|---|
| 页面空白 | 忘了 `<router-view />` |
| 路由不生效 | main.js 没 `.use(router)` |
| 刷新 404 | history 模式没配服务端 |
| 参数变了不更新 | 组件复用，没 `watch(route.params)` |
| 守卫死循环 | 重定向到自己 |

## 十、课后练习

1. 做一个三页的小站：首页、关于、联系
2. 加一个"用户详情"页，地址是 `/user/:id`
3. 做一个登录页，登录后把 token 存 localStorage
4. 做一个 `/admin` 页，未登录时自动跳登录页
5. 加一个 404 页

## 下一课

页面能切了，但**数据还是假的**。

[第 9 课：请求与状态 →](vue09-request.html)

## 延伸

- [路由深入](123-vue-router-deep.html)：嵌套路由、更细的守卫
- [项目实战](126-vue-project.html)：完整后台

