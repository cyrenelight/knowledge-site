# 数据库设计实战

::: tip 这一篇是速查
想系统学，走课程：**[数据库第 4 课：设计表结构](db04-design.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 从一个真实需求出发，**把表设计出来。**

::: tip 前置知识
先看 [数据库进阶](48-db-advanced.html)。
:::

## 一、需求：一个简单的博客

```
用户可以注册登录
用户可以发文章
文章有分类和标签
用户可以评论
```

## 二、拆出实体

| 实体 | 说明 |
|---|---|
| 用户 user | 谁 |
| 文章 article | 写了什么 |
| 分类 category | 文章属于哪类 |
| 标签 tag | 多对多 |
| 评论 comment | 谁评论了什么 |

## 三、建表

```sql
CREATE TABLE user (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(100),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE category (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE article (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  category_id INT,
  title VARCHAR(200) NOT NULL,
  content TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(id),
  FOREIGN KEY (category_id) REFERENCES category(id)
);

CREATE TABLE tag (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) NOT NULL
);

CREATE TABLE article_tag (
  article_id INT,
  tag_id INT,
  PRIMARY KEY (article_id, tag_id)
);

CREATE TABLE comment (
  id INT PRIMARY KEY AUTO_INCREMENT,
  article_id INT NOT NULL,
  user_id INT NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (article_id) REFERENCES article(id),
  FOREIGN KEY (user_id) REFERENCES user(id)
);
```

## 四、几个关键决定

### ① 密码存哈希

```
❌ 123456
✅ $2b$10$xxxxx（bcrypt 哈希）
```

**永远不要存明文密码。**

### ② 多对多用中间表

```
article_tag（文章-标签）就是"中间表"。

一篇文章多个标签，一个标签多篇文章——
两边都不能直接存对方，只能加一张表存对应关系。
```

### ③ 外键约束

```sql
FOREIGN KEY (user_id) REFERENCES user(id)
```

**保证不会出现"文章作者不存在"的情况。**

::: warn 外键的代价
有些公司为了性能和分库分表，**不建物理外键**，靠代码保证。

学习阶段建议加上，能帮你理解关系。
:::

### ④ 时间字段

```sql
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

**排查问题时，时间字段能救命。**

## 五、查数据

**查一篇文章 + 作者 + 分类 + 标签 + 评论数**：

```sql
SELECT a.id, a.title, u.username, c.name AS category,
       COUNT(DISTINCT cm.id) AS comment_count
FROM article a
JOIN user u ON a.user_id = u.id
LEFT JOIN category c ON a.category_id = c.id
LEFT JOIN comment cm ON cm.article_id = a.id
GROUP BY a.id
ORDER BY a.created_at DESC
LIMIT 20;
```

## 六、索引加在哪

```sql
CREATE INDEX idx_article_user ON article(user_id);
CREATE INDEX idx_article_created ON article(created_at DESC);
CREATE INDEX idx_comment_article ON comment(article_id);
```

**经常出现在 WHERE、JOIN、ORDER BY 的字段。**

## 七、设计的三个自查

```
□ 有没有重复存同样的数据？
□ 有没有字段可以为空但实际必须有值？
□ 删除一条主表记录，关联数据怎么办？
```

## 下一步

缓存是怎么加速的：[Redis 与缓存](78-redis.html)。

