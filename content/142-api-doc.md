# 接口文档与测试

> 你写的接口，**别人（包括三个月后的你）要会用。**

::: tip 前置知识
先看 [HTTP API 设计](75-api.html)。
:::

## 一、接口文档要写什么

每个接口至少这些：

```
名称：获取用户列表
方法：GET
路径：/api/users
参数：page, size, keyword
返回：{ code, data: { list, total } }
错误码：401 未登录
示例：完整请求 + 响应
```

## 二、三种写文档方式

| 方式 | 特点 |
|---|---|
| **Markdown 手写** | 简单，容易过期 |
| **Swagger / OpenAPI** | 代码注解自动生成 |
| **Postman 集合** | 能直接测 |

## 三、Markdown 模板

```markdown
## 获取用户列表

`GET /api/users`

### 请求参数
| 参数 | 类型 | 必填 | 说明 |
|---|---|---|---|
| page | number | 否 | 页码，默认 1 |
| size | number | 否 | 每页数量，默认 10 |
| keyword | string | 否 | 搜索关键词 |

### 请求头
| 头 | 说明 |
|---|---|
| Authorization | Bearer {token} |

### 响应示例
```json
{
  "code": 0,
  "data": {
    "list": [{ "id": 1, "name": "张三" }],
    "total": 57
  }
}
```

### 错误码
| code | 说明 |
|---|---|
| 401 | 未登录 |
| 403 | 无权限 |
```

## 四、Swagger（自动生成）

```bash
npm install swagger-jsdoc swagger-ui-express
```

```js
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: 获取用户列表
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *     responses:
 *       200:
 *         description: 成功
 */
app.get('/api/users', listUsers)
```

访问 `/api-docs` 就能看到**可交互的文档**。

::: tip 优点
改代码时顺手改注解，**文档不容易过期**。

还能直接在上面点"Try it out"测试。
:::

## 五、Postman：测试神器

| 功能 | 用途 |
|---|---|
| Collection | 把请求分组保存 |
| Environment | 切换 baseURL / token |
| Tests | 断言（状态码、字段） |
| Pre-request | 请求前跑脚本（自动登录） |

### 自动带 token

```js
// 登录请求的 Tests 里
const res = pm.response.json()
pm.environment.set('token', res.data.token)

// 其他请求的 Headers 里
Authorization: Bearer {{token}}
```

**一次登录，全部请求自动带上。**

## 六、命令行测试

```bash
# GET
curl http://localhost:3000/api/users

# 带 token
curl -H "Authorization: Bearer xxx" http://localhost:3000/api/users

# POST JSON
curl -X POST http://localhost:3000/api/users   -H "Content-Type: application/json"   -d '{"name":"张三"}'

# 只看状态码
curl -o /dev/null -s -w "%{http_code}" http://localhost:3000/
```

## 七、调试顺序

```
1. 接口地址对不对（F12 Network 看实际请求）
2. 方法对不对（GET / POST）
3. 参数格式对不对（JSON 还是 form）
4. 请求头对不对（Content-Type、Authorization）
5. 后端有没有收到（看日志）
6. 后端报什么错（看日志 / 错误响应）
```

::: tip 用 curl 排除前端问题
如果 curl 能通、浏览器不通，**问题在前端或跨域**。

**这一招能快速定位方向。**
:::

## 八、写文档的习惯

```
□ 接口写完立刻写文档
□ 改了参数同步改文档
□ 保存示例响应（真实返回）
□ 错误码写全
```

::: warn 过期的文档比没有更糟
别人按文档调，结果对不上，浪费双倍时间。

**要么维护，要么别放。**
:::

## 下一步

SQL 写得更复杂一点：[SQL 进阶查询](143-sql-advanced.html)。

