# 事务与隔离级别

> 转账转一半断电了，**钱会不会消失？**

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)。
:::

## 一、事务是什么

**一组操作，要么全成功，要么全失败。**

```sql
START TRANSACTION;
UPDATE account SET balance = balance - 100 WHERE id = 1;
UPDATE account SET balance = balance + 100 WHERE id = 2;
COMMIT;
```

中间出错就 `ROLLBACK`。

## 二、ACID 四个特性

| 字母 | 含义 | 靠什么保证 |
|---|---|---|
| **A** 原子性 | 要么全做，要么全不做 | undo log |
| **C** 一致性 | 数据始终合法 | 约束 + 应用逻辑 |
| **I** 隔离性 | 并发互不干扰 | 锁 / MVCC |
| **D** 持久性 | 提交后不丢 | redo log |

## 三、并发会带来什么

| 问题 | 现象 |
|---|---|
| **脏读** | 读到别人未提交的数据 |
| **不可重复读** | 同一事务内两次读，结果不一样 |
| **幻读** | 同一事务内两次查，行数变多了 |

```
时间 →
A: 开始事务 → 读到 100 → 再读 → 变成 200？！（不可重复读）
B:        → 改数据 → 提交
```

## 四、四种隔离级别

| 级别 | 脏读 | 不可重复读 | 幻读 |
|---|---|---|---|
| 读未提交 Read Uncommitted | ✅ | ✅ | ✅ |
| 读已提交 Read Committed | ❌ | ✅ | ✅ |
| **可重复读 Repeatable Read** | ❌ | ❌ | ⚠️ |
| 串行化 Serializable | ❌ | ❌ | ❌ |

**MySQL 默认是"可重复读"。**

::: tip 级别越高越安全但也越慢
串行化会锁表，并发极差。

**大部分场景用默认级别就够。**
:::

## 五、MySQL 怎么做到"可重复读"

**MVCC（多版本并发控制）。**

每次修改都保留旧版本，读的时候按事务开始的时间点读对应版本。

```
事务 A 开始时 → 快照
之后别人改的数据 → 改的是新版本
A 继续读 → 还是旧版本 ✅
```

**好处**：读不加锁，读写不冲突。

## 六、锁

| 类型 | 说明 |
|---|---|
| **共享锁（S）** | 读锁，多个可共存 |
| **排他锁（X）** | 写锁，独占 |
| 表锁 | 锁整张表（快但并发差） |
| 行锁 | 锁某几行（并发好） |

```sql
-- 显式加锁
SELECT * FROM account WHERE id = 1 FOR UPDATE;   -- 排他
SELECT * FROM account WHERE id = 1 LOCK IN SHARE MODE;  -- 共享
```

::: warn 行锁可能变成表锁
如果 WHERE 条件用不上索引，**InnoDB 会锁全表**。

**加锁的查询一定要能走索引。**
:::

## 七、死锁

**A 等 B 的锁，B 等 A 的锁。**

```
事务1：锁住行1 → 想锁行2
事务2：锁住行2 → 想锁行1
→ 互相等待 → 死锁
```

数据库会检测并回滚其中一个。

**怎么减少**：

| 做法 | 说明 |
|---|---|
| 固定加锁顺序 | 大家都先锁 1 再锁 2 |
| 缩短事务 | 别在事务里做网络请求 |
| 用行锁别用表锁 | 减小冲突范围 |

## 八、事务的正确用法

```js
const conn = await pool.getConnection()
try {
  await conn.beginTransaction()

  await conn.query('UPDATE account SET balance = balance - ? WHERE id = ?', [100, 1])
  await conn.query('UPDATE account SET balance = balance + ? WHERE id = ?', [100, 2])

  await conn.commit()
} catch (e) {
  await conn.rollback()
  throw e
} finally {
  conn.release()
}
```

::: danger 事务里别做慢操作
发了邮件、调了第三方接口、等了 3 秒——**锁一直被占着**。

**先提交事务，再做这些。**
:::

## 九、分布式事务

**跨多个数据库/服务**，单个事务管不了。

| 方案 | 说明 |
|---|---|
| **两阶段提交（2PC）** | 准备 → 提交，强一致但慢 |
| **TCC** | Try-Confirm-Cancel，业务补偿 |
| **消息最终一致** | 发消息，失败了重试 |
| **Saga** | 一串本地事务 + 补偿 |

**小项目基本用不上，知道有这些就行。**

## 十、一句话总结

```
事务 = 一组操作的边界
隔离级别 = 并发时"看到多少"
MVCC = 靠版本号实现"读不加锁"
```

## 下一步

什么时候用 NoSQL：[NoSQL 与选型](146-nosql.html)。

