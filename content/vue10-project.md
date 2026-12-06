# 第 10 课：项目实战

> 十课走完，**做出一个能给别人看的东西。**

## 这一课在整条路的哪里

```
第8课 路由
第9课 请求与状态
第10课 项目实战 ← 终点
```

## 一、做什么

**学生信息管理系统**（小一号的后台）

```
登录页
└── 主布局（侧栏 + 内容）
    ├── 学生列表（搜索 + 分页 + 删除）
    └── 学生详情
```

**功能不多，但把前面九课全用上了。**

## 二、建项目

```bash
npm create vite@latest admin -- --template vue
cd admin
npm install
npm install vue-router pinia axios
npm run dev
```

## 三、目录结构

```
src/
├── api/
│   └── student.js
├── components/
│   └── PageHeader.vue
├── layouts/
│   └── MainLayout.vue
├── router/
│   └── index.js
├── stores/
│   └── user.js
├── utils/
│   └── request.js
├── views/
│   ├── Login.vue
│   ├── StudentList.vue
│   └── StudentDetail.vue
├── App.vue
└── main.js
```

**先建文件夹，再写文件——不然会乱。**

## 四、假数据（先跑通，再接真的）

`src/api/student.js`：

```js
const MOCK = Array.from({ length: 57 }, (_, i) => ({
  id: i + 1,
  name: `学生${i + 1}`,
  age: 18 + (i % 5),
  className: `计算机${(i % 3) + 1}班`
}));

export async function getStudents({ page = 1, size = 10, keyword = "" } = {}) {
  await new Promise((r) => setTimeout(r, 300));     // 模拟网络延迟
  let data = MOCK;
  if (keyword) data = data.filter((s) => s.name.includes(keyword));
  const start = (page - 1) * size;
  return { list: data.slice(start, start + size), total: data.length };
}

export const getStudent = async (id) => MOCK.find((s) => s.id === Number(id));

export async function deleteStudent(id) {
  console.log("删除", id);
  return { code: 0 };
}
```

::: tip 先假后真
**用假数据把页面做完，再接真接口。**

这样不会被后端进度卡住，而且能先看到效果。
:::

## 五、路由与登录守卫

`src/router/index.js`：

```js
import { createRouter, createWebHistory } from "vue-router";

const routes = [
  { path: "/login", component: () => import("@/views/Login.vue") },
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    redirect: "/students",
    children: [
      { path: "students", component: () => import("@/views/StudentList.vue") },
      { path: "students/:id", component: () => import("@/views/StudentDetail.vue") }
    ]
  },
  { path: "/:pathMatch(.*)*", component: () => import("@/views/NotFound.vue") }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
});

router.beforeEach((to) => {
  const token = localStorage.getItem("token");
  if (to.path !== "/login" && !token) return "/login";
});

export default router;
```

**注意 `children` 的路径不写 `/`**——会拼在父路径后面。

## 六、列表页（这一课的重点）

```vue
<template>
  <div>
    <PageHeader title="学生列表" />

    <div class="toolbar">
      <input v-model.trim="keyword" placeholder="搜索姓名" @keyup.enter="search">
      <button @click="search">搜索</button>
    </div>

    <p v-if="loading">加载中…</p>
    <p v-else-if="list.length === 0">没有找到学生</p>

    <table v-else>
      <thead>
        <tr><th>姓名</th><th>年龄</th><th>班级</th><th>操作</th></tr>
      </thead>
      <tbody>
        <tr v-for="s in list" :key="s.id">
          <td>{{ s.name }}</td>
          <td>{{ s.age }}</td>
          <td>{{ s.className }}</td>
          <td>
            <router-link :to="`/students/${s.id}`">详情</router-link>
            <button @click="remove(s)">删除</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div class="pager">
      <button :disabled="page === 1" @click="page--; load()">上一页</button>
      <span>第 {{ page }} 页 / 共 {{ total }} 条</span>
      <button :disabled="list.length < size" @click="page++; load()">下一页</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { getStudents, deleteStudent } from "@/api/student";
import PageHeader from "@/components/PageHeader.vue";

const list = ref([]);
const total = ref(0);
const loading = ref(true);
const page = ref(1);
const size = 10;
const keyword = ref("");

async function load() {
  loading.value = true;
  try {
    const res = await getStudents({ page: page.value, size, keyword: keyword.value });
    list.value = res.list;
    total.value = res.total;
  } finally {
    loading.value = false;
  }
}

function search() {
  page.value = 1;
  load();
}

async function remove(s) {
  if (!confirm(`确定删除 ${s.name}？`)) return;
  await deleteStudent(s.id);
  load();
}

onMounted(load);
</script>
```

**这一页用到了：组件、props、v-for、v-model、事件、路由、请求、loading 状态。**

## 七、详情页（拿路由参数）

```vue
<template>
  <div>
    <PageHeader title="学生详情" />
    <p v-if="!student">加载中…</p>
    <div v-else class="card">
      <p>姓名：{{ student.name }}</p>
      <p>年龄：{{ student.age }}</p>
      <p>班级：{{ student.className }}</p>
    </div>
    <router-link to="/students">← 返回列表</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getStudent } from "@/api/student";
import PageHeader from "@/components/PageHeader.vue";

const route = useRoute();
const student = ref(null);

onMounted(async () => {
  student.value = await getStudent(route.params.id);
});
</script>
```

## 八、打包部署

```bash
npm run build
```

生成 `dist/` 文件夹。

**部署到 nginx 时别忘了：**

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

**不然刷新子页面 404。**

## 九、写进简历

```
学生信息管理系统（个人项目）
· 技术：Vue 3 + Vite + Vue Router + Pinia + axios
· 功能：登录鉴权、列表搜索分页、详情页、删除
· 做了什么：
  - 封装请求拦截器，统一注入 token 与错误提示
  - 路由懒加载 + 守卫实现权限控制
  - 列表页处理了加载/空/错误三种状态
· 地址：github.com/xxx/admin
```

**有技术点、有具体做法、有地址。**

## 十、还能加什么

| 想法 | 要学的 |
|---|---|
| 新增/编辑表单 | 表单校验（[表单与校验](125-vue-form.html)） |
| 表格组件 | Element Plus（[UI 组件库](73-ui-lib.html)） |
| 真实后端 | [后端入门](76-backend.html) |
| 部署上线 | [部署实战](79-deploy.html) |
| 性能优化 | [前端性能优化](74-performance.html) |

## 十一、课后作业

按上面的流程，**自己完整做一遍**：

1. 建项目、装依赖
2. 建目录、写假数据
3. 列表页（搜索 + 分页）
4. 详情页
5. 登录守卫
6. `npm run build` 打包成功

**卡在哪一步，就回哪一课。**

## 你毕业了

十课走完，你已经能：

```
写页面结构 → 加样式 → 写交互 → 用 Vue 组织数据
→ 拆组件 → 做多页面 → 接接口 → 完成一个项目
```

**接下来可以往深处走：**

- [组合式 API 深入](118-vue-composition.html)
- [路由深入](123-vue-router-deep.html)
- [状态管理](120-vue-state.html)
- 或者回去看 [路线图](vue00-track.html)

