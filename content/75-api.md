# HTTP API 设计

> 接口是前后端的"合同"。**设计得烂，两边天天吵。**

## 一、先看一个烂接口

```
GET /getUserById?id=1&type=json&ver=2
POST /doLogin
GET /deleteUser?id=1        ← 用 GET 删除？！
```

**问题：**

| 问题 | 后果 |
|---|---|
| 动词当路径 | 说不清"操作什么资源" |
| 用 GET 做删除 | 会被浏览器预取、爬虫误触 |
| 返回格式不统一 | 前端每个接口都要特判 |

## 二、REST：用"资源 + 动作"

**URL 是资源（名词），方法是动作（动词）。**

```
GET    /students        查列表
GET    /students/1      查一个
POST   /students        新建
PUT    /students/1      全量更新
PATCH  /students/1      部分更新
DELETE /students/1      删除
```

| 方法 | 语义 | 幂等 |
|---|---|---|
| GET | 查询 | ✅ |
| POST | 新建 | ❌ |
| PUT | 全量更新 | ✅ |
| PATCH | 部分更新 | ❌ |
| DELETE | 删除 | ✅ |

::: tip 幂等 = 做多次结果一样
`PUT` 做十次和一次结果相同；`POST` 会创建十条。

**所以网络超时重试时，DELETE/PUT 安全，POST 要小心。**
:::

## 三、返回格式统一

```json
{
  "code": 0,
  "message": "ok",
  "data": { "id": 1, "name": "张三" }
}
```

**错误时：**

```json
{
  "code": 40001,
  "message": "用户名已存在",
  "data": null
}
```

::: warn 别用 HTTP 200 表示业务失败
有些团队全返回 200，靠 `code` 区分对错。

**可以，但 HTTP 状态码也要用对**——否则监控、CDN、网关都看不出异常。

| 场景 | 状态码 |
|---|---|
| 参数错 | 400 |
| 未登录 | 401 |
| 无权限 | 403 |
| 不存在 | 404 |
| 冲突 | 409 |
| 服务器错 | 500 |
:::

## 四、分页、筛选、排序

```
GET /students?page=1&size=20&keyword=张&sort=-created_at
```

```json
{
  "list": [...],
  "total": 128,
  "page": 1,
  "size": 20
}
```

| 参数 | 说明 |
|---|---|
| `page` | 第几页（从 1 开始） |
| `size` | 每页多少 |
| `keyword` | 搜索词 |
| `sort` | 排序字段，`-` 表示倒序 |

## 五、认证

```
POST /login  →  { "token": "eyJhbGc..." }

之后每个请求：
Authorization: Bearer eyJhbGc...
```

::: danger Token 存哪
- `localStorage`：简单，但 XSS 能偷
- `httpOnly Cookie`：JS 偷不到，但要防 CSRF

**没有绝对安全，看场景权衡。**
:::

## 六、设计和写的顺序

```
1. 先列资源（学生、班级、成绩）
2. 每个资源列操作（增删改查）
3. 定义请求参数和返回结构
4. 写进文档
5. 再写代码
```

**先设计再写，返工少一半。**

## 七、版本管理

```
/api/v1/students
```

**接口不兼容时加版本，别直接改。**

## 八、常见坑

| 坑 | 说明 |
|---|---|
| 用 GET 做删除 | 会被预取 |
| 参数太长塞 URL | 改用 POST |
| 返回全量字段 | 按需返回 |
| 没做限流 | 被人刷 |
| 错误码就一个 500 | 排查时抓瞎 |

## 九、写文档

用 Swagger 自动生成，或手写 Markdown。

**必须写：地址、方法、参数、返回示例、错误码。**

详见 [接口文档与测试](142-api-doc.html)。

## 相关

- [后端入门](76-backend.html)
- [鉴权与 JWT](140-jwt.html)
- [API 版本与兼容](192-api-version.html)

