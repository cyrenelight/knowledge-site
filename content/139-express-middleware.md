# Express 中间件

> 后端代码的组织方式，**理解它就理解了 Express。**

::: tip 前置知识
先看 [后端入门](76-backend.html)。
:::

## 一、中间件是什么

**一个函数，在请求到达路由前（或响应发出前）做点事。**

```js
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`)
  next()      // 交给下一个
})
```

**签名固定：`(req, res, next)`。**

不调 `next()`，请求就停在这——**这是"拦截"的实现方式**。

## 二、执行顺序

```js
app.use(A)
app.use(B)
app.get('/x', C)
```

请求 `/x` 时的顺序：

```
A → B → C → 响应
```

**按注册顺序执行，`next()` 才往下走。**

::: warn 顺序很重要
```js
app.get('/user', handler)
app.use(auth)            // ❌ 太晚了，handler 已经执行
```
**鉴权中间件必须在路由之前注册。**
:::

## 三、五种范围的中间件

| 范围 | 写法 |
|---|---|
| 全局 | `app.use(fn)` |
| 路径前缀 | `app.use('/api', fn)` |
| 单个路由 | `app.get('/x', fn1, fn2, handler)` |
| 路由组 | `app.use('/admin', authMiddleware, adminRouter)` |
| 错误处理 | `app.use((err, req, res, next) => {})` |

## 四、错误处理中间件（四个参数）

```js
app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({
    code: err.code || 500,
    message: err.message || '服务器错误'
  })
})
```

::: tip 四个参数才是错误中间件
Express 靠**参数个数**识别：

- 3 个参数 = 普通中间件
- **4 个参数 = 错误处理**

少写一个 `next` 就不生效，这是经典坑。
:::

异步错误要手动捕获：

```js
// Express 4 不会自动捕获 async 里的 reject
app.get('/x', async (req, res, next) => {
  try {
    const data = await fetchData()
    res.json(data)
  } catch (e) {
    next(e)      // 必须交给错误中间件
  }
})
```

或者写个包装：

```js
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
app.get('/x', wrap(async (req, res) => {}))
```

## 五、几个实用中间件

### ① 请求日志

```js
app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    console.log(`${req.method} ${req.url} ${res.statusCode} ${Date.now() - start}ms`)
  })
  next()
})
```

或者用 `morgan`。

### ② 解析 JSON

```js
app.use(express.json())                      // application/json
app.use(express.urlencoded({ extended: true }))  // 表单
```

### ③ 跨域

```js
const cors = require('cors')
app.use(cors())                    // 全部放开（开发用）
app.use(cors({ origin: 'https://a.com' }))   // 生产限定
```

### ④ 静态文件

```js
app.use(express.static('public'))
```

## 六、自己写一个鉴权

```js
function auth(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    return res.status(401).json({ code: 401, message: '未登录' })
  }

  try {
    req.user = verifyToken(token)    // 解析出用户信息
    next()
  } catch (e) {
    res.status(401).json({ code: 401, message: 'token 无效' })
  }
}

app.get('/api/profile', auth, (req, res) => {
  res.json(req.user)
})
```

**`req.user` 就是这样在中间件之间传递的。**

## 七、限流中间件

```js
const rateLimit = require('express-rate-limit')

app.use('/api/', rateLimit({
  windowMs: 60 * 1000,   // 1 分钟
  max: 100               // 最多 100 次
}))
```

## 八、中间件的执行模型

```
请求 → 中间件1 → 中间件2 → 路由 → 响应
                     ↓
                 出错时 → 错误中间件
```

**注意：响应发出后，`next()` 后面还能执行代码。**

```js
app.use((req, res, next) => {
  next()
  console.log('写在这里的代码，在响应之后执行')
})
```

## 九、常见坑

| 坑 | 说明 |
|---|---|
| 忘了 next() | 请求挂起，浏览器一直转圈 |
| next() 后还发响应 | `Cannot set headers after they are sent` |
| 错误中间件放前面 | 捕获不到 |
| async 错误没接住 | 进程崩溃 |

## 下一步

登录鉴权怎么做：[鉴权与 JWT](140-jwt.html)。

