# 第 3 课：增删改与统计

> 查是最常用的，**但数据总得改。**

## 这一课在整条路的哪里

```
第2课 查询
第3课 增删改与统计 ← 你在这里
第4课 设计表结构
```

## 一、插入：`INSERT`

```sql
INSERT INTO student (name, age, score) VALUES ('周八', 20, 77);
INSERT INTO student (name, age, score) VALUES
  ('吴九', 18, 88),
  ('郑十', 19, 63);
```

**列和值要一一对应。**

::: warn 列名别漏写
```sql
INSERT INTO student VALUES ('周八', 20, 77);   -- 按顺序全填，id 也得给
INSERT INTO student (name, age, score) VALUES (...);  -- ✅ 推荐
```
:::

## 二、更新：`UPDATE`

```sql
UPDATE student SET score = 95 WHERE name = '张三';
UPDATE student SET score = score + 5 WHERE class = '一班';
UPDATE student SET age = 19, class = '二班' WHERE id = 3;
```

::: danger 忘了 WHERE 会改全表
```sql
UPDATE student SET score = 0;          -- 所有分数清零
UPDATE student SET score = 0 WHERE id = 1;   -- 只改一条 ✅
```

**执行前先 `SELECT` 同样的 WHERE 看一眼会命中哪些行。**
:::

## 三、删除：`DELETE`

```sql
DELETE FROM student WHERE id = 5;
DELETE FROM student WHERE score < 60;
DELETE FROM student;        -- 删所有（表还在）
```

**`DELETE FROM 表` 不带 WHERE = 清空表。**

::: tip 删和清空
- `DELETE FROM student;` 逐行删，可以回滚（在事务里）
- `TRUNCATE TABLE student;` 直接清空，快，不能回滚
:::

## 四、聚合函数：统计的四个工具

| 函数 | 作用 |
|---|---|
| `COUNT(*)` | 多少行 |
| `SUM(列)` | 求和 |
| `AVG(列)` | 平均 |
| `MAX` / `MIN` | 最大/最小 |

```sql
SELECT COUNT(*) FROM student;              -- 一共几个人
SELECT AVG(score) FROM student;            -- 平均分
SELECT MAX(score), MIN(score) FROM student;
SELECT SUM(score) FROM student;
```

## 五、分组统计：`GROUP BY`

**需求**：每个班的人数和平均分。

```sql
SELECT class, COUNT(*) AS 人数, AVG(score) AS 平均分
FROM student
GROUP BY class;
```

**读作**：按 class 分组，每组算人数和平均分。

### 分组后再筛选：`HAVING`

```sql
SELECT class, AVG(score) AS avg_score
FROM student
GROUP BY class
HAVING avg_score >= 80;
```

::: warn WHERE 和 HAVING 的区别
- **`WHERE`**：分组**前**过滤行
- **`HAVING`**：分组**后**过滤组

```sql
-- 错：avg_score 是分组后算的，WHERE 里用不了
SELECT class, AVG(score) AS avg_score FROM student
WHERE avg_score > 80 GROUP BY class;

-- 对
... GROUP BY class HAVING AVG(score) > 80;
```
:::

## 六、执行顺序（重要）

```sql
SELECT class, AVG(score)
FROM student
WHERE score > 0        -- 2. 先过滤行
GROUP BY class         -- 3. 再分组
HAVING AVG(score) > 80 -- 4. 过滤组
ORDER BY AVG(score) DESC  -- 5. 再排序
LIMIT 3;               -- 6. 最后取前几
```

**记住这个顺序，就不会写错位置。**

| 顺序 | 子句 |
|---|---|
| 1 | FROM |
| 2 | WHERE |
| 3 | GROUP BY |
| 4 | HAVING |
| 5 | SELECT |
| 6 | ORDER BY |
| 7 | LIMIT |

## 七、条件判断：`CASE WHEN`

```sql
SELECT name, score,
  CASE
    WHEN score >= 90 THEN '优秀'
    WHEN score >= 60 THEN '及格'
    ELSE '不及格'
  END AS 等级
FROM student;
```

**用于把数字翻译成文字。**

## 八、常用函数

```sql
CONCAT(name, '同学')        -- 拼接
ROUND(AVG(score), 1)        -- 四舍五入
IFNULL(class, '未分班')      -- 空值替换
DATE_FORMAT(created_at, '%Y-%m-%d')  -- 格式化时间
NOW()                       -- 当前时间
```

## 九、完整例子：班级报表

```sql
SELECT
  IFNULL(class, '未分班') AS 班级,
  COUNT(*) AS 人数,
  ROUND(AVG(score), 1) AS 平均分,
  MAX(score) AS 最高,
  MIN(score) AS 最低,
  SUM(CASE WHEN score >= 60 THEN 1 ELSE 0 END) AS 及格人数
FROM student
WHERE score IS NOT NULL
GROUP BY class
HAVING 人数 >= 2
ORDER BY 平均分 DESC;
```

**这一条 SQL 就能生成一张报表。**

## 十、常见错误

| 现象 | 原因 |
|---|---|
| `UPDATE` 改全表 | 忘了 WHERE |
| `DELETE` 删光 | 忘了 WHERE |
| 分组报错 | SELECT 里出现了没在 GROUP BY 里的列 |
| `HAVING` 报错 | 用了不存在的别名 |
| 统计不准 | 有 NULL 值（COUNT(*) 和 COUNT(列) 不同） |

::: tip COUNT(*) 和 COUNT(列)
`COUNT(*)` 算所有行。

`COUNT(列)` **不算 NULL**。

**统计"有多少人有分数"，要用 `COUNT(score)`。**
:::

## 十一、课后练习

1. 把所有 60 分以下的分数加 5 分
2. 删掉姓"测试"的学生
3. 统计总人数、平均分、最高分
4. 按班级统计人数和平均分
5. 找出平均分超过 80 的班级

## 下一课

会写了，**但表该怎么设计才不乱？**

[第 4 课：设计表结构 →](db04-design.html)

