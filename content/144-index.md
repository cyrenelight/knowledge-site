# 索引原理

> 加了索引快 100 倍，**为什么？**

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)、[SQL 进阶查询](143-sql-advanced.html)。
:::

## 一、没有索引会怎样

```sql
SELECT * FROM student WHERE id = 500000;
```

**全表扫描**：从第一行读到最后一行，比较 50 万次。

**有索引**：几次磁盘读取就定位到。

## 二、B+ 树：索引的底层结构

```
            [50]
          /      \
      [20]         [80]
     /    \       /    \
  [10]  [30]   [70]  [90]
   ↓      ↓      ↓     ↓
  数据   数据   数据   数据
```

**特点**：

| 特性 | 好处 |
|---|---|
| 多叉（一个节点很多子节点） | **树很矮**（3~4 层能存千万级） |
| 叶子节点有序且相连 | **范围查询快** |
| 数据都在叶子 | 查询稳定（都要走到叶子） |

::: tip 为什么不用二叉树
100 万条数据的二叉树有 20 层，**要 20 次磁盘 IO**。

B+ 树一个节点存几百个 key，**3 层就够**。
:::

## 三、聚簇索引 vs 二级索引

**InnoDB 的主键索引就是数据本身**（聚簇索引）。

```
主键索引的叶子节点 → 整行数据
二级索引的叶子节点 → 主键值 → 再去主键索引查整行
```

**这个"再查一次"叫回表。**

## 四、覆盖索引（避免回表）

```sql
-- 有索引 idx_name_age(name, age)

SELECT name, age FROM student WHERE name = '张三';
-- 索引里就有 name 和 age → 不用回表 ✅

SELECT name, age, score FROM student WHERE name = '张三';
-- 索引里没有 score → 要回表 ❌
```

::: tip 怎么优化
把查询要用的列都放进索引（联合索引），就能避免回表。

**但索引列不能太多，否则索引本身很大。**
:::

## 五、联合索引与最左前缀

```sql
CREATE INDEX idx ON student(class_id, age, name);
```

**能用的查询**：

```sql
WHERE class_id = 1                          ✅
WHERE class_id = 1 AND age = 18             ✅
WHERE class_id = 1 AND age = 18 AND name='张' ✅
WHERE age = 18                              ❌ 缺最左
WHERE class_id = 1 AND name = '张'           ⚠️ 只用到 class_id
```

::: warn 最左前缀原则
联合索引像"电话簿按姓、名排序"。

**跳过第一列，后面就用不上。**
:::

## 六、什么时候该加索引

**该加**：

- 经常出现在 `WHERE` 的列
- 经常 `ORDER BY` 的列
- `JOIN` 的连接列
- 区分度高的列（比如手机号）

**不该加**：

- 很少查询的列
- 区分度极低的列（性别，只有 2 个值）
- 很小的表（全表扫描更快）
- 大量写入的表（索引要维护）

## 七、索引的代价

| 代价 | 说明 |
|---|---|
| 占空间 | 索引也是数据 |
| 写入变慢 | 每次 INSERT/UPDATE 都要维护 |
| 可能选错 | 优化器判断失误 |

**索引不是越多越好。**

## 八、索引失效的六种情况

```sql
-- 1. 在索引列上做运算
WHERE YEAR(created_at) = 2026      ❌
WHERE created_at >= '2026-01-01'   ✅

-- 2. 前缀模糊
WHERE name LIKE '%张'              ❌
WHERE name LIKE '张%'              ✅

-- 3. 隐式类型转换
WHERE phone = 13800138000          ❌（phone 是 varchar）
WHERE phone = '13800138000'        ✅

-- 4. OR 两边有一个没索引
WHERE a = 1 OR b = 2               ❌（b 无索引）

-- 5. 使用 NOT / != 
WHERE status != 1                  ❌（可能全表）

-- 6. 联合索引不满足最左前缀
```

## 九、EXPLAIN 怎么看

```sql
EXPLAIN SELECT * FROM student WHERE name = '张三';
```

| 字段 | 看什么 |
|---|---|
| **type** | 访问类型，**越好越快** |
| **key** | 实际用了哪个索引（NULL = 没用） |
| **rows** | 预计扫描行数 |
| **Extra** | 额外信息 |

### type 的等级（从好到坏）

```
system > const > eq_ref > ref > range > index > ALL
```

**看到 `ALL` 就是全表扫描，要优化了。**

### Extra 的关键词

| 值 | 含义 |
|---|---|
| `Using index` | **覆盖索引，很好** |
| `Using where` | 需要回表后过滤 |
| `Using filesort` | 额外排序，可能慢 |
| `Using temporary` | 用了临时表，慢 |

## 十、优化流程

```
1. 找出慢 SQL（慢查询日志）
2. EXPLAIN 看执行计划
3. 看 type / key / rows
4. 加合适索引 或 改写 SQL
5. 再 EXPLAIN 验证
```

::: tip 别盲目加索引
先看 EXPLAIN，**确定是索引问题再加**。

有时候是写法问题（比如 `LIKE '%x'`），加索引也没用。
:::

## 下一步

多个人同时改数据怎么办：[事务与隔离级别](145-transaction.html)。

