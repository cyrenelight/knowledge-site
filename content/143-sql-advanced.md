# SQL 进阶查询

> 会 `SELECT *` 只是开始，**真正干活靠这些。**

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)。
:::

![窗口函数，一列算一列](../assets/img/sql.svg)

## 一、聚合与分组

```sql
SELECT class_id, COUNT(*) AS cnt, AVG(score) AS avg_score
FROM student
GROUP BY class_id
HAVING avg_score > 80
ORDER BY avg_score DESC;
```

| 子句 | 执行顺序 |
|---|---|
| FROM | 1 |
| WHERE | 2 |
| GROUP BY | 3 |
| HAVING | 4 |
| SELECT | 5 |
| ORDER BY | 6 |
| LIMIT | 7 |

::: tip 记住这个顺序
**WHERE 在分组前过滤行，HAVING 在分组后过滤组。**

聚合函数只能用在 HAVING 或 SELECT 里。
:::

## 二、窗口函数（超有用）

**要在每行显示"班级平均分"，但不想 GROUP BY 合并行。**

```sql
SELECT
  name,
  class_id,
  score,
  AVG(score) OVER (PARTITION BY class_id) AS class_avg,
  RANK() OVER (PARTITION BY class_id ORDER BY score DESC) AS rank_in_class
FROM student;
```

| 函数 | 作用 |
|---|---|
| `ROW_NUMBER()` | 连续编号 |
| `RANK()` | 并列跳号（1,1,3） |
| `DENSE_RANK()` | 并列不跳号（1,1,2） |
| `SUM() OVER` | 累计求和 |
| `LAG / LEAD` | 取上一行/下一行 |

**"每个班的前三名"用窗口函数最方便：**

```sql
SELECT * FROM (
  SELECT *, RANK() OVER (PARTITION BY class_id ORDER BY score DESC) AS r
  FROM student
) t WHERE r <= 3;
```

## 三、JOIN 的四种

```sql
-- 内连接：两边都有才出
SELECT * FROM a JOIN b ON a.id = b.a_id;

-- 左连接：a 全要，b 没有补 NULL
SELECT * FROM a LEFT JOIN b ON a.id = b.a_id;

-- 右连接
SELECT * FROM a RIGHT JOIN b ON a.id = b.a_id;

-- 全连接
SELECT * FROM a FULL JOIN b ON a.id = b.a_id;
```

::: warn LEFT JOIN 后加 WHERE 会变成 INNER
```sql
-- ❌ 把没订单的用户过滤掉了
SELECT * FROM user u LEFT JOIN orders o ON u.id = o.uid
WHERE o.status = 1;

-- ✅ 条件放 ON 里
SELECT * FROM user u LEFT JOIN orders o
  ON u.id = o.uid AND o.status = 1;
```
**这是最常见的 JOIN 坑。**
:::

## 四、子查询

```sql
-- 标量子查询
SELECT name, (SELECT COUNT(*) FROM orders WHERE uid = u.id) AS cnt
FROM user u;

-- IN
SELECT * FROM user WHERE id IN (SELECT uid FROM orders WHERE amount > 100);

-- EXISTS（通常更快）
SELECT * FROM user u WHERE EXISTS (
  SELECT 1 FROM orders o WHERE o.uid = u.id
);
```

## 五、CTE（WITH 子句）

**把复杂查询拆成几步，可读性大增。**

```sql
WITH high_score AS (
  SELECT student_id, AVG(score) AS avg_s
  FROM score GROUP BY student_id HAVING avg_s > 85
),
top_students AS (
  SELECT s.name, h.avg_s
  FROM student s JOIN high_score h ON s.id = h.student_id
)
SELECT * FROM top_students ORDER BY avg_s DESC;
```

**比嵌套子查询好读十倍。**

## 六、CASE WHEN

```sql
SELECT name,
  CASE
    WHEN score >= 90 THEN '优秀'
    WHEN score >= 60 THEN '及格'
    ELSE '不及格'
  END AS level
FROM student;
```

**还能做行列转换（透视）：**

```sql
SELECT
  SUM(CASE WHEN gender = '男' THEN 1 ELSE 0 END) AS male,
  SUM(CASE WHEN gender = '女' THEN 1 ELSE 0 END) AS female
FROM student;
```

## 七、常用函数

| 类别 | 函数 |
|---|---|
| 字符串 | `CONCAT`, `SUBSTRING`, `TRIM`, `REPLACE`, `LENGTH` |
| 日期 | `NOW()`, `DATE_FORMAT`, `DATEDIFF`, `DATE_ADD` |
| 数值 | `ROUND`, `CEIL`, `FLOOR`, `ABS` |
| 空值 | `IFNULL`, `COALESCE` |

```sql
-- 按天统计
SELECT DATE(created_at) AS day, COUNT(*) AS cnt
FROM orders
GROUP BY day;

-- 最近 7 天
SELECT * FROM orders WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY);
```

## 八、分页

```sql
-- 传统分页（深翻页很慢）
SELECT * FROM article ORDER BY id LIMIT 20 OFFSET 10000;

-- 游标分页（更快）
SELECT * FROM article WHERE id > 10000 ORDER BY id LIMIT 20;
```

::: tip 深分页为什么慢
`OFFSET 10000` 要先扫过前 1 万行再丢弃。

**数据量大时，用"上一页最后一条的 id"来翻。**
:::

## 九、慢查询怎么优化

```
1. EXPLAIN 看执行计划
2. 有没有走索引（key 列）
3. 是不是全表扫描（type = ALL）
4. rows 扫描了多少行
5. 加索引 / 改写法 / 减少数据量
```

```sql
EXPLAIN SELECT * FROM student WHERE name = '张三';
```

## 十、常见错误

| 错误 | 说明 |
|---|---|
| `SELECT *` | 用不上的字段也传，浪费 |
| `WHERE name LIKE '%张'` | 前缀通配索引失效 |
| 在索引列上做运算 | `WHERE YEAR(created) = 2026` 失效 |
| 隐式类型转换 | 字符串和数字比较 |
| 忘记 GROUP BY 非聚合列 | 结果不确定 |

## 下一步

为什么索引能让查询快几百倍：[索引原理](144-index.html)。

