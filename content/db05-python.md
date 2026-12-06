# 第 5 课：用程序操作数据库

> 前面都在命令行里敲 SQL。**真实项目是程序在读写。**

## 这一课在整条路的哪里

```
第4课 设计表结构
第5课 用程序操作 ← 终点
```

## 一、为什么不能拼字符串

**新手常见写法：**

```python
sql = f"SELECT * FROM user WHERE name = '{name}'"
```

**问题**：如果 `name` 是 `' OR '1'='1`，SQL 变成：

```sql
SELECT * FROM user WHERE name = '' OR '1'='1'
```

**查出所有用户。**

**这叫 SQL 注入，是最经典的漏洞。**

::: danger 唯一的正确做法
**用参数化查询**——SQL 里写 `?` 或 `%s`，值单独传。

```python
cursor.execute("SELECT * FROM user WHERE name = %s", (name,))
```

**永远不要用字符串拼 SQL。**
:::

## 二、装驱动

```bash
pip install pymysql
```

## 三、连接数据库

```python
import pymysql

conn = pymysql.connect(
    host="127.0.0.1",
    port=3306,
    user="root",
    password="123456",
    database="school",
    charset="utf8mb4"
)

cursor = conn.cursor()
```

**`charset="utf8mb4"` 不加，中文会乱码。**

## 四、查询

```python
cursor.execute("SELECT id, name, score FROM student WHERE score >= %s", (80,))
rows = cursor.fetchall()

for row in rows:
    print(row)      # (1, '张三', 92.5)
```

**`fetchall()` 拿全部，`fetchone()` 拿一条。**

### 用字典取列（更好读）

```python
cursor = conn.cursor(pymysql.cursors.DictCursor)
cursor.execute("SELECT * FROM student")
for row in cursor.fetchall():
    print(row["name"], row["score"])
```

## 五、插入

```python
sql = "INSERT INTO student (name, age, score) VALUES (%s, %s, %s)"
cursor.execute(sql, ("周八", 20, 77))
conn.commit()          # ← 必须提交！
print(cursor.lastrowid)  # 新插入的 id
```

::: warn 忘了 commit 等于没写
pymysql 默认不自动提交。

**增删改之后必须 `conn.commit()`。**
:::

## 六、批量插入（快很多）

```python
data = [
    ("吴九", 18, 88),
    ("郑十", 19, 63),
]
cursor.executemany(
    "INSERT INTO student (name, age, score) VALUES (%s, %s, %s)",
    data
)
conn.commit()
```

**一次网络往返插入多条，比循环快几十倍。**

## 七、更新与删除

```python
cursor.execute("UPDATE student SET score = %s WHERE id = %s", (99, 1))
conn.commit()

cursor.execute("DELETE FROM student WHERE id = %s", (5,))
conn.commit()

print(cursor.rowcount)     # 影响了几行
```

## 八、事务：要么全成，要么全不成

**典型场景：转账。**

```python
try:
    conn.begin()
    cursor.execute("UPDATE account SET balance = balance - %s WHERE id = %s", (100, 1))
    cursor.execute("UPDATE account SET balance = balance + %s WHERE id = %s", (100, 2))
    conn.commit()
    print("转账成功")
except Exception as e:
    conn.rollback()
    print("失败，已回滚：", e)
```

**中间任何一步出错，全部撤销。**

## 九、封装成工具函数

```python
import pymysql

def get_conn():
    return pymysql.connect(
        host="127.0.0.1", user="root", password="123456",
        database="school", charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor
    )

def query_all(sql, args=None):
    with get_conn() as conn:
        with conn.cursor() as cur:
            cur.execute(sql, args)
            return cur.fetchall()

def execute(sql, args=None):
    with get_conn() as conn:
        with conn.cursor() as cur:
            cur.execute(sql, args)
        conn.commit()
        return cur.rowcount
```

用：

```python
students = query_all("SELECT * FROM student WHERE score > %s", (80,))
execute("INSERT INTO student (name, score) VALUES (%s, %s)", ("新人", 66))
```

## 十、一个完整小工具

**需求**：查成绩，输出报表。

```python
def report():
    rows = query_all('''
        SELECT IFNULL(class, '未分班') AS cls,
               COUNT(*) AS cnt,
               ROUND(AVG(score), 1) AS avg_score
        FROM student
        GROUP BY cls
        ORDER BY avg_score DESC
    ''')
    print(f"{'班级':<10}{'人数':<8}{'平均分':<8}")
    for r in rows:
        print(f"{r['cls']:<10}{r['cnt']:<8}{r['avg_score']:<8}")

report()
```

## 十一、常见错误

| 报错 | 原因 |
|---|---|
| `Access denied` | 用户名/密码错 |
| `Unknown database` | 库不存在 |
| `Table doesn't exist` | 库选错 / 表名错 |
| 插入后查不到 | 忘了 `commit()` |
| 中文乱码 | 没设 `charset` |
| `OperationalError: (2003)` | 连不上（没启动/端口错） |
| `%s` 报错 | 传了单个值没包成元组：`(x,)` |

## 十二、连接池（了解）

每次 `connect()` 都要握手，慢。

**连接池**复用连接：

```python
from dbutils.pooled_db import PooledDB
pool = PooledDB(pymysql, 5, host="...", ...)
conn = pool.connection()
```

**Web 项目基本都用池。**

## 十三、课后练习

1. 用 Python 连上 school 库，查出所有学生
2. 写一个 `add_student(name, score)` 函数
3. 写一个"按班级统计"的函数，输出到终端
4. 用事务实现"扣库存"（库存不足就回滚）
5. **故意用字符串拼 SQL 试一次注入**，再用参数化对比

::: tip 第 5 题最有价值
亲眼看到 `' OR '1'='1` 能查出所有数据，你就永远记住参数化了。
:::

## 你毕业了

五课走完，你已经能：

```
建表 → 查 → 改 → 设计关系 → 用程序读写
```

**接下来可以：**

- [索引原理](144-index.html)：为什么有的查询快有的慢
- [事务与隔离级别](145-transaction.html)：并发时的坑
- [数据库设计实战](77-db-design.html)：一个完整案例
- [后端入门](76-backend.html)：把数据库接到接口上

