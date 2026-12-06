# 项目实战：从零做一个后台

> 把前面的东西串起来，**做一个能跑、能讲的项目。**

::: tip 前置知识
先看 [路由深入](123-vue-router-deep.html)、[请求封装与拦截器](124-vue-request.html)、[表单与校验](125-vue-form.html)、[状态管理](120-vue-state.html)。
:::

## 一、项目目标

**学生信息管理系统**

```
登录页
└── 主布局（侧栏 + 顶栏 + 内容区）
    ├── 首页（统计卡片）
    ├── 学生列表（搜索 + 分页 + 增删改）
    └── 学生详情
```

## 二、初始化

```bash
npm create vite@latest admin -- --template vue
cd admin
npm install
npm install vue-router pinia axios element-plus
npm run dev
```

## 三、目录结构

```
src/
├── api/            接口
│   └── student.js
├── assets/         静态资源
├── components/     通用组件
│   └── PageHeader.vue
├── composables/    组合函数
│   └── useRequest.js
├── layouts/        布局
│   └── MainLayout.vue
├── router/         路由
│   └── index.js
├── stores/         状态
│   └── user.js
├── utils/          工具
│   └── request.js
├── views/          页面
│   ├── Login.vue
│   ├── Dashboard.vue
│   ├── StudentList.vue
│   └── StudentDetail.vue
├── App.vue
└── main.js
```

## 四、入口

```js
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'

createApp(App).use(createPinia()).use(router).use(ElementPlus).mount('#app')
```

## 五、路由 + 登录守卫

```js
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/login', component: () => import('@/views/Login.vue') },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      { path: 'dashboard', component: () => import('@/views/Dashboard.vue') },
      { path: 'students', component: () => import('@/views/StudentList.vue') },
      { path: 'students/:id', component: () => import('@/views/StudentDetail.vue') }
    ]
  },
  { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFound.vue') }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  if (!to.path.startsWith('/login') && !token) return '/login'
})

export default router
```

## 六、列表页（核心）

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { getStudents, deleteStudent } from '@/api/student'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const query = ref({ page: 1, size: 10, keyword: '' })

async function load() {
  loading.value = true
  try {
    const res = await getStudents(query.value)
    list.value = res.list
    total.value = res.total
  } finally {
    loading.value = false
  }
}

async function remove(row) {
  await ElMessageBox.confirm(`确定删除 ${row.name}？`, '提示')
  await deleteStudent(row.id)
  ElMessage.success('已删除')
  load()
}

onMounted(load)
</script>

<template>
  <div class="page">
    <div class="toolbar">
      <el-input v-model="query.keyword" placeholder="搜索姓名" clearable
                @keyup.enter="load" style="width: 240px" />
      <el-button type="primary" @click="load">搜索</el-button>
    </div>

    <el-table :data="list" v-loading="loading" stripe>
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="age" label="年龄" width="80" />
      <el-table-column prop="className" label="班级" />
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <router-link :to="`/students/${row.id}`">详情</router-link>
          <el-button link type="danger" @click="remove(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="query.page"
      :page-size="query.size"
      :total="total"
      layout="prev, pager, next, total"
      @current-change="load"
    />
  </div>
</template>
```

## 七、假数据方案

没有后端也能做：

```js
// api/student.js
const MOCK = Array.from({ length: 57 }, (_, i) => ({
  id: i + 1,
  name: `学生${i + 1}`,
  age: 18 + (i % 5),
  className: `计算机${(i % 3) + 1}班`
}))

export async function getStudents({ page, size, keyword }) {
  await new Promise(r => setTimeout(r, 300))     // 模拟延迟
  let data = MOCK
  if (keyword) data = data.filter(s => s.name.includes(keyword))
  const start = (page - 1) * size
  return { list: data.slice(start, start + size), total: data.length }
}
```

::: tip 先假后真
**用假数据把页面做完**，再换真接口。

这样前端不会被后端进度卡住。
:::

## 八、部署

```bash
npm run build
```

把 `dist/` 丢给 nginx 或 Vercel。

**记得配 history 模式的 fallback。**

## 九、简历怎么写这个项目

```
学生信息管理系统（个人项目）
· 技术：Vue 3 + Vite + Pinia + Element Plus
· 内容：登录鉴权、列表分页搜索、增删改、路由懒加载
· 亮点：封装了请求拦截器（统一 token 与错误提示），
        首屏体积从 1.2MB 降到 380KB
· 地址：github.com/xxx/admin
```

**有数字、有技术点、有可访问地址。**

## 十、还可以加什么

```
□ 深色模式
□ 表格导出 Excel
□ 权限控制（不同角色不同菜单）
□ 骨架屏
□ 单元测试
```

## 下一步

回到网络：[NAT 深入](127-nat.html)。

