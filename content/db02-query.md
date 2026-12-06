# 第 2 课：查询——把数据问出来

> 数据库的本事，**八成在"查"。**

## 这一课在整条路的哪里

```
第1课 数据库和表
第2课 查询 ← 你在这里
第3课 增删改
```

## 一、`SELECT` 的三个基本部分

```sql
SELECT 列  FROM 表  WHERE 条件;
```

```sql
SELECT name, score FROM student WHERE age >= 19;
```

**读作**：从 student 表里，找出年龄≥19 的，显示姓名和分数。

## 二、选列

```sql
SELECT * FROM student;              -- 所有列
SELECT name FROM student;           -- 只显示 name
SELECT name, score FROM student;    -- 两列
```

**列还能算：**

```sql
SELECT name, score + 5 AS bonus FROM student;
```

`AS` 是给结果起别名。

::: warn 别在生产环境用 SELECT *
它会查出不用的列，浪费传输和内存。

**明确写出你要哪几列。**
:::

## 三、条件：`WHERE`

```sql
SELECT * FROM student WHERE score >= 90;
SELECT * FROM student WHERE name = '张三';
SELECT * FROM student WHERE age >= 18 AND score >= 60;
SELECT * FROM student WHERE age = 18 OR age = 20;
```

| 运算符 | 意思 |
|---|---|
| `=` | 等于 |
| `!=` / `<>` | 不等于 |
| `>` `<` `>=` `<=` | 比较 |
| `AND` | 且 |
| `OR` | 或 |
| `NOT` | 非 |

::: warn 等于是一个等号
SQL 里 `=` 是比较（不是赋值）。

`==` 在 MySQL 里不合法。
:::

## 四、模糊查询：`LIKE`

```sql
SELECT * FROM student WHERE name LIKE '张%';     -- 以张开头
SELECT * FROM student WHERE name LIKE '%三';     -- 以三结尾
SELECT * FROM student WHERE name LIKE '%小%';    -- 包含小
SELECT * FROM student WHERE name LIKE '张_';     -- 张 + 任意一个字符
```

| 符号 | 意思 |
|---|---|
| `%` | 任意多个字符 |
| `_` | 任意一个字符 |

::: tip 前后都加 % 会慢
`LIKE '%张%'` 用不了索引。

**数据量大时尽量避免。**
:::

## 五、范围与集合

```sql
WHERE score BETWEEN 60 AND 90        -- 60 到 90（含两端）
WHERE age IN (18, 19, 20)            -- 是其中之一
WHERE age NOT IN (18)                -- 不是
WHERE class IS NULL                  -- 是空
WHERE class IS NOT NULL              -- 不是空
```

::: danger NULL 不能用 =
```sql
WHERE class = NULL        -- ❌ 永远查不到
WHERE class IS NULL       -- ✅
```
**NULL 表示"没有值"，它和任何东西比较都不相等。**
:::

## 六、排序

```sql
SELECT * FROM student ORDER BY score DESC;      -- 从高到低
SELECT * FROM student ORDER BY score ASC;       -- 从低到高（默认）
SELECT * FROM student ORDER BY age ASC, score DESC;  -- 先年龄，同岁按分数
```

## 七、限制条数

```sql
SELECT * FROM student LIMIT 3;            -- 前 3 条
SELECT * FROM student LIMIT 0, 10;        -- 从第 0 条开始取 10 条（分页）
SELECT * FROM student ORDER BY score DESC LIMIT 3;   -- 前三名
```

**`LIMIT 起始位置, 条数`** —— 分页就靠它。

## 八、去重

```sql
SELECT DISTINCT class FROM student;       -- 有哪些班级（去重）
```

## 九、实际例子

```sql
-- 分数最高的三个人
SELECT name, score FROM student ORDER BY score DESC LIMIT 3;

-- 一班里及格的人
SELECT name, score FROM student WHERE class = '一班' AND score >= 60;

-- 姓张的，按分数排序
SELECT * FROM student WHERE name LIKE '张%' ORDER BY score DESC;

-- 第 2 页（每页 5 条）
SELECT * FROM student ORDER BY id LIMIT 5, 5;
```

## 十、多表查询（先认识）

真实项目数据在很多表里：

```
student 表：id, name, class_id
class   表：id, class_name
```

**要显示"学生 + 班级名"，需要 JOIN：**

```sql
SELECT s.name, c.class_name
FROM student s
JOIN class c ON s.class_id = c.id;
```

::: tip ON 是连接条件
`s.class_id = c.id` —— 学生表里的班级 ID，对应班级表的 ID。

**第 4 课讲表设计时会再讲。**
:::

## 十一、常见错误

| 现象 | 原因 |
|---|---|
| 查不到数据 | 条件写错 / 值带了空格 |
| `Unknown column` | 列名拼错 |
| 中文查不到 | 编码问题 / 值不一致 |
| 结果顺序乱 | 没写 `ORDER BY` |
| 查得特别慢 | 没索引 / `LIKE '%x%'` |

## 十二、课后练习

1. 查出所有分数 ≥ 80 的学生
2. 找出年龄最大的那个
3. 查出姓"李"的同学
4. 按分数从高到低，取前 3 名
5. 分出"每页 2 条"，查第 2 页（`LIMIT 2, 2`）

## 下一课

会查了，**怎么改、怎么删、怎么统计？**

[第 3 课：增删改与统计 →](db03-change.html)

