# 第 4 课：设计表结构

> 能建表不等于会设计。**这一步决定了以后好不好改。**

## 这一课在整条路的哪里

```
第3课 增删改
第4课 设计表结构 ← 你在这里
第5课 用程序操作
```

## 一、先看一个坏设计

**需求**：一个简单的博客。

```sql
CREATE TABLE article (
  id INT PRIMARY KEY,
  title VARCHAR(200),
  author_name VARCHAR(50),
  author_email VARCHAR(100),
  category VARCHAR(50),
  tags VARCHAR(200)
);
```

**问题在哪？**

| 问题 | 后果 |
|---|---|
| 作者信息重复存 | 作者改邮箱，要改几十篇 |
| 分类是字符串 | 拼错一个字母就多一个分类 |
| 标签塞一个字段 | 查"带某标签的文章"要 `LIKE` |
| 没办法约束 | 可以存不存在的分类 |

## 二、正确的做法：拆表

```
user     （用户）
article  （文章）
category （分类）
tag      （标签）
article_tag（文章-标签 的对应关系）
```

**每个"东西"一张表，用 id 关联。**

## 三、三类关系

### ① 一对多

**一个分类有多篇文章，一篇文章只属于一个分类。**

```sql
CREATE TABLE category (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE article (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  category_id INT,
  FOREIGN KEY (category_id) REFERENCES category(id)
);
```

**`category_id` 存分类的 id，这就是"外键"。**

### ② 多对多

**一篇文章有多个标签，一个标签属于多篇文章。**

**不能在一方加字段**（一篇文章存多个标签 id，没法存）。

**要用中间表：**

```sql
CREATE TABLE tag (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE article_tag (
  article_id INT,
  tag_id INT,
  PRIMARY KEY (article_id, tag_id),
  FOREIGN KEY (article_id) REFERENCES article(id),
  FOREIGN KEY (tag_id) REFERENCES tag(id)
);
```

**一行表示"某文章有某标签"。**

### ③ 一对一

**用户和用户详情**（信息太多，拆开）：

```sql
CREATE TABLE user_profile (
  user_id INT PRIMARY KEY,
  bio TEXT,
  avatar VARCHAR(200),
  FOREIGN KEY (user_id) REFERENCES user(id)
);
```

**用同一个 id，就是一对一。**

## 四、外键在管什么

```sql
FOREIGN KEY (category_id) REFERENCES category(id)
```

| 作用 | 说明 |
|---|---|
| 保证存在 | 不能写一个不存在的分类 id |
| 防止误删 | 分类下还有文章时，删分类会被拒绝 |
| 自动校验 | 插入时检查 |

::: warn 外键的代价
有些公司为了性能不建物理外键，靠代码保证。

**学习阶段建议加，能帮你理解关系。**
:::

## 五、设计的四个原则

### ① 不存重复数据

**作者信息放 user 表，文章只存 `user_id`。**

### ② 用 id 关联，不存名字

```sql
-- ❌
article (author_name, category_name)
-- ✅
article (user_id, category_id)
```

**名字会变，id 不会。**

### ③ 加时间字段

```sql
created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

**排查问题时，时间能救命。**

### ④ 该约束就约束

| 约束 | 用在哪 |
|---|---|
| `PRIMARY KEY` | 每张表都要有 |
| `NOT NULL` | 必须有值的列 |
| `UNIQUE` | 用户名、邮箱、分类名 |
| `DEFAULT` | 有默认值的列 |
| `FOREIGN KEY` | 关联别人的列 |

## 六、完整例子

```sql
CREATE TABLE user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE category (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE article (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  category_id INT,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(id),
  FOREIGN KEY (category_id) REFERENCES category(id)
);

CREATE TABLE tag (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE article_tag (
  article_id INT,
  tag_id INT,
  PRIMARY KEY (article_id, tag_id),
  FOREIGN KEY (article_id) REFERENCES article(id),
  FOREIGN KEY (tag_id) REFERENCES tag(id)
);
```

## 七、查询时怎么用这些关系

**查文章 + 作者 + 分类：**

```sql
SELECT a.title, u.username, c.name AS category
FROM article a
JOIN user u ON a.user_id = u.id
LEFT JOIN category c ON a.category_id = c.id;
```

**查文章的所有标签：**

```sql
SELECT t.name
FROM tag t
JOIN article_tag at ON t.id = at.tag_id
WHERE at.article_id = 1;
```

::: tip INNER JOIN 和 LEFT JOIN
- `JOIN`（内连接）：两边都有才显示
- `LEFT JOIN`：左边全要，右边没有就 NULL

**分类可能为空时用 LEFT JOIN。**
:::

## 八、命名规范

| 对象 | 建议 |
|---|---|
| 表名 | 小写、复数或单数统一（`user` 或 `users`） |
| 列名 | 小写下划线（`created_at`） |
| 主键 | `id` |
| 外键 | `表名_id`（`user_id`） |
| 布尔 | `is_` 开头（`is_active`） |

**统一的命名，比"好看"重要。**

## 九、常见错误

| 问题 | 原因 |
|---|---|
| 一个字段存多个值 | 违反第一范式 |
| 用中文做列名 | 兼容性差 |
| 没主键 | 没法定位行 |
| 外键类型不一致 | 一个是 INT 一个是 VARCHAR |
| 所有列都允许 NULL | 后面全是脏数据 |

## 十、课后练习

1. 给"学生-课程-成绩"设计三张表
2. 给"订单-商品"设计表（一个订单多个商品）
3. 找出你上一题设计里"可能重复存储"的地方
4. 给 article 表加索引，让"按分类查"更快

## 下一课

表设计好了，**怎么让程序读写它？**

[第 5 课：用程序操作数据库 →](db05-python.html)

