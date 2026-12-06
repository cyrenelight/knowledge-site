# 后端入门

> 前端管"看得见"，**后端管"数据对不对、谁有权限"。**

## 一、后端到底在干什么

用户点"查询成绩"，背后发生：

```
① 浏览器发请求：GET /api/scores?studentId=1
② 后端收到 → 校验身份（你是谁）
③ 校验权限（你能看这个成绩吗）
④ 查数据库
⑤ 组装 JSON 返回
```

**后端不做界面，它做四件事：收、验、算、存。**

## 二、最小可用的后端

**Node + Express**：

```bash
npm init -y
npm install express cors
```

```js
const express = require('express')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())

const students = [{ id: 1, name: '张三', score: 92 }]

app.get('/api/students', (req, res) => {
  res.json({ code: 0, data: students })
})

app.get('/api/students/:id', (req, res) => {
  const s = students.find(x => x.id === Number(req.params.id))
  if (!s) return res.status(404).json({ code: 404, message: '不存在' })
  res.json({ code: 0, data: s })
})

app.listen(3000, () => console.log('http://localhost:3000'))
```

```bash
node index.js
```

**访问 `http://localhost:3000/api/students` 就能看到数据。**

## 三、为什么需要分层

写在一个文件里，几百行后就会乱。

```
src/
├── routes/        路由：URL → 处理函数
├── controllers/   业务逻辑
├── models/        数据访问
├── middleware/    中间件（鉴权、日志）
└── config/        配置
```

| 层 | 只做一件事 |
|---|---|
| routes | 匹配路径 |
| controllers | 处理业务 |
| models | 读写数据库 |

**改数据库不用动业务代码，改业务不用动路由。**

## 四、接数据库

```js
const mysql = require('mysql2/promise')

const pool = mysql.createPool({
  host: 'localhost', user: 'root', password: '123456', database: 'school'
})

app.get('/api/students', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM student')
  res.json({ code: 0, data: rows })
})
```

::: danger 永远用参数化查询
```js
// ❌ 拼接 = SQL 注入
`SELECT * FROM student WHERE name = '${name}'`

// ✅ 参数化
pool.query('SELECT * FROM student WHERE name = ?', [name])
```
:::

## 五、四件必须处理的事

### ① 参数校验

**别信前端传来的任何东西。**

```js
if (!req.body.name || typeof req.body.name !== 'string') {
  return res.status(400).json({ code: 400, message: '参数错误' })
}
```

### ② 统一错误处理

```js
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ code: 500, message: '服务器错误' })
})
```

### ③ 日志

**出问题要能查：时间、接口、参数、结果。**

### ④ 鉴权

每个接口都要确认"你是谁、你能不能"。

## 六、一个接口的完整生命周期

```
请求 → CORS → 解析 body → 鉴权中间件 → 参数校验
→ 业务逻辑 → 查库 → 组装响应 → 错误处理兜底
```

**中间件按顺序执行，顺序错了就出问题**（比如鉴权放在路由后面）。

## 七、跑起来之后

| 需求 | 做法 |
|---|---|
| 后台常驻 | pm2 / systemd |
| 域名访问 | nginx 反代 |
| HTTPS | certbot |
| 多实例 | 负载均衡 |

## 八、学后端的顺序

```
1. 会写接口（GET/POST）
2. 会连数据库
3. 会做登录鉴权
4. 会处理错误和日志
5. 会部署上线
```

**前四步够写课程项目，第五步才是"能给别人用"。**

## 九、常见错误

| 现象 | 原因 |
|---|---|
| 前端跨域报错 | 没配 CORS |
| 接口 404 | 路由路径不匹配 |
| 拿到的数据是 undefined | `req.body` 没解析（缺 `express.json()`） |
| 服务器一重启就挂 | 没做进程守护 |
| 上线后接口全 502 | 后端没起 / 端口不对 |

## 相关

- [HTTP API 设计](75-api.html)
- [Express 中间件](139-express-middleware.html)
- [鉴权与 JWT](140-jwt.html)
- [部署实战](79-deploy.html)

