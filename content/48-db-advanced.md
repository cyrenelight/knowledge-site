# 数据库进阶

> 会写 `SELECT` 只是开始。**索引、事务、设计**才是真正拉开差距的地方。

## 一、索引：为什么查得快

没有索引，数据库要**一行行翻**（全表扫描）。

有索引，就像书后面的索引页——**直接跳到那一页**。

```sql
CREATE INDEX idx_name ON student(name);
```

| 说法 | 解释 |
|---|---|
| 有索引 | 快速定位，代价是占空间、写变慢 |
| 没索引 | 查询慢，但插入快 |

::: warn 不是越多越好
每个索引都要在插入/更新时维护。**只给常查的字段加索引。**
:::

**什么时候该加**：

- 经常出现在 `WHERE` 里的字段
- 经常 `ORDER BY` 的字段
- 外键字段

**加在哪里不对**：

- 很少查的字段
- 值很少的字段（比如性别，只有两三个值）

## 二、事务：要么全成，要么全不成

**经典例子：转账**

```sql
START TRANSACTION;
UPDATE account SET money = money - 100 WHERE id = 1;
UPDATE account SET money = money + 100 WHERE id = 2;
COMMIT;
```

如果中间出错，`ROLLBACK` 撤销全部。

### ACID 四个特性

| 字母 | 含义 |
|---|---|
| **A** 原子性 | 要么都做，要么都不做 |
| **C** 一致性 | 从一种合法状态到另一种合法状态 |
| **I** 隔离性 | 并发事务互不干扰 |
| **D** 持久性 | 提交后永久保存 |

## 三、表设计的三个原则

### ① 尽量不存重复数据（范式）

**不好的设计：**

```
订单表
id | 用户 | 用户地址 | 商品 | 商品价格
1  | 张三 | 北京... | 苹果 | 5
2  | 张三 | 北京... | 香蕉 | 3
```

用户地址重复了两次，改起来要改多处。

**好的设计：**

```
用户表(id, name, address)
订单表(id, user_id, product_id)
商品表(id, name, price)
```

**用 id 关联，别重复存。**

### ② 主键用自增整数

```sql
id INT PRIMARY KEY AUTO_INCREMENT
```

比用字符串做主键快，而且稳定。

### ③ 加时间字段

```sql
created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

**排查问题时，时间字段能救命。**

## 四、常用的进阶查询

### 子查询

```sql
SELECT name FROM student
WHERE id IN (SELECT student_id FROM score WHERE score > 90);
```

### 分组过滤（HAVING）

```sql
SELECT student_id, AVG(score) AS avg
FROM score
GROUP BY student_id
HAVING avg > 85;
```

::: tip WHERE 和 HAVING 的区别
- `WHERE` 在**分组前**过滤行
- `HAVING` 在**分组后**过滤组

**聚合函数的结果，只能用 HAVING。**
:::

### 多表连接

```sql
-- 内连接：两边都有才显示
SELECT s.name, c.course
FROM student s
JOIN score c ON s.id = c.student_id;

-- 左连接：左边全显示，右边没有就 NULL
SELECT s.name, c.score
FROM student s
LEFT JOIN score c ON s.id = c.student_id;
```

## 五、常见坑

| 坑 | 说明 |
|---|---|
| `SELECT *` | 用不上索引，传输数据多 |
| `WHERE name LIKE '%张'` | 前面带 `%` 索引失效 |
| 隐式类型转换 | `WHERE id = '1'`（字符串）可能导致索引失效 |
| 大量 `JOIN` | 表多了会慢，考虑分步查 |
| 没加 `LIMIT` | 查几十万条会把内存打爆 |

## 六、备份与恢复

```bash
# 备份
mysqldump -u root -p 数据库名 > backup.sql

# 恢复
mysql -u root -p 数据库名 < backup.sql

# 备份所有库
mysqldump -u root -p --all-databases > all.sql
```

::: warn 备份要定期验证
「备份了但没试过恢复」= 没有备份。

**至少每季度试一次能还原。**
:::

## 七、学 SQL 的路线

```
1. 增删改查（会了）
2. WHERE / ORDER BY / LIMIT（会了）
3. JOIN（关键）
4. GROUP BY + 聚合
5. 子查询
6. 索引与 EXPLAIN
7. 事务
8. 设计表结构
```

**前五步够应付大部分作业和面试。**

## 下一步

干活用的办公技能：[Office 实用技巧](49-office.html)。

