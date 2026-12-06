# 第 1 课：数据库和表是什么

> 你肯定用过 Excel。**数据库就是"更严格的 Excel"。**

## 这一课在整条路的哪里

```
第1课 数据库和表 ← 你在这里
第2课 查询
第3课 增删改
```

## 一、先看不用数据库的痛

用 Excel 存学生成绩：

```
姓名 | 班级 | 语文 | 数学
张三 | 一班 | 85   | 92
李四 | 一班 | 78   | 88
```

**刚开始没问题。但需求一来：**

| 需求 | Excel 的困境 |
|---|---|
| 两个人同时改 | 后保存的覆盖前面的 |
| 查"一班数学 90 分以上" | 手动筛，几万行要等 |
| 删了一个学生 | 别的表里还留着他的记录 |
| 程序崩了 | 写到一半，文件损坏 |
| 保证"A 扣钱 B 加钱" | 做不到 |

**数据库就是来解决这五件事的。**

## 二、数据库的三个层次

```
一个 MySQL 服务（server）
 └── 数据库 database（比如 school）
      └── 表 table（比如 student）
           ├── 列 column：id, name, class, score
           └── 行 row：一条记录
```

```
MySQL 服务  = 一栋楼
数据库      = 一个房间
表          = 一个柜子
行          = 一份档案
列          = 档案上的栏目
```

## 三、连接到 MySQL

```bash
docker exec -it mysql mysql -u root -p
```

输密码后进入：

```
mysql>
```

**看到这个提示符，说明连上了。**

```sql
SHOW DATABASES;      -- 有哪些数据库
CREATE DATABASE school;   -- 建一个
USE school;          -- 进入
SELECT DATABASE();   -- 确认在哪个库
```

::: warn SQL 语句要以分号结尾
```sql
SELECT 1        -- 没分号，MySQL 会等你继续输入
SELECT 1;       -- ✅
```

**忘了分号，提示符会变成 `->`，在等你补。**
:::

## 四、建第一张表

```sql
CREATE TABLE student (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL,
  age INT,
  score DECIMAL(5,2)
);
```

**逐行看：**

| 部分 | 意思 |
|---|---|
| `CREATE TABLE student` | 建一张叫 student 的表 |
| `id INT` | 整数列 |
| `PRIMARY KEY` | **主键**：唯一标识每一行 |
| `AUTO_INCREMENT` | 自动编号（1、2、3…） |
| `name VARCHAR(50)` | 最多 50 个字符的文字 |
| `NOT NULL` | 不能为空 |
| `score DECIMAL(5,2)` | 小数，总共 5 位，2 位小数 |

::: tip 为什么要主键
**一行数据得有个"身份证号"。**

没有主键，你就没法精确地"改第三行"——因为"第三行"会随插入删除变化。
:::

## 五、常用数据类型

| 类型 | 存什么 | 例子 |
|---|---|---|
| `INT` | 整数 | 年龄、数量 |
| `DECIMAL(m,n)` | 精确小数 | **钱**、分数 |
| `VARCHAR(n)` | 变长文字 | 姓名、地址 |
| `TEXT` | 长文本 | 文章内容 |
| `DATETIME` | 日期时间 | 创建时间 |
| `TINYINT` | 小整数 | 0/1（真假） |

::: danger 钱别用 FLOAT
`FLOAT` 有精度误差，`0.1 + 0.2` 可能不等于 `0.3`。

**金额用 `DECIMAL(10,2)`。**
:::

## 六、插入数据

```sql
INSERT INTO student (name, age, score) VALUES ('张三', 18, 92.5);
INSERT INTO student (name, age, score) VALUES ('李四', 19, 78);
```

**注意：`id` 不用写，自动生成。**

**一次插多条：**

```sql
INSERT INTO student (name, age, score) VALUES
  ('王五', 18, 85),
  ('赵六', 20, 58),
  ('钱七', 19, 95);
```

## 七、查看表

```sql
SELECT * FROM student;
```

输出：

```
+----+--------+------+-------+
| id | name   | age  | score |
+----+--------+------+-------+
|  1 | 张三   |   18 | 92.50 |
|  2 | 李四   |   19 | 78.00 |
|  3 | 王五   |   18 | 85.00 |
|  4 | 赵六   |   20 | 58.00 |
|  5 | 钱七   |   19 | 95.00 |
+----+--------+------+-------+
```

**`SELECT *` = 所有列，`FROM student` = 从这张表。**

## 八、看表结构

```sql
DESC student;        -- 看列定义
SHOW TABLES;         -- 看有哪些表
```

## 九、改表结构（了解）

```sql
ALTER TABLE student ADD COLUMN class VARCHAR(20);    -- 加列
ALTER TABLE student DROP COLUMN age;                 -- 删列
ALTER TABLE student MODIFY COLUMN name VARCHAR(100); -- 改类型
```

::: warn 改结构要小心
**删列 = 那一列的数据全没。**

生产环境改表前一定先备份。
:::

## 十、删除表与数据库

```sql
DROP TABLE student;      -- 删表（数据全没）
DROP DATABASE school;    -- 删库
```

::: danger 没有回收站
`DROP` 直接删，不可恢复。

**手别抖。**
:::

## 十一、常见错误

| 报错 | 原因 |
|---|---|
| `You have an error in your SQL syntax` | 语法错（少逗号/引号/分号） |
| `Table doesn't exist` | 没 `USE` 那个库，或表名拼错 |
| `Duplicate entry '1' for key 'PRIMARY'` | 主键重复 |
| `Field 'name' doesn't have a default value` | NOT NULL 的列没给值 |
| `Data too long for column 'name'` | 超了 VARCHAR 长度 |

## 十二、课后练习

1. 建库 `school`，建表 `student`（id/name/age/score）
2. 插入 5 条数据
3. `SELECT *` 看看
4. 加一列 `class VARCHAR(20)`
5. 故意插一个超长名字，看报错

## 下一课

数据进去了，**怎么按条件找出来？**

[第 2 课：查询 →](db02-query.html)

