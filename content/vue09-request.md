# 第 9 课：请求与状态

> 前面所有数据都是写死的。**这一课让页面能拿到真数据。**

## 这一课在整条路的哪里

```
第7课 组件
第8课 路由
第9课 请求与状态 ← 你在这里
第10课 项目实战
```

## 一、先看看"假数据"的问题

```js
const list = ref([
  { id: 1, name: "张三" },
  { id: 2, name: "李四" }
]);
```

**刷新页面就没了，改数据也不会保存。**

真实项目里，数据在服务器上——**页面要发请求去拿。**

## 二、装 axios

```bash
npm install axios
```

最简单的用法：

```js
import axios from "axios";

const res = await axios.get("/api/students");
console.log(res.data);
```

## 三、为什么不直接在组件里调

每个组件都写一遍，会有四个问题：

```js
// A 组件
const res = await axios.get("http://localhost:3000/api/list");
if (res.data.code === 0) list.value = res.data.data;

// B 组件 —— 地址又写一遍
// C 组件 —— 错误处理又写一遍
```

| 问题 | 后果 |
|---|---|
| 地址散落各处 | 换域名要改几十处 |
| token 每次手动加 | 漏一处就 401 |
| 错误处理重复 | 每个请求都写 try/catch |
| loading 状态重复 | 每个组件都写一遍 |

**所以要封装。**

## 四、封装 request.js

`src/utils/request.js`：

```js
import axios from "axios";

const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000
});

// 请求拦截器：统一带 token
request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 响应拦截器：统一处理错误
request.interceptors.response.use(
  (res) => {
    const { code, message, data } = res.data;
    if (code === 0) return data;          // 直接给业务数据

    if (code === 401) {
      localStorage.removeItem("token");
      location.href = "/login";
    }
    console.error(message);
    return Promise.reject(new Error(message));
  },
  (err) => {
    console.error("网络错误：", err.message);
    return Promise.reject(err);
  }
);

export default request;
```

## 五、再封装接口

`src/api/student.js`：

```js
import request from "@/utils/request";

export const getStudents = (params) => request.get("/students", { params });
export const getStudent = (id) => request.get(`/students/${id}`);
export const createStudent = (data) => request.post("/students", data);
export const updateStudent = (id, data) => request.put(`/students/${id}`, data);
export const deleteStudent = (id) => request.delete(`/students/${id}`);
```

**组件里只管业务：**

```js
import { getStudents } from "@/api/student";

const list = await getStudents({ page: 1 });
```

::: tip 好处
- 换地址改一处
- token 自动带
- 错误统一提示
- 组件代码干净
:::

## 六、页面的三种状态（必须处理）

**新手只写"成功"的情况，一断网就白屏。**

```vue
<template>
  <div>
    <p v-if="loading">加载中…</p>
    <p v-else-if="error">出错了：{{ error }}</p>
    <p v-else-if="list.length === 0">暂无数据</p>
    <ul v-else>
      <li v-for="s in list" :key="s.id">{{ s.name }}</li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getStudents } from "@/api/student";

const list = ref([]);
const loading = ref(true);
const error = ref("");

onMounted(async () => {
  try {
    list.value = await getStudents();
  } catch (e) {
    error.value = e.message || "请求失败";
  } finally {
    loading.value = false;
  }
});
</script>
```

::: warn 四个状态缺一不可
**加载中 / 成功 / 空 / 出错。**

少一个，用户就会看到"什么都不显示"。
:::

## 七、什么时候需要状态管理

先看问题：

```
App
├── Header（要显示用户名）
├── Sidebar（要显示用户名）
└── Content
    └── Card（要显示用户名）
```

**用户名要一层层传下去。**

| 情况 | 方案 |
|---|---|
| 一个组件用 | 组件内 `ref` |
| 父子 | props / emit |
| 隔 2~3 层 | provide / inject |
| **很多地方用** | **Pinia** |

## 八、Pinia 快速上手

```bash
npm install pinia
```

`main.js`：

```js
import { createPinia } from "pinia";
app.use(createPinia());
```

`src/stores/user.js`：

```js
import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useUserStore = defineStore("user", () => {
  const name = ref("");
  const token = ref(localStorage.getItem("token") || "");

  const isLogin = computed(() => !!token.value);

  function login(newName, newToken) {
    name.value = newName;
    token.value = newToken;
    localStorage.setItem("token", newToken);
  }

  function logout() {
    name.value = "";
    token.value = "";
    localStorage.removeItem("token");
  }

  return { name, token, isLogin, login, logout };
});
```

组件里：

```js
import { useUserStore } from "@/stores/user";
const user = useUserStore();

console.log(user.isLogin);
user.login("张三", "abc123");
```

::: tip 它就是个全局 composable
写法和你自己写的 `useXxx` 一样，只是自动是全局单例。
:::

## 九、常见错误

| 现象 | 原因 |
|---|---|
| 请求 404 | baseURL 重复（`/api` 写了两遍） |
| 每次都要登录 | token 没存 / 拦截器没加 |
| 页面一直转圈 | 忘了 `finally` 里关 loading |
| 断网白屏 | 没写 error 状态 |
| `Cannot read properties of undefined` | 数据还没到就渲染了 |
| 跨域报错 | 见 [接口联调与跨域](72-cors.html) |

## 十、课后练习

1. 把上一课的待办清单改成从接口加载（没有后端就用 [jsonplaceholder](https://jsonplaceholder.typicode.com/todos)）
2. 给列表加"加载中 / 出错 / 空"三种状态
3. 封装一个 `getTodos` 接口函数
4. 用 Pinia 存一个"主题色"，在多个组件里读它

## 下一课

**最后一课：把学到的东西拼成一个项目。**

[第 10 课：项目实战 →](vue10-project.html)

