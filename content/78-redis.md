# Redis 与缓存

> 数据库慢，加一层内存就快。**这是最常见的性能优化。**

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)。
:::

## 一、缓存是什么

```
不用缓存：请求 → 数据库（慢，几毫秒到几百毫秒）
用缓存：  请求 → 内存（快，几十微秒）
          ↓ 没有才查数据库
```

## 二、Redis 是什么

**一个内存数据库**，主要用来做缓存。

| 特点 | 说明 |
|---|---|
| 存内存 | 极快 |
| 键值结构 | `key → value` |
| 支持过期 | `SET key val EX 60` |
| 多种类型 | 字符串、哈希、列表、集合 |

## 三、跑一个练手

```bash
docker run -d --name redis -p 6379:6379 redis
docker exec -it redis redis-cli
```

```redis
SET name "张三"
GET name
SET code "1234" EX 300     300 秒后过期
DEL name
```

## 四、在代码里用

```js
const redis = require('redis')
const client = redis.createClient()
await client.connect()

// 读缓存
const cached = await client.get('user:1')
if (cached) return JSON.parse(cached)

// 没有就查数据库，然后写回缓存
const user = await db.getUser(1)
await client.set('user:1', JSON.stringify(user), { EX: 60 })
return user
```

## 五、缓存三大问题（面试常问）

| 问题 | 现象 | 解决 |
|---|---|---|
| **缓存穿透** | 查不存在的数据，每次都打数据库 | 缓存空值 / 布隆过滤器 |
| **缓存击穿** | 热点 key 过期瞬间，大量请求打数据库 | 加锁 / 永不过期 + 异步更新 |
| **缓存雪崩** | 大量 key 同时过期 | 过期时间加随机值 |

## 六、什么时候该缓存

| 适合 | 不适合 |
|---|---|
| 读多写少 | 写多读少 |
| 能容忍短暂不一致 | 要求强一致（如余额） |
| 查询昂贵 | 本来很快 |

::: warn 缓存不是万能的
加了缓存要处理"数据一致"的问题：

**数据库改了，缓存要跟着更新或删除。**
:::

## 七、Redis 还能干什么

| 用途 | 说明 |
|---|---|
| 会话存储 | 登录态 |
| 限流 | 计数器 |
| 排行榜 | 有序集合 |
| 消息队列 | 简化版 |
| 分布式锁 | SETNX |

## 八、安全提醒

::: danger Redis 别暴露公网
默认无密码 + 能执行命令 = **直接被人控制服务器**。

一定要：
- 只监听 127.0.0.1
- 设密码
- 云服务器配安全组
:::

## 下一步

把项目真正部署出去：[部署实战](79-deploy.html)。

