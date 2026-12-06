# 请求封装与拦截器

::: tip 这一篇是速查
想系统学，走课程：**[Vue 第 9 课：请求与状态](vue09-request.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 每个组件都写一遍 `axios.get`？**该封装了。**

::: tip 前置知识
先看 [路由与请求](16-vue-router.html)、[接口联调与跨域](72-cors.html)。
:::

## 一、直接用的三个问题

```js
// 每个组件里都这样写
const res = await axios.get('/api/list')
if (res.data.code === 0) { list.value = res.data.data }
```

问题：

1. **baseURL 到处写**（换域名要改几十处）
2. **错误处理重复**（每个请求都写 try/catch）
3. **token 每个请求手动加**

## 二、封装一个 request.js

```js
// utils/request.js
import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000
})

// 请求拦截器：统一加 token
service.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  error => Promise.reject(error)
)

// 响应拦截器：统一处理错误
service.interceptors.response.use(
  res => {
    const { code, message, data } = res.data
    if (code === 0) return data        // 直接返回业务数据

    if (code === 401) {
      localStorage.removeItem('token')
      location.href = '/login'
    }
    ElMessage.error(message || '请求失败')
    return Promise.reject(new Error(message))
  },
  error => {
    ElMessage.error(error.message || '网络错误')
    return Promise.reject(error)
  }
)

export default service
```

## 三、封装接口

```js
// api/user.js
import request from '@/utils/request'

export const getUserList = (params) => request.get('/users', { params })
export const getUser = (id) => request.get(`/users/${id}`)
export const createUser = (data) => request.post('/users', data)
export const updateUser = (id, data) => request.put(`/users/${id}`, data)
export const deleteUser = (id) => request.delete(`/users/${id}`)
```

组件里：

```js
import { getUserList } from '@/api/user'

const list = await getUserList({ page: 1, size: 20 })
```

::: tip 好处
- 改变 baseURL 只改一处
- 错误提示统一
- token 自动带
- 组件里只管业务
:::

## 四、loading 与错误

**方案一：每个请求自己控制**

```js
const loading = ref(false)
loading.value = true
try { list.value = await getUserList() }
finally { loading.value = false }
```

**方案二：封装成 composable**

```js
// composables/useRequest.js
import { ref } from 'vue'

export function useRequest(fn, options = {}) {
  const data = ref(options.initial || null)
  const loading = ref(false)
  const error = ref(null)

  async function run(...args) {
    loading.value = true
    error.value = null
    try {
      data.value = await fn(...args)
    } catch (e) {
      error.value = e
    } finally {
      loading.value = false
    }
  }

  if (options.immediate) run()

  return { data, loading, error, run }
}
```

用：

```js
const { data: list, loading, run } = useRequest(getUserList, { immediate: true })
```

## 五、取消重复请求

**问题**：用户狂点按钮，发了 10 个请求。

```js
const controller = new AbortController()

axios.get('/api/list', { signal: controller.signal })

// 取消
controller.abort()
```

或者用防抖：

```js
import { debounce } from 'lodash-es'
const search = debounce((kw) => fetchList(kw), 300)
```

## 六、常见坑

| 坑 | 说明 |
|---|---|
| 拦截器里 return 错了 | 返回 `res` 而不是 `res.data`，后面到处 `.data` |
| 401 无限跳转 | 登录页也走拦截器，要排除 |
| 大文件上传超时 | 单独设 timeout |
| 并发太多 | 用 `Promise.all` 但要限流 |

## 七、要不要用 fetch

| | axios | fetch |
|---|---|---|
| 拦截器 | 原生支持 | 要自己封装 |
| 兼容 | 好 | 现代浏览器 |
| 体积 | 稍大 | 零依赖 |
| 错误处理 | 自动 reject 4xx/5xx | **需要手动判断** |

::: tip fetch 不会因 4xx 报错
```js
const res = await fetch(url)
if (!res.ok) throw new Error(res.status)
```
**忘了判断 `ok` 是个常见 bug。**
:::

## 下一步

表单怎么做校验：表单与校验。

