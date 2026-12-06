# NoSQL 与选型

> 不是所有数据都适合塞进 MySQL。

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)、[Redis 与缓存](78-redis.html)。
:::

## 一、NoSQL 是什么

**Not Only SQL**——不只是关系型数据库。

| 类型 | 代表 | 特点 |
|---|---|---|
| **键值** | Redis | 极快，结构简单 |
| **文档** | MongoDB | 存 JSON，灵活 |
| **列族** | HBase、Cassandra | 海量数据 |
| **图** | Neo4j | 关系网络 |
| **搜索** | Elasticsearch | 全文检索 |

## 二、关系型 vs 文档型

| | MySQL | MongoDB |
|---|---|---|
| 结构 | 表 + 行 + 列 | 集合 + 文档 |
| 模式 | **固定**（要建表） | **灵活**（随便加字段） |
| 关联 | JOIN | 内嵌 / 手动 |
| 事务 | 强 | 4.0 后支持 |
| 适合 | 结构化、强一致 | 结构多变、快速迭代 |

### 同样的数据

```sql
-- MySQL
CREATE TABLE user (id INT, name VARCHAR(50));
INSERT INTO user VALUES (1, '张三');
```

```js
// MongoDB
db.user.insertOne({ id: 1, name: '张三', tags: ['vip'], profile: { age: 18 } })
```

**Mongo 不需要预先定义结构。**

## 三、什么时候用 Mongo

**适合**：

- 数据结构经常变
- 嵌套结构多（比如商品带多规格）
- 快速原型
- 日志、评论、内容管理

**不适合**：

- 复杂关联查询（多表 JOIN）
- 强事务要求（金融）
- 需要严格约束

::: warn 别因为"灵活"就选它
灵活意味着**约束少**，也意味着**更容易写错**。

**关系型数据库的约束是保护，不是负担。**
:::

## 四、什么时候用 Redis

| 场景 | 说明 |
|---|---|
| 缓存 | 最常用 |
| 会话 | 登录态 |
| 排行榜 | 有序集合 |
| 计数器 | 阅读量、点赞 |
| 分布式锁 | SETNX |
| 限流 | 滑动窗口 |

**记住：Redis 是内存数据库，不能当唯一存储（会丢）。**

## 五、什么时候用 Elasticsearch

**全文搜索**，比如：

- 站内搜索（分词、模糊、高亮）
- 日志检索（百万级日志里找关键词）

MySQL 的 `LIKE '%关键词%'` 做不到分词和相关度排序。

## 六、选型决策表

```
数据量小（< 百万）、结构固定 → MySQL
结构经常变、嵌套多       → MongoDB
要极快读写、可容忍丢一部分 → Redis
要全文搜索                → ES
要海量写入（日志/监控）    → ES / ClickHouse
关系复杂（社交图谱）      → 图数据库
```

::: tip 大多数项目
**MySQL 做主力 + Redis 做缓存**，就够了。

其他都是按需引入。
:::

## 七、混合使用（实际架构）

```
请求 → 应用 → Redis（查缓存）
                ↓ 没有
              MySQL（查库）
                ↓
              写回缓存
```

**搜索走 ES，业务数据在 MySQL，热点在 Redis。**

## 八、MongoDB 基本操作

```js
// 插入
db.user.insertOne({ name: '张三', age: 18 })

// 查询
db.user.find({ age: { $gt: 18 } })
db.user.findOne({ name: '张三' })

// 更新
db.user.updateOne({ name: '张三' }, { $set: { age: 19 } })

// 删除
db.user.deleteOne({ name: '张三' })

// 聚合（类似 GROUP BY）
db.order.aggregate([
  { $group: { _id: '$uid', total: { $sum: '$amount' } } },
  { $sort: { total: -1 } }
])
```

## 九、MongoDB 的注意点

| 注意 | 说明 |
|---|---|
| 没有 JOIN | 要么内嵌，要么手动查两次 |
| 文档大小上限 | 16MB |
| 索引还是要建 | 和 MySQL 一样 |
| 事务有开销 | 能不用就不用 |

## 十、一句话总结

```
关系型：结构清晰、关联强 → 业务主库
文档型：结构灵活、嵌套多 → 内容类数据
键值型：极快、简单     → 缓存
搜索引擎：分词、相关度  → 搜索
```

## 下一步

服务器怎么配：[nginx 配置详解](147-nginx.html)。

