window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['db'] = {
 "title": "数据库与 SQL",
 "sub": "课程 24 题 + 20 题基础 + 1 道项目题",
 "items": [
  {
   "id": "db-01",
   "lv": 1,
   "type": "fill",
   "title": "查全部数据",
   "task": "有一张表 <code>students(id, name, age)</code>，查询所有行、所有列，SQL 怎么写？",
   "answer": [
    "select * from students",
    "SELECT * FROM students;"
   ],
   "explain": "SELECT * FROM 表名 是最基础的查询；* 表示所有列。",
   "tip": "答案是 `SELECT * FROM students;`（大小写不敏感，分号可选）。",
   "hints": [
    {
     "t": "第 1 层 · 两个关键字",
     "where": "SELECT 和 FROM",
     "why": "SELECT 选什么列，FROM 从哪张表。"
    },
    {
     "t": "第 2 层 · 所有列",
     "where": "用 * 代替列名",
     "why": "星号表示「全部列」，调试时方便。"
    },
    {
     "t": "第 3 层 · 补全",
     "where": "SELECT * FROM students;",
     "why": "养成写分号的习惯，脚本里更稳。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看返回的列数",
     "why": "应返回 id、name、age 三列；如果只返回一列，说明 SELECT 后面写的是具体列名而不是 *。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "生产环境少用 SELECT *",
     "why": "表结构一变、或数据量大时，全列查询会拖慢速度；明确列出需要的列更好。"
    }
   ],
   "terms": [
    {
     "cn": "查询",
     "en": "SELECT",
     "what": "取数据的语句。",
     "use": "查所有学生"
    },
    {
     "cn": "从哪张表",
     "en": "FROM",
     "what": "指定数据来源表。",
     "use": "students"
    },
    {
     "cn": "所有列",
     "en": "*",
     "what": "通配符，表示全部列。",
     "use": "SELECT *"
    }
   ],
   "topic": "基础查询",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "db-02",
   "lv": 1,
   "type": "fill",
   "title": "只看某些列",
   "task": "查询 students 表里所有学生的 name 和 age 两列。",
   "answer": [
    "select name, age from students",
    "select name,age from students"
   ],
   "explain": "把列名用逗号分隔写在 SELECT 后面，就只返回这些列。",
   "tip": "答案是 `SELECT name, age FROM students;`。",
   "hints": [
    {
     "t": "第 1 层 · 替换星号",
     "where": "把 * 换成列名",
     "why": "SELECT 后面写你要的列。"
    },
    {
     "t": "第 2 层 · 多列用逗号",
     "where": "name, age",
     "why": "列之间用英文逗号分隔。"
    },
    {
     "t": "第 3 层 · 列名大小写",
     "where": "按建表时的写法",
     "why": "多数数据库不区分，但保持一致更好读。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数返回几列",
     "why": "应只有 name 和 age 两列；顺序也按你写的来。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "逗号别用中文",
     "why": "中文逗号会报语法错误；SQL 里标点必须是英文半角。"
    }
   ],
   "terms": [
    {
     "cn": "选择列",
     "en": "SELECT name, age",
     "what": "只返回指定列。",
     "use": "减少数据传输"
    },
    {
     "cn": "逗号分隔",
     "en": ",",
     "what": "多个列用英文逗号。",
     "use": "写多列"
    },
    {
     "cn": "表名",
     "en": "FROM students",
     "what": "数据来源。",
     "use": "指定表"
    }
   ],
   "topic": "基础查询",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "db-03",
   "lv": 2,
   "type": "fill",
   "title": "加条件",
   "task": "查询 students 表里年龄大于 18 的学生姓名。",
   "answer": [
    "select name from students where age > 18",
    "select name from students where age>18"
   ],
   "explain": "WHERE 子句加条件，只返回满足条件的行。",
   "tip": "答案是 `SELECT name FROM students WHERE age > 18;`。",
   "hints": [
    {
     "t": "第 1 层 · WHERE",
     "where": "FROM 表名 WHERE 条件",
     "why": "WHERE 后面写布尔条件。"
    },
    {
     "t": "第 2 层 · 比较运算符",
     "where": "> < = >= <= <>",
     "why": "大于、小于、等于等，注意不等于是 <> 或 !=。"
    },
    {
     "t": "第 3 层 · 完整",
     "where": "SELECT name FROM students WHERE age > 18;",
     "why": "只要姓名，所以 SELECT 只写 name。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "先不加 WHERE 看总数",
     "why": "对比加条件前后的行数，能确认条件真的在过滤而不是没生效。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "字符串要加引号",
     "why": "WHERE name = 小明 会被当成列名；正确是 WHERE name = '小明'。"
    }
   ],
   "terms": [
    {
     "cn": "条件",
     "en": "WHERE",
     "what": "筛选满足条件的行。",
     "use": "年龄大于 18"
    },
    {
     "cn": "比较",
     "en": ">",
     "what": "大于。",
     "use": "age > 18"
    },
    {
     "cn": "不等于",
     "en": "<>",
     "what": "SQL 里常见的不等号。",
     "use": "排除某值"
    }
   ],
   "topic": "基础查询",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "db-04",
   "lv": 2,
   "type": "fill",
   "title": "排序",
   "task": "按成绩从高到低列出 students 表的 name 和 score。",
   "answer": [
    "select name, score from students order by score desc",
    "select name,score from students order by score desc"
   ],
   "explain": "ORDER BY 列名 DESC 是降序，ASC（默认）是升序。",
   "tip": "答案是 `SELECT name, score FROM students ORDER BY score DESC;`。",
   "hints": [
    {
     "t": "第 1 层 · ORDER BY",
     "where": "放在 WHERE 之后",
     "why": "它就是「排序」的指令。"
    },
    {
     "t": "第 2 层 · 升序降序",
     "where": "DESC 降序 / ASC 升序",
     "why": "不写默认 ASC，从小到大。"
    },
    {
     "t": "第 3 层 · 完整",
     "where": "ORDER BY score DESC",
     "why": "分数高的排前面。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看第一行是不是最高分",
     "why": "降序时第一行应是最大值；如果是最小值，说明 DESC 漏了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "多列排序的写法",
     "why": "ORDER BY score DESC, name ASC：每个列单独写升降序，别只写一个。"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "ORDER BY",
     "what": "按某列排序。",
     "use": "成绩排名"
    },
    {
     "cn": "降序",
     "en": "DESC",
     "what": "从大到小。",
     "use": "高分在前"
    },
    {
     "cn": "升序",
     "en": "ASC",
     "what": "从小到大，默认。",
     "use": "按年龄排"
    }
   ],
   "topic": "基础查询",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "db-05",
   "lv": 2,
   "type": "fill",
   "title": "去重",
   "task": "students 表里 city 列有重复值，只列出不重复的城市名。",
   "answer": [
    "select distinct city from students"
   ],
   "explain": "DISTINCT 去重，返回唯一值列表。",
   "tip": "答案是 `SELECT DISTINCT city FROM students;`。",
   "hints": [
    {
     "t": "第 1 层 · DISTINCT",
     "where": "紧跟 SELECT",
     "why": "它的意思就是「去掉重复」。"
    },
    {
     "t": "第 2 层 · 位置",
     "where": "SELECT DISTINCT 列名",
     "why": "写在列名前面，不是后面。"
    },
    {
     "t": "第 3 层 · 多列去重",
     "where": "SELECT DISTINCT city, province",
     "why": "表示「这两列的组合」不重复。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比不加 DISTINCT 的行数",
     "why": "不加时会出现重复城市；加了之后每个城市只出现一次。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "DISTINCT 作用于整行",
     "why": "SELECT DISTINCT city, name 是按「城市+姓名」组合去重，不是只对 city 去重。"
    }
   ],
   "terms": [
    {
     "cn": "去重",
     "en": "DISTINCT",
     "what": "只返回不重复的值。",
     "use": "城市列表"
    },
    {
     "cn": "唯一值",
     "en": "unique",
     "what": "每个值只出现一次。",
     "use": "去重结果"
    },
    {
     "cn": "组合去重",
     "en": "DISTINCT a, b",
     "what": "按组合判断重复。",
     "use": "多列场景"
    }
   ],
   "topic": "基础查询",
   "topicKey": "t-0",
   "group": "t-0"
  },
  {
   "id": "db-06",
   "lv": 3,
   "type": "fill",
   "title": "统计有多少行",
   "task": "统计 students 表一共有多少个学生（返回数量）。",
   "answer": [
    "select count(*) from students",
    "select count(1) from students"
   ],
   "explain": "COUNT(*) 统计行数，是最常用的聚合函数之一。",
   "tip": "答案是 `SELECT COUNT(*) FROM students;`。",
   "hints": [
    {
     "t": "第 1 层 · 聚合函数",
     "where": "COUNT()",
     "why": "它把多行「算成一个数」。"
    },
    {
     "t": "第 2 层 · 括号里写什么",
     "where": "COUNT(*) 或 COUNT(1)",
     "why": "都表示数行数，别写 COUNT(*) 时忘了括号。"
    },
    {
     "t": "第 3 层 · 带条件",
     "where": "WHERE age > 18",
     "why": "写在 FROM 后面，可以只统计一部分。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "用 SELECT * 数一下",
     "why": "count(*) 的结果应和你数出来的行数一致；不一致说明有隐藏条件或视图。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "COUNT(列名) 会跳过 NULL",
     "why": "COUNT(name) 不统计 name 为空的行；要数所有行用 COUNT(*)。"
    }
   ],
   "terms": [
    {
     "cn": "计数",
     "en": "COUNT",
     "what": "统计行数。",
     "use": "有多少学生"
    },
    {
     "cn": "聚合函数",
     "en": "SUM/AVG/MAX",
     "what": "多行算成一个值。",
     "use": "统计"
    },
    {
     "cn": "条件",
     "en": "WHERE",
     "what": "限定统计范围。",
     "use": "只算一部分"
    }
   ],
   "topic": "统计与分组",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "db-07",
   "lv": 3,
   "type": "fill",
   "title": "分组统计",
   "task": "统计每个城市有多少个学生（显示 city 和人数）。",
   "answer": [
    "select city, count(*) from students group by city",
    "select city,count(*) from students group by city"
   ],
   "explain": "GROUP BY 按某列分组，聚合函数对每组分别计算。",
   "tip": "答案是 `SELECT city, COUNT(*) FROM students GROUP BY city;`。",
   "hints": [
    {
     "t": "第 1 层 · 分组",
     "where": "GROUP BY city",
     "why": "把同城市的行归成一组。"
    },
    {
     "t": "第 2 层 · 每组算一次",
     "where": "COUNT(*) 对每组计算",
     "why": "所以结果是「每个城市一行」。"
    },
    {
     "t": "第 3 层 · 顺序",
     "where": "WHERE → GROUP BY → ORDER BY",
     "why": "子句顺序不能乱。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "把各组人数加起来",
     "why": "总和应等于总行数；对不上说明有 NULL 城市被漏掉了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "SELECT 里的非聚合列必须出现在 GROUP BY",
     "why": "否则 MySQL 宽松模式会给随机值，严格模式直接报错。"
    }
   ],
   "terms": [
    {
     "cn": "分组",
     "en": "GROUP BY",
     "what": "按某列把行分组。",
     "use": "每个城市一组"
    },
    {
     "cn": "聚合",
     "en": "COUNT(*)",
     "what": "每组算一个值。",
     "use": "人数"
    },
    {
     "cn": "子句顺序",
     "en": "WHERE→GROUP BY",
     "what": "SQL 的执行顺序约定。",
     "use": "别写反"
    }
   ],
   "topic": "统计与分组",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "db-08",
   "lv": 3,
   "type": "fill",
   "title": "改数据",
   "task": "把 id 为 3 的学生年龄改成 20。",
   "answer": [
    "update students set age = 20 where id = 3",
    "update students set age=20 where id=3"
   ],
   "explain": "UPDATE 表 SET 列=值 WHERE 条件；漏掉 WHERE 会改全表。",
   "tip": "答案是 `UPDATE students SET age = 20 WHERE id = 3;`。",
   "hints": [
    {
     "t": "第 1 层 · UPDATE SET",
     "where": "UPDATE 表 SET 列 = 值",
     "why": "改数据的固定结构。"
    },
    {
     "t": "第 2 层 · 必须有 WHERE",
     "where": "WHERE id = 3",
     "why": "不加就改所有行，这是新手最危险的操作。"
    },
    {
     "t": "第 3 层 · 先查再改",
     "where": "先用 SELECT 确认条件命中几行",
     "why": "安全习惯。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "先 SELECT 再 UPDATE",
     "why": "用同样的 WHERE 先查，确认只命中 1 行，再执行更新；这是最实用的安全习惯。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "忘写 WHERE = 全表更新",
     "why": "所有学生年龄都会变成 20；线上环境这是事故级操作。"
    }
   ],
   "terms": [
    {
     "cn": "更新",
     "en": "UPDATE",
     "what": "修改已存在的行。",
     "use": "改年龄"
    },
    {
     "cn": "赋值",
     "en": "SET",
     "what": "指定列的新值。",
     "use": "age = 20"
    },
    {
     "cn": "条件",
     "en": "WHERE",
     "what": "限定改哪些行。",
     "use": "必须写"
    }
   ],
   "topic": "增删改",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "db-09",
   "lv": 3,
   "type": "fill",
   "title": "删数据",
   "task": "删除 id 为 5 的学生记录。",
   "answer": [
    "delete from students where id = 5",
    "delete from students where id=5"
   ],
   "explain": "DELETE FROM 表 WHERE 条件；漏掉 WHERE 会清空整张表。",
   "tip": "答案是 `DELETE FROM students WHERE id = 5;`。",
   "hints": [
    {
     "t": "第 1 层 · DELETE FROM",
     "where": "DELETE FROM 表",
     "why": "删除行的固定写法。"
    },
    {
     "t": "第 2 层 · WHERE 千万别漏",
     "where": "WHERE id = 5",
     "why": "不加 WHERE 就是删全表。"
    },
    {
     "t": "第 3 层 · 更安全",
     "where": "先 SELECT 看看会删哪些",
     "why": "或者用事务，出错能回滚。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "删之前先查",
     "why": "SELECT * FROM students WHERE id = 5 确认只有一行，再删。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "DELETE 不带 FROM 或用错语法",
     "why": "DELETE students WHERE ... 是错的；必须 DELETE FROM students WHERE ...。"
    }
   ],
   "terms": [
    {
     "cn": "删除",
     "en": "DELETE",
     "what": "删除行。",
     "use": "删一条记录"
    },
    {
     "cn": "清空表",
     "en": "DELETE 无 WHERE",
     "what": "删掉所有行。",
     "use": "危险操作"
    },
    {
     "cn": "回滚",
     "en": "ROLLBACK",
     "what": "撤销未提交的改动。",
     "use": "事务里救急"
    }
   ],
   "topic": "增删改",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "db-10",
   "lv": 4,
   "type": "fill",
   "title": "连接两张表",
   "task": "students 表有 class_id，classes 表有 id 和 name。查询学生姓名和班级名。",
   "answer": [
    "select students.name, classes.name from students join classes on students.class_id = classes.id",
    "select s.name, c.name from students s join classes c on s.class_id = c.id"
   ],
   "explain": "JOIN 用 ON 指定连接条件，把两张表按关联字段拼起来。",
   "tip": "答案：`SELECT students.name, classes.name FROM students JOIN classes ON students.class_id = classes.id;`",
   "hints": [
    {
     "t": "第 1 层 · JOIN ON",
     "where": "FROM A JOIN B ON 条件",
     "why": "ON 后面写两表怎么对应。"
    },
    {
     "t": "第 2 层 · 起别名",
     "where": "students s，然后 s.name",
     "why": "表名太长时用别名，读起来短。"
    },
    {
     "t": "第 3 层 · 同名列",
     "where": "要写 表名.列名 区分",
     "why": "两张表都有 name，不写表名会歧义。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数结果行数",
     "why": "如果行数比学生数少，说明有学生的 class_id 在班级表里找不到（用 INNER JOIN 会被过滤掉）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "同名列必须加表名",
     "why": "两张表都有 name，只写 name 会报 ambiguous column；写 students.name 或起别名。"
    }
   ],
   "terms": [
    {
     "cn": "连接",
     "en": "JOIN",
     "what": "把两张表按关联字段拼起来。",
     "use": "学生+班级"
    },
    {
     "cn": "连接条件",
     "en": "ON",
     "what": "指定关联字段相等。",
     "use": "s.class_id = c.id"
    },
    {
     "cn": "别名",
     "en": "students s",
     "what": "给表起短名。",
     "use": "简化 SQL"
    }
   ],
   "topic": "表连接",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "db-11",
   "lv": 2,
   "type": "choice",
   "title": "主键是什么",
   "options": [
    "唯一标识一行的列（不能重复、不能为空）",
    "任意一列",
    "只能是数字",
    "可以有多个主键值重复"
   ],
   "correct": 0,
   "task": "数据库里的「主键（PRIMARY KEY）」是什么？",
   "explain": "主键唯一标识一行，天然不能重复、不能为 NULL，通常还会自动建索引。",
   "hints": [
    {
     "t": "第 1 层 · 唯一性",
     "where": "一行一个主键值",
     "why": "重复就无法区分是哪一行。"
    },
    {
     "t": "第 2 层 · 不能为空",
     "where": "NOT NULL 是主键的隐含要求",
     "why": "空值无法标识身份。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "学号、身份证号都是典型主键。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想插入重复主键会怎样",
     "why": "会报 Duplicate entry 错误——这正是主键在保护数据唯一性。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "一张表只能有一个主键",
     "why": "但主键可以由多列组成（联合主键）；别以为只能有一列。"
    }
   ],
   "terms": [
    {
     "cn": "主键",
     "en": "PRIMARY KEY",
     "what": "唯一标识一行。",
     "use": "student.id"
    },
    {
     "cn": "唯一约束",
     "en": "UNIQUE",
     "what": "值不能重复。",
     "use": "主键自带"
    },
    {
     "cn": "索引",
     "en": "INDEX",
     "what": "加速查询的结构。",
     "use": "主键自动建"
    }
   ],
   "topic": "概念与设计",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "db-12",
   "lv": 3,
   "type": "choice",
   "title": "索引的代价",
   "options": [
    "查询变快，但写入变慢、占空间",
    "只有好处没有坏处",
    "只会让写入变快",
    "和查询速度无关"
   ],
   "correct": 0,
   "task": "给某列加索引，会带来什么影响？",
   "explain": "索引像书的目录：查得快，但每次插入/更新都要维护目录，所以写入变慢、占用更多空间。",
   "hints": [
    {
     "t": "第 1 层 · 目录比喻",
     "where": "查目录快，写目录烦",
     "why": "索引就是数据目录。"
    },
    {
     "t": "第 2 层 · 什么时候加",
     "where": "经常出现在 WHERE / JOIN 的列",
     "why": "用得多才值得维护成本。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "索引不是越多越好。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "看查询计划",
     "why": "EXPLAIN 一下：有索引会显示 type=ref/range，没索引是 ALL（全表扫描）。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "索引失效的常见情况",
     "why": "在索引列上做函数运算、用 LIKE '%x'、类型不匹配，都会让索引白建。"
    }
   ],
   "terms": [
    {
     "cn": "索引",
     "en": "INDEX",
     "what": "加速查询的结构。",
     "use": "WHERE 常用列"
    },
    {
     "cn": "写入成本",
     "en": "write cost",
     "what": "插入时要维护索引。",
     "use": "索引太多的代价"
    },
    {
     "cn": "全表扫描",
     "en": "full scan",
     "what": "不加索引时逐行找。",
     "use": "小表无所谓"
    }
   ],
   "topic": "概念与设计",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "db-13",
   "lv": 3,
   "type": "choice",
   "title": "事务是什么",
   "options": [
    "一组要么全成功、要么全失败的数据库操作",
    "一次查询",
    "数据库备份",
    "表的结构"
   ],
   "correct": 0,
   "task": "「事务（TRANSACTION）」是什么？",
   "explain": "事务保证原子性：转账时扣钱和加钱必须一起成功，中途失败就全部回滚。",
   "hints": [
    {
     "t": "第 1 层 · 转账例子",
     "where": "扣钱和加钱是一对",
     "why": "只成功一半就出大问题。"
    },
    {
     "t": "第 2 层 · 关键字",
     "where": "BEGIN / COMMIT / ROLLBACK",
     "why": "开启、提交、回滚。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "ACID 里的 A 就是原子性。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想中途失败会怎样",
     "why": "事务里扣钱成功、加钱失败 → 整个回滚，账户总额不变；这就是原子的意义。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "忘记 COMMIT",
     "why": "很多客户端默认不自动提交，改动只在当前会话可见；关掉连接就丢了。"
    }
   ],
   "terms": [
    {
     "cn": "事务",
     "en": "TRANSACTION",
     "what": "一组原子操作。",
     "use": "转账"
    },
    {
     "cn": "提交",
     "en": "COMMIT",
     "what": "确认这一组改动。",
     "use": "成功后"
    },
    {
     "cn": "回滚",
     "en": "ROLLBACK",
     "what": "撤销这一组改动。",
     "use": "失败时"
    }
   ],
   "topic": "概念与设计",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "db-14",
   "lv": 4,
   "type": "choice",
   "title": "NULL 的坑",
   "options": [
    "= NULL 永远不成立，要用 IS NULL",
    "= NULL 和 IS NULL 一样",
    "NULL 等于 0",
    "NULL 等于空字符串"
   ],
   "correct": 0,
   "task": "查询 age 为 NULL 的行，下面哪个写法对？",
   "explain": "NULL 表示「未知」，用 = 比较结果永远是 unknown，必须用 IS NULL / IS NOT NULL。",
   "hints": [
    {
     "t": "第 1 层 · NULL 不是值",
     "where": "它是「未知」的标记",
     "why": "未知和任何东西比较都不成立。"
    },
    {
     "t": "第 2 层 · 正确写法",
     "where": "WHERE age IS NULL",
     "why": "专用语法。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "这个坑新手经常踩。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "对比两种写法的结果",
     "why": "WHERE age = NULL 返回 0 行；WHERE age IS NULL 才返回真正的空值行。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "COUNT 和 NULL 的配合",
     "why": "COUNT(*) 算上空值行，COUNT(age) 不算；统计人数时容易差几行。"
    }
   ],
   "terms": [
    {
     "cn": "空值",
     "en": "NULL",
     "what": "表示未知/没有值。",
     "use": "IS NULL 判断"
    },
    {
     "cn": "三值逻辑",
     "en": "true/false/unknown",
     "what": "NULL 比较结果是 unknown。",
     "use": "为什么 = NULL 不行"
    },
    {
     "cn": "非空",
     "en": "IS NOT NULL",
     "what": "有值的行。",
     "use": "排除空值"
    }
   ],
   "topic": "概念与设计",
   "topicKey": "t-4",
   "group": "t-4"
  },
  {
   "id": "db-15",
   "lv": 4,
   "type": "fill",
   "title": "模糊查询",
   "task": "查询 name 以「张」开头的学生。",
   "answer": [
    "select * from students where name like '张%'",
    "select * from students where name like \"张%\""
   ],
   "explain": "LIKE 配合 % 通配符：'张%' 表示以张开头的任意字符串。",
   "tip": "答案是 `SELECT * FROM students WHERE name LIKE '张%';`",
   "hints": [
    {
     "t": "第 1 层 · LIKE",
     "where": "WHERE name LIKE '模式'",
     "why": "模糊匹配专用。"
    },
    {
     "t": "第 2 层 · % 的位置",
     "where": "'张%' 是开头，'%张' 是结尾",
     "why": "% 匹配任意多个字符。"
    },
    {
     "t": "第 3 层 · 包含",
     "where": "'%张%'",
     "why": "出现在任意位置都算。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "测三种模式",
     "why": "'张%' 只看开头，'%张' 只看结尾，'%张%' 任意位置；三个分别跑一次就懂了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "LIKE 不区分大小写因库而异",
     "why": "MySQL 默认不区分，PostgreSQL 区分；跨库迁移时要注意。"
    }
   ],
   "terms": [
    {
     "cn": "模糊匹配",
     "en": "LIKE",
     "what": "按模式匹配字符串。",
     "use": "姓张的学生"
    },
    {
     "cn": "通配符",
     "en": "%",
     "what": "匹配任意多个字符。",
     "use": "'张%'"
    },
    {
     "cn": "单字符",
     "en": "_",
     "what": "匹配一个字符。",
     "use": "'张_' 两个字"
    }
   ],
   "topic": "模糊查询与综合",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "db-16",
   "lv": 4,
   "type": "choice",
   "title": "左连接右连接",
   "options": [
    "LEFT JOIN 保留左表所有行，右表没匹配的补 NULL",
    "LEFT JOIN 只保留匹配上的行",
    "两者完全一样",
    "RIGHT JOIN 会删除右表数据"
   ],
   "correct": 0,
   "task": "LEFT JOIN 和 INNER JOIN 的区别是？",
   "explain": "INNER JOIN 只保留两边都匹配的行；LEFT JOIN 保留左表全部行，右表没匹配的部分填 NULL。",
   "hints": [
    {
     "t": "第 1 层 · 要不要保留",
     "where": "左表全留 vs 只留匹配",
     "why": "这是核心区别。"
    },
    {
     "t": "第 2 层 · 典型场景",
     "where": "「所有学生 + 他们的班级（没有班级也要显示）」",
     "why": "用 LEFT JOIN。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "没有班级时班级列是 NULL。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "数行数对比",
     "why": "LEFT JOIN 的行数 ≥ 左表行数；INNER JOIN 只会更少——这是最快的判断方法。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "LEFT JOIN 后 WHERE 过滤右表",
     "why": "在 WHERE 里加 c.id IS NOT NULL 会把 LEFT 变成 INNER；过滤条件应放 ON 里。"
    }
   ],
   "terms": [
    {
     "cn": "内连接",
     "en": "INNER JOIN",
     "what": "只保留匹配上的行。",
     "use": "两边都有"
    },
    {
     "cn": "左连接",
     "en": "LEFT JOIN",
     "what": "保留左表全部。",
     "use": "漏数据要显示"
    },
    {
     "cn": "补空",
     "en": "NULL",
     "what": "没匹配的列填 NULL。",
     "use": "LEFT JOIN 的结果"
    }
   ],
   "topic": "表连接",
   "topicKey": "t-3",
   "group": "t-3"
  },
  {
   "id": "db-17",
   "lv": 5,
   "type": "fill",
   "title": "分组后筛选",
   "task": "查出学生人数超过 30 的城市。",
   "answer": [
    "select city, count(*) from students group by city having count(*) > 30"
   ],
   "explain": "WHERE 过滤行，HAVING 过滤分组结果；聚合函数条件要放 HAVING。",
   "tip": "答案：`SELECT city, COUNT(*) FROM students GROUP BY city HAVING COUNT(*) > 30;`",
   "hints": [
    {
     "t": "第 1 层 · 为什么不用 WHERE",
     "where": "WHERE 在分组前",
     "why": "那时还没算出人数。"
    },
    {
     "t": "第 2 层 · HAVING",
     "where": "GROUP BY 之后用 HAVING",
     "why": "专门过滤聚合结果。"
    },
    {
     "t": "第 3 层 · 顺序",
     "where": "WHERE → GROUP BY → HAVING → ORDER BY",
     "why": "记住这个顺序。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "先用 HAVING 不加条件跑一次",
     "why": "先看所有城市的统计值，再决定阈值；不然分不清是没数据还是条件太严。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "WHERE 里用不了聚合函数",
     "why": "WHERE COUNT(*) > 30 会报错；聚合条件只能放 HAVING。"
    }
   ],
   "terms": [
    {
     "cn": "分组筛选",
     "en": "HAVING",
     "what": "过滤分组后的结果。",
     "use": "人数>30"
    },
    {
     "cn": "行筛选",
     "en": "WHERE",
     "what": "过滤原始行。",
     "use": "年龄>18"
    },
    {
     "cn": "聚合条件",
     "en": "COUNT(*) > 30",
     "what": "对统计值判断。",
     "use": "HAVING 用"
    }
   ],
   "topic": "统计与分组",
   "topicKey": "t-1",
   "group": "t-1"
  },
  {
   "id": "db-18",
   "lv": 3,
   "type": "choice",
   "title": "DELETE 和 DROP",
   "options": [
    "DELETE 删行（表还在），DROP 删整张表",
    "两者一样",
    "DROP 只删一行",
    "DELETE 会删表结构"
   ],
   "correct": 0,
   "task": "DELETE 和 DROP TABLE 有什么区别？",
   "explain": "DELETE 是 DML，删数据行，可回滚；DROP 是 DDL，连表结构一起删，无法回滚。",
   "hints": [
    {
     "t": "第 1 层 · 删什么",
     "where": "行 vs 表",
     "why": "一个删内容，一个连壳都删。"
    },
    {
     "t": "第 2 层 · 能不能回滚",
     "where": "DELETE 可回滚，DROP 不行",
     "why": "所以 DROP 要格外小心。"
    },
    {
     "t": "第 3 层 · 答案",
     "where": "选第一个",
     "why": "清空数据用 DELETE 或 TRUNCATE，删表才用 DROP。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "想能不能找回",
     "why": "DELETE 有事务可回滚；DROP 立即生效、表结构都没了，恢复要靠备份。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "TRUNCATE 也不能回滚",
     "why": "它比 DELETE 快，但同样无法回滚；而且会重置自增 ID。"
    }
   ],
   "terms": [
    {
     "cn": "删行",
     "en": "DELETE",
     "what": "删除数据行。",
     "use": "清数据"
    },
    {
     "cn": "删表",
     "en": "DROP TABLE",
     "what": "连结构一起删。",
     "use": "危险"
    },
    {
     "cn": "清空",
     "en": "TRUNCATE",
     "what": "快速删除所有行。",
     "use": "保留表结构"
    }
   ],
   "topic": "增删改",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "db-19",
   "lv": 4,
   "type": "fill",
   "title": "插入一行",
   "task": "往 students 表插入一条：name 为「小明」，age 为 12。",
   "answer": [
    "insert into students (name, age) values ('小明', 12)",
    "insert into students(name,age) values('小明',12)"
   ],
   "explain": "INSERT INTO 表 (列) VALUES (值)，字符串用单引号，数字直接写。",
   "tip": "答案是 `INSERT INTO students (name, age) VALUES ('小明', 12);`",
   "hints": [
    {
     "t": "第 1 层 · 结构",
     "where": "INSERT INTO 表 (列) VALUES (值)",
     "why": "列和值一一对应。"
    },
    {
     "t": "第 2 层 · 引号",
     "where": "字符串 '小明' 加引号，数字 12 不加",
     "why": "混淆会报错或类型转换错。"
    },
    {
     "t": "第 3 层 · 省略列",
     "where": "INSERT INTO students VALUES (...所有列...)",
     "why": "必须按建表顺序给全，容易错，不推荐。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "插入后 SELECT 查一下",
     "why": "能查到这条记录说明成功；如果报字段数量不匹配，就是列和值的个数不一致。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "字符串单引号",
     "why": "双引号在部分数据库是列名；字符串统一用单引号最安全。"
    }
   ],
   "terms": [
    {
     "cn": "插入",
     "en": "INSERT INTO",
     "what": "新增一行数据。",
     "use": "加学生"
    },
    {
     "cn": "值",
     "en": "VALUES",
     "what": "要插入的具体值。",
     "use": "('小明',12)"
    },
    {
     "cn": "字段列表",
     "en": "(name, age)",
     "what": "指定给哪些列赋值。",
     "use": "避免顺序错"
    }
   ],
   "topic": "增删改",
   "topicKey": "t-2",
   "group": "t-2"
  },
  {
   "id": "db-20",
   "lv": 5,
   "type": "fill",
   "title": "综合：查每个班的平均分",
   "task": "students(id, name, class_id, score)：查出每个班级的平均分，按平均分从高到低。",
   "answer": [
    "select class_id, avg(score) from students group by class_id order by avg(score) desc",
    "select class_id, avg(score) as avg_score from students group by class_id order by avg_score desc"
   ],
   "explain": "GROUP BY 分组 → AVG 求平均 → ORDER BY 排序；可以给聚合结果起别名再排序。",
   "tip": "答案：`SELECT class_id, AVG(score) AS avg_score FROM students GROUP BY class_id ORDER BY avg_score DESC;`",
   "hints": [
    {
     "t": "第 1 层 · 三步",
     "where": "GROUP BY → AVG → ORDER BY",
     "why": "先分组，再算，再排。"
    },
    {
     "t": "第 2 层 · 起别名",
     "where": "AVG(score) AS avg_score",
     "why": "排序时可以直接用别名，读起来清楚。"
    },
    {
     "t": "第 3 层 · 顺序",
     "where": "ORDER BY 放最后",
     "why": "SQL 子句顺序是固定的。"
    },
    {
     "t": "第 4 层 · 怎么自查",
     "where": "核对每个班的平均分",
     "why": "手算一个班的平均分和结果对一下；如果所有班都一样，说明 GROUP BY 写错了。"
    },
    {
     "t": "第 5 层 · 常见坑",
     "where": "ORDER BY 用别名",
     "why": "给 AVG(score) 起别名 avg_score 后可以直接 ORDER BY avg_score DESC，可读性好很多。"
    }
   ],
   "terms": [
    {
     "cn": "平均值",
     "en": "AVG",
     "what": "求平均。",
     "use": "班级平均分"
    },
    {
     "cn": "别名",
     "en": "AS",
     "what": "给结果列起名。",
     "use": "avg_score"
    },
    {
     "cn": "分组",
     "en": "GROUP BY",
     "what": "按班级分组。",
     "use": "每个班一行"
    }
   ],
   "topic": "模糊查询与综合",
   "topicKey": "t-5",
   "group": "t-5"
  },
  {
   "id": "db01-01",
   "group": "db01",
   "lv": 2,
   "type": "fill",
   "title": "建库和建表",
   "task": "建一个库 school，再建表 student（id 主键自增、name、age、score）。写出两条 SQL。",
   "answer": [
    "create database school; use school; create table student (id int primary key auto_increment, name varchar(20), age int, score decimal(5,1))"
   ],
   "explain": "先 CREATE DATABASE 再 USE，然后 CREATE TABLE 定义字段和类型。",
   "hintTip": "关键：`CREATE DATABASE school; USE school; CREATE TABLE student (...);`",
   "hints": [
    {
     "t": "建库",
     "where": "CREATE DATABASE school;",
     "why": "然后 USE school 切进去"
    },
    {
     "t": "主键自增",
     "where": "id INT PRIMARY KEY AUTO_INCREMENT",
     "why": "每行自动编号"
    },
    {
     "t": "类型选择",
     "where": "name VARCHAR(20)、age INT、score DECIMAL(5,1)",
     "why": "分数带小数用 DECIMAL"
    },
    {
     "t": "怎么自查",
     "where": "DESC student 看结构",
     "why": "字段和类型都对"
    },
    {
     "t": "常见坑",
     "where": "库名和表名用中文或空格",
     "why": "需要反引号，容易踩坑，建议英文"
    }
   ],
   "terms": [
    {
     "cn": "建库",
     "en": "CREATE DATABASE",
     "what": "创建数据库。",
     "use": "school"
    },
    {
     "cn": "建表",
     "en": "CREATE TABLE",
     "what": "定义表结构。",
     "use": "student"
    },
    {
     "cn": "主键自增",
     "en": "AUTO_INCREMENT",
     "what": "自动编号。",
     "use": "id"
    }
   ],
   "topic": "建库建表",
   "topicKey": "db01"
  },
  {
   "id": "db01-02",
   "group": "db01",
   "lv": 2,
   "type": "fill",
   "title": "插入 5 条数据",
   "task": "往 student 表插入 5 条学生记录（姓名、年龄、分数）。写出其中一条插入语句。",
   "answer": [
    "insert into student (name, age, score) values ('小明', 18, 88.5)"
   ],
   "explain": "INSERT INTO 表 (列) VALUES (值)；字符串加单引号，数字不加。",
   "hintTip": "示例：`INSERT INTO student (name, age, score) VALUES ('小明', 18, 88.5);`",
   "hints": [
    {
     "t": "结构",
     "where": "INSERT INTO 表 (列) VALUES (值)",
     "why": "列和值一一对应"
    },
    {
     "t": "引号",
     "where": "字符串 '小明'，数字 88.5",
     "why": "别给数字加引号"
    },
    {
     "t": "批量插入",
     "where": "VALUES (...), (...), (...)",
     "why": "一次插多条更快"
    },
    {
     "t": "怎么自查",
     "where": "SELECT COUNT(*) 应是 5",
     "why": "条数对"
    },
    {
     "t": "常见坑",
     "where": "列数和值数不一致",
     "why": "会报 Column count doesn't match"
    }
   ],
   "terms": [
    {
     "cn": "插入",
     "en": "INSERT INTO",
     "what": "新增数据。",
     "use": "加学生"
    },
    {
     "cn": "值",
     "en": "VALUES",
     "what": "具体数据。",
     "use": "按列顺序"
    },
    {
     "cn": "批量",
     "en": "多组括号",
     "what": "一次插多行。",
     "use": "初始化数据"
    }
   ],
   "topic": "建库建表",
   "topicKey": "db01"
  },
  {
   "id": "db01-03",
   "group": "db01",
   "lv": 1,
   "type": "fill",
   "title": "查看全部数据",
   "task": "查看 student 表所有行、所有列，SQL 怎么写？",
   "answer": [
    "select * from student"
   ],
   "explain": "SELECT * FROM 表名。",
   "hintTip": "答案是 `SELECT * FROM student;`",
   "hints": [
    {
     "t": "语法",
     "where": "SELECT * FROM student",
     "why": "* 是所有列"
    },
    {
     "t": "只看某几列",
     "where": "SELECT name, score FROM student",
     "why": "列名逗号分隔"
    },
    {
     "t": "限制条数",
     "where": "LIMIT 10",
     "why": "数据多时先看几条"
    },
    {
     "t": "怎么自查",
     "where": "返回 5 行 4 列",
     "why": "和你插入的对得上"
    },
    {
     "t": "常见坑",
     "where": "生产环境乱用 *",
     "why": "数据量大时会拖慢"
    }
   ],
   "terms": [
    {
     "cn": "查询",
     "en": "SELECT",
     "what": "取数据。",
     "use": "看全部"
    },
    {
     "cn": "所有列",
     "en": "*",
     "what": "通配符。",
     "use": "调试方便"
    },
    {
     "cn": "来源",
     "en": "FROM",
     "what": "哪张表。",
     "use": "student"
    }
   ],
   "topic": "建库建表",
   "topicKey": "db01"
  },
  {
   "id": "db01-04",
   "group": "db01",
   "lv": 2,
   "type": "fill",
   "title": "加一列",
   "task": "给 student 表加一列 class（班级，最长 20 字符），SQL 怎么写？",
   "answer": [
    "alter table student add class varchar(20)"
   ],
   "explain": "ALTER TABLE 表 ADD 列名 类型。",
   "hintTip": "答案是 `ALTER TABLE student ADD class VARCHAR(20);`",
   "hints": [
    {
     "t": "改表结构",
     "where": "ALTER TABLE",
     "why": "加列/改类型/删列都用它"
    },
    {
     "t": "加列",
     "where": "ADD class VARCHAR(20)",
     "why": "列名 + 类型"
    },
    {
     "t": "默认值",
     "where": "DEFAULT '未分班'",
     "why": "老数据会有默认值"
    },
    {
     "t": "怎么自查",
     "where": "DESC student 能看到新列",
     "why": "类型正确"
    },
    {
     "t": "常见坑",
     "where": "对已有数据加 NOT NULL 又没默认值",
     "why": "会报错"
    }
   ],
   "terms": [
    {
     "cn": "改表",
     "en": "ALTER TABLE",
     "what": "修改表结构。",
     "use": "加列"
    },
    {
     "cn": "加列",
     "en": "ADD",
     "what": "新增字段。",
     "use": "class"
    },
    {
     "cn": "类型",
     "en": "VARCHAR(20)",
     "what": "变长字符串。",
     "use": "班级名"
    }
   ],
   "topic": "建库建表",
   "topicKey": "db01"
  },
  {
   "id": "db01-05",
   "group": "db01",
   "lv": 3,
   "type": "choice",
   "title": "超长名字会怎样",
   "task": "name 列是 VARCHAR(20)，插入一个 30 个字的姓名，会发生什么？",
   "options": [
    "报错（数据过长），插入失败",
    "自动截断成 20 个字，插入成功",
    "自动扩容到 30",
    "忽略这一列继续插入"
   ],
   "correct": 0,
   "explain": "严格模式下会报 Data too long；非严格模式可能截断，但那是隐患不是特性。",
   "hints": [
    {
     "t": "严格模式",
     "where": "MySQL 5.7+ 默认严格",
     "why": "超长就报错"
    },
    {
     "t": "非严格模式",
     "where": "可能截断并警告",
     "why": "数据悄悄变了，很危险"
    },
    {
     "t": "正确做法",
     "where": "评估长度、放大 VARCHAR",
     "why": "或前端限制输入"
    },
    {
     "t": "怎么自查",
     "where": "插入后 SELECT 看是否完整",
     "why": "被截断说明模式宽松"
    },
    {
     "t": "常见坑",
     "where": "以为会自动扩容",
     "why": "不会"
    }
   ],
   "terms": [
    {
     "cn": "长度限制",
     "en": "VARCHAR(20)",
     "what": "最多 20 字符。",
     "use": "姓名"
    },
    {
     "cn": "严格模式",
     "en": "STRICT",
     "what": "超长直接报错。",
     "use": "推荐开启"
    },
    {
     "cn": "截断",
     "en": "truncate",
     "what": "悄悄截掉多余部分。",
     "use": "隐患"
    }
   ],
   "topic": "建库建表",
   "topicKey": "db01"
  },
  {
   "id": "db02-01",
   "group": "db02",
   "lv": 2,
   "type": "fill",
   "title": "分数 ≥ 80",
   "task": "查出 student 表里所有分数 ≥ 80 的学生，SQL 怎么写？",
   "answer": [
    "select * from student where score >= 80"
   ],
   "explain": "WHERE 加条件，>= 表示大于等于。",
   "hintTip": "答案是 `SELECT * FROM student WHERE score >= 80;`",
   "hints": [
    {
     "t": "条件",
     "where": "WHERE score >= 80",
     "why": ">= 是大于等于"
    },
    {
     "t": "只要姓名",
     "where": "SELECT name FROM ...",
     "why": "减少列"
    },
    {
     "t": "排序更好读",
     "where": "ORDER BY score DESC",
     "why": "高分在前"
    },
    {
     "t": "怎么自查",
     "where": "返回的行分数都不小于 80",
     "why": "有一条低于 80 就写错了"
    },
    {
     "t": "常见坑",
     "where": "把 >= 写成 =>",
     "why": "语法错误"
    }
   ],
   "terms": [
    {
     "cn": "条件",
     "en": "WHERE",
     "what": "筛选行。",
     "use": "分数"
    },
    {
     "cn": "比较",
     "en": ">=",
     "what": "大于等于。",
     "use": "≥80"
    },
    {
     "cn": "排序",
     "en": "ORDER BY",
     "what": "按列排。",
     "use": "成绩排名"
    }
   ],
   "topic": "查询",
   "topicKey": "db02"
  },
  {
   "id": "db02-02",
   "group": "db02",
   "lv": 3,
   "type": "fill",
   "title": "年龄最大的学生",
   "task": "找出年龄最大的那个学生（姓名和年龄），SQL 怎么写？",
   "answer": [
    "select name, age from student order by age desc limit 1"
   ],
   "explain": "ORDER BY age DESC 让最大年龄排第一，LIMIT 1 只取一条。",
   "hintTip": "答案是 `SELECT name, age FROM student ORDER BY age DESC LIMIT 1;`",
   "hints": [
    {
     "t": "排序",
     "where": "ORDER BY age DESC",
     "why": "年龄大的在前"
    },
    {
     "t": "只取一条",
     "where": "LIMIT 1",
     "why": "取第一个"
    },
    {
     "t": "另一种写法",
     "where": "WHERE age = (SELECT MAX(age) …)",
     "why": "并列最大时能取多个"
    },
    {
     "t": "怎么自查",
     "where": "结果只有一行且年龄最大",
     "why": "不是最大的就是排序写反"
    },
    {
     "t": "常见坑",
     "where": "只写 MAX(age)",
     "why": "那样拿不到姓名"
    }
   ],
   "terms": [
    {
     "cn": "降序",
     "en": "DESC",
     "what": "从大到小。",
     "use": "最大年龄"
    },
    {
     "cn": "限制",
     "en": "LIMIT 1",
     "what": "只要一条。",
     "use": "取第一名"
    },
    {
     "cn": "子查询",
     "en": "MAX(age)",
     "what": "最大值的另一种取法。",
     "use": "并列情况"
    }
   ],
   "topic": "查询",
   "topicKey": "db02"
  },
  {
   "id": "db02-03",
   "group": "db02",
   "lv": 2,
   "type": "fill",
   "title": "姓李的同学",
   "task": "查出所有姓「李」的学生，SQL 怎么写？",
   "answer": [
    "select * from student where name like '李%'"
   ],
   "explain": "LIKE '李%' 表示以李开头，% 匹配任意多个字符。",
   "hintTip": "答案是 `SELECT * FROM student WHERE name LIKE '李%';`",
   "hints": [
    {
     "t": "模糊查询",
     "where": "LIKE",
     "why": "配合通配符"
    },
    {
     "t": "% 的位置",
     "where": "'李%' 是开头，'%李' 是结尾",
     "why": "% 表示任意字符"
    },
    {
     "t": "包含",
     "where": "'%李%'",
     "why": "出现在任意位置"
    },
    {
     "t": "怎么自查",
     "where": "结果里的姓名都以李开头",
     "why": "有别的姓说明写成了 %李%"
    },
    {
     "t": "常见坑",
     "where": "用了 = 而不是 LIKE",
     "why": "= 是精确匹配"
    }
   ],
   "terms": [
    {
     "cn": "模糊匹配",
     "en": "LIKE",
     "what": "按模式匹配。",
     "use": "姓氏"
    },
    {
     "cn": "通配符",
     "en": "%",
     "what": "任意多个字符。",
     "use": "'李%'"
    },
    {
     "cn": "精确匹配",
     "en": "=",
     "what": "完全相同。",
     "use": "别混用"
    }
   ],
   "topic": "查询",
   "topicKey": "db02"
  },
  {
   "id": "db02-04",
   "group": "db02",
   "lv": 3,
   "type": "fill",
   "title": "前 3 名",
   "task": "按分数从高到低，取前 3 名学生，SQL 怎么写？",
   "answer": [
    "select * from student order by score desc limit 3"
   ],
   "explain": "ORDER BY + LIMIT 就是分页取前 N。",
   "hintTip": "答案是 `SELECT * FROM student ORDER BY score DESC LIMIT 3;`",
   "hints": [
    {
     "t": "排序",
     "where": "ORDER BY score DESC",
     "why": "高分在前"
    },
    {
     "t": "取前 3",
     "where": "LIMIT 3",
     "why": "只返回三条"
    },
    {
     "t": "同分处理",
     "where": "可加第二排序键",
     "why": "ORDER BY score DESC, age DESC"
    },
    {
     "t": "怎么自查",
     "where": "返回 3 行且分数递减",
     "why": "分数顺序乱就是没排序"
    },
    {
     "t": "常见坑",
     "where": "LIMIT 放在 ORDER BY 前面",
     "why": "语法错误"
    }
   ],
   "terms": [
    {
     "cn": "排序",
     "en": "ORDER BY",
     "what": "按列排序。",
     "use": "降序"
    },
    {
     "cn": "取前几条",
     "en": "LIMIT",
     "what": "限制返回数量。",
     "use": "前 3 名"
    },
    {
     "cn": "多列排序",
     "en": "score, age",
     "what": "先按第一个，相同再看第二个。",
     "use": "同分"
    }
   ],
   "topic": "查询",
   "topicKey": "db02"
  },
  {
   "id": "db02-05",
   "group": "db02",
   "lv": 4,
   "type": "fill",
   "title": "分页：第 2 页",
   "task": "每页 2 条，查第 2 页，SQL 怎么写？",
   "answer": [
    "select * from student limit 2, 2",
    "select * from student limit 2 offset 2"
   ],
   "explain": "LIMIT 偏移量, 条数。第 2 页偏移 = (2-1)×2 = 2。",
   "hintTip": "答案是 `SELECT * FROM student LIMIT 2, 2;`",
   "hints": [
    {
     "t": "语法",
     "where": "LIMIT 偏移, 条数",
     "why": "先跳过后取"
    },
    {
     "t": "算偏移",
     "where": "(页码-1)×每页数",
     "why": "第 2 页 = 2"
    },
    {
     "t": "另一种写法",
     "where": "LIMIT 2 OFFSET 2",
     "why": "语义更清楚"
    },
    {
     "t": "怎么自查",
     "where": "结果应该是第 3、4 条记录",
     "why": "不是第 1、2 条"
    },
    {
     "t": "常见坑",
     "where": "写成 LIMIT 2",
     "why": "那只是取前两条"
    }
   ],
   "terms": [
    {
     "cn": "分页",
     "en": "LIMIT",
     "what": "跳过 + 取几条。",
     "use": "翻页"
    },
    {
     "cn": "偏移量",
     "en": "offset",
     "what": "跳过多少条。",
     "use": "(页-1)×每页"
    },
    {
     "cn": "每页数",
     "en": "page size",
     "what": "一页几条。",
     "use": "2 条"
    }
   ],
   "topic": "查询",
   "topicKey": "db02"
  },
  {
   "id": "db03-01",
   "group": "db03",
   "lv": 3,
   "type": "fill",
   "title": "60 分以下加 5 分",
   "task": "把所有 60 分以下的分数加 5 分，SQL 怎么写？",
   "answer": [
    "update student set score = score + 5 where score < 60"
   ],
   "explain": "UPDATE 可以基于原值计算，WHERE 限定范围。",
   "hintTip": "答案是 `UPDATE student SET score = score + 5 WHERE score < 60;`",
   "hints": [
    {
     "t": "思路",
     "where": "SET score = score + 5",
     "why": "在原来的基础上加"
    },
    {
     "t": "范围",
     "where": "WHERE score < 60",
     "why": "只改不及格的"
    },
    {
     "t": "安全习惯",
     "where": "先 SELECT 看会改几行",
     "why": "确认范围"
    },
    {
     "t": "怎么自查",
     "where": "查一遍发现没有低于 60 的了",
     "why": "59 应变成 64"
    },
    {
     "t": "常见坑",
     "where": "漏 WHERE 全表加 5",
     "why": "事故"
    }
   ],
   "terms": [
    {
     "cn": "更新",
     "en": "UPDATE",
     "what": "改数据。",
     "use": "加分"
    },
    {
     "cn": "自增",
     "en": "score + 5",
     "what": "基于原值计算。",
     "use": "统一加"
    },
    {
     "cn": "范围",
     "en": "WHERE",
     "what": "限定行。",
     "use": "只改一部分"
    }
   ],
   "topic": "增删改与统计",
   "topicKey": "db03"
  },
  {
   "id": "db03-02",
   "group": "db03",
   "lv": 3,
   "type": "fill",
   "title": "删掉测试数据",
   "task": "删掉所有姓「测试」的学生，SQL 怎么写？",
   "answer": [
    "delete from student where name like '测试%'"
   ],
   "explain": "DELETE FROM 表 WHERE 条件；姓测试用 LIKE '测试%'。",
   "hintTip": "答案是 `DELETE FROM student WHERE name LIKE '测试%';`",
   "hints": [
    {
     "t": "语法",
     "where": "DELETE FROM student",
     "why": "从哪张表删"
    },
    {
     "t": "条件",
     "where": "WHERE name LIKE '测试%'",
     "why": "姓测试"
    },
    {
     "t": "先查再删",
     "where": "SELECT 确认范围",
     "why": "避免误删"
    },
    {
     "t": "怎么自查",
     "where": "再查一次应该没有匹配行",
     "why": "条数变少"
    },
    {
     "t": "常见坑",
     "where": "漏 WHERE",
     "why": "整张表清空"
    }
   ],
   "terms": [
    {
     "cn": "删除",
     "en": "DELETE",
     "what": "删数据行。",
     "use": "清理测试"
    },
    {
     "cn": "条件",
     "en": "WHERE",
     "what": "限定范围。",
     "use": "必须写"
    },
    {
     "cn": "匹配",
     "en": "LIKE",
     "what": "模糊匹配。",
     "use": "姓测试"
    }
   ],
   "topic": "增删改与统计",
   "topicKey": "db03"
  },
  {
   "id": "db03-03",
   "group": "db03",
   "lv": 3,
   "type": "fill",
   "title": "总人数、平均分、最高分",
   "task": "一条 SQL 同时查出总人数、平均分、最高分。",
   "answer": [
    "select count(*), avg(score), max(score) from student"
   ],
   "explain": "三个聚合函数放同一行 SELECT 里。",
   "hintTip": "答案是 `SELECT COUNT(*), AVG(score), MAX(score) FROM student;`",
   "hints": [
    {
     "t": "三个函数",
     "where": "COUNT(*)、AVG(score)、MAX(score)",
     "why": "各算一个值"
    },
    {
     "t": "列名",
     "where": "可以用 AS 起名",
     "why": "COUNT(*) AS 人数"
    },
    {
     "t": "平均分小数",
     "where": "AVG 返回多位小数",
     "why": "可 ROUND 一下"
    },
    {
     "t": "怎么自查",
     "where": "人数等于插入条数",
     "why": "平均分在分数区间内"
    },
    {
     "t": "常见坑",
     "where": "AVG 算进 NULL",
     "why": "AVG 会自动忽略 NULL，条数用 COUNT(*)"
    }
   ],
   "terms": [
    {
     "cn": "计数",
     "en": "COUNT(*)",
     "what": "行数。",
     "use": "总人数"
    },
    {
     "cn": "平均",
     "en": "AVG(score)",
     "what": "平均值。",
     "use": "平均分"
    },
    {
     "cn": "最大",
     "en": "MAX(score)",
     "what": "最大值。",
     "use": "最高分"
    }
   ],
   "topic": "增删改与统计",
   "topicKey": "db03"
  },
  {
   "id": "db03-04",
   "group": "db03",
   "lv": 4,
   "type": "fill",
   "title": "按班级统计",
   "task": "按班级统计人数和平均分，SQL 怎么写？",
   "answer": [
    "select class, count(*), avg(score) from student group by class"
   ],
   "explain": "GROUP BY 按班级分组，聚合函数对每组计算。",
   "hintTip": "答案是 `SELECT class, COUNT(*), AVG(score) FROM student GROUP BY class;`",
   "hints": [
    {
     "t": "分组",
     "where": "GROUP BY class",
     "why": "按班级归组"
    },
    {
     "t": "聚合",
     "where": "COUNT(*) 和 AVG(score)",
     "why": "每组算一次"
    },
    {
     "t": "给结果起名",
     "where": "AS 人数, AS 平均分",
     "why": "更直观"
    },
    {
     "t": "怎么自查",
     "where": "每组人数之和 = 总人数",
     "why": "对不上说明有 NULL 班级"
    },
    {
     "t": "常见坑",
     "where": "SELECT 里的列没在 GROUP BY 里",
     "why": "严格模式会报错"
    }
   ],
   "terms": [
    {
     "cn": "分组",
     "en": "GROUP BY",
     "what": "按列分组。",
     "use": "班级"
    },
    {
     "cn": "聚合",
     "en": "COUNT/AVG",
     "what": "每组算一个值。",
     "use": "人数/均分"
    },
    {
     "cn": "别名",
     "en": "AS",
     "what": "给结果列起名。",
     "use": "报告"
    }
   ],
   "topic": "增删改与统计",
   "topicKey": "db03"
  },
  {
   "id": "db03-05",
   "group": "db03",
   "lv": 4,
   "type": "fill",
   "title": "平均分超 80 的班级",
   "task": "找出平均分超过 80 的班级，SQL 怎么写？",
   "answer": [
    "select class, avg(score) from student group by class having avg(score) > 80"
   ],
   "explain": "分组后的过滤用 HAVING，不能用 WHERE。",
   "hintTip": "答案是 `SELECT class, AVG(score) FROM student GROUP BY class HAVING AVG(score) > 80;`",
   "hints": [
    {
     "t": "为什么不能 WHERE",
     "where": "WHERE 在分组前执行",
     "why": "那时还没算出平均分"
    },
    {
     "t": "用 HAVING",
     "where": "GROUP BY 之后",
     "why": "过滤聚合结果"
    },
    {
     "t": "别名",
     "where": "HAVING 里有的库不认别名",
     "why": "直接写 AVG(score) 最稳"
    },
    {
     "t": "怎么自查",
     "where": "结果平均分都 > 80",
     "why": "有低于的说明写成了 WHERE"
    },
    {
     "t": "常见坑",
     "where": "HAVING 放 WHERE 前面",
     "why": "语法顺序固定"
    }
   ],
   "terms": [
    {
     "cn": "分组过滤",
     "en": "HAVING",
     "what": "过滤分组结果。",
     "use": "均分>80"
    },
    {
     "cn": "行过滤",
     "en": "WHERE",
     "what": "过滤原始行。",
     "use": "分组前"
    },
    {
     "cn": "聚合",
     "en": "AVG",
     "what": "求平均。",
     "use": "班级均分"
    }
   ],
   "topic": "增删改与统计",
   "topicKey": "db03"
  },
  {
   "id": "db04-01",
   "group": "db04",
   "lv": 4,
   "type": "choice",
   "title": "学生-课程-成绩三张表",
   "task": "「学生-课程-成绩」应该怎么设计最合理？",
   "options": [
    "student、course、score 三张表，score 里存 student_id、course_id、分数",
    "一张表里把所有课程写成列",
    "只建学生表，成绩放 JSON",
    "每个学生一张表"
   ],
   "correct": 0,
   "explain": "多对多关系需要中间表：score 表连接学生和课程，避免重复存储。",
   "hints": [
    {
     "t": "关系类型",
     "where": "学生和课程是多对多",
     "why": "需要中间表"
    },
    {
     "t": "中间表存什么",
     "where": "两个外键 + 成绩",
     "why": "score(student_id, course_id, score)"
    },
    {
     "t": "为什么不写列",
     "where": "课程一变就要改表结构",
     "why": "扩展性差"
    },
    {
     "t": "怎么自查",
     "where": "新增课程只需插一行 course",
     "why": "不用改表"
    },
    {
     "t": "常见坑",
     "where": "把课程名直接存成绩表",
     "why": "改名/重复都要改很多地方"
    }
   ],
   "terms": [
    {
     "cn": "多对多",
     "en": "many-to-many",
     "what": "两边都能对应多个。",
     "use": "学生与课程"
    },
    {
     "cn": "中间表",
     "en": "junction table",
     "what": "连接两张表。",
     "use": "score"
    },
    {
     "cn": "外键",
     "en": "FOREIGN KEY",
     "what": "指向另一张表的主键。",
     "use": "student_id"
    }
   ],
   "topic": "表设计",
   "topicKey": "db04"
  },
  {
   "id": "db04-02",
   "group": "db04",
   "lv": 4,
   "type": "choice",
   "title": "订单-商品设计",
   "task": "「一个订单多个商品」应该怎么存？",
   "options": [
    "orders 表 + order_items 表（订单号、商品号、数量、单价）",
    "orders 表里存一串商品名",
    "每个商品一行订单号",
    "只存订单总价"
   ],
   "correct": 0,
   "explain": "一对多要拆成主表 + 明细表，明细表记录每件商品的数量和当时单价。",
   "hints": [
    {
     "t": "主表和明细",
     "where": "orders 存订单信息，order_items 存每一件",
     "why": "一对多"
    },
    {
     "t": "为什么要存单价",
     "where": "商品以后会涨价",
     "why": "订单要保留当时价格"
    },
    {
     "t": "总价怎么来",
     "where": "明细里 SUM(数量×单价)",
     "why": "不单独存，避免不一致"
    },
    {
     "t": "怎么自查",
     "where": "一个订单能查到多行明细",
     "why": "每行对应一个商品"
    },
    {
     "t": "常见坑",
     "where": "总价和明细对不上",
     "why": "冗余字段要同步更新"
    }
   ],
   "terms": [
    {
     "cn": "明细表",
     "en": "order_items",
     "what": "订单里的每件商品。",
     "use": "一对多"
    },
    {
     "cn": "冗余价格",
     "en": "单价快照",
     "what": "下单时的价格。",
     "use": "防止变价"
    },
    {
     "cn": "汇总",
     "en": "SUM",
     "what": "算总价。",
     "use": "统计"
    }
   ],
   "topic": "表设计",
   "topicKey": "db04"
  },
  {
   "id": "db04-03",
   "group": "db04",
   "lv": 4,
   "type": "choice",
   "title": "哪里可能重复存储",
   "task": "设计里出现「同一份数据在多处存储」，最主要的风险是什么？",
   "options": [
    "更新不同步，出现矛盾数据",
    "占用硬盘",
    "查询变慢",
    "没办法备份"
   ],
   "correct": 0,
   "explain": "冗余本身不是错，但没人维护就会不一致；能用关联查出来的就别存两份。",
   "hints": [
    {
     "t": "典型例子",
     "where": "订单里存商品名 + 商品表也有",
     "why": "改名后两边不一致"
    },
    {
     "t": "解决办法",
     "where": "只存 id，名字靠 JOIN",
     "why": "单一数据源"
    },
    {
     "t": "什么时候可以冗余",
     "where": "性能需要 + 有同步机制",
     "why": "比如统计缓存"
    },
    {
     "t": "怎么自查",
     "where": "改一处后另一处是否跟着变",
     "why": "不会变就是隐患"
    },
    {
     "t": "常见坑",
     "where": "为了省事到处复制字段",
     "why": "后期维护灾难"
    }
   ],
   "terms": [
    {
     "cn": "冗余",
     "en": "redundancy",
     "what": "同一数据存多份。",
     "use": "谨慎使用"
    },
    {
     "cn": "一致性",
     "en": "consistency",
     "what": "各处数据一致。",
     "use": "冗余的风险"
    },
    {
     "cn": "关联查询",
     "en": "JOIN",
     "what": "靠 id 取名字。",
     "use": "避免冗余"
    }
   ],
   "topic": "表设计",
   "topicKey": "db04"
  },
  {
   "id": "db04-04",
   "group": "db04",
   "lv": 4,
   "type": "choice",
   "title": "给 article 表加索引",
   "task": "经常按分类查 article 表，应该怎么做？",
   "options": [
    "在 category 列上建索引",
    "把所有列都建索引",
    "不需要索引",
    "把表拆成多个文件"
   ],
   "correct": 0,
   "explain": "经常出现在 WHERE / JOIN 的列适合建索引；索引太多会拖慢写入。",
   "hints": [
    {
     "t": "索引给谁",
     "where": "经常查询的列",
     "why": "category"
    },
    {
     "t": "怎么建",
     "where": "CREATE INDEX idx_cat ON article(category)",
     "why": "一条命令"
    },
    {
     "t": "代价",
     "where": "写入变慢、占空间",
     "why": "别乱加"
    },
    {
     "t": "怎么自查",
     "where": "EXPLAIN 看是否走索引",
     "why": "type 不是 ALL"
    },
    {
     "t": "常见坑",
     "where": "每列都建",
     "why": "维护成本高"
    }
   ],
   "terms": [
    {
     "cn": "索引",
     "en": "INDEX",
     "what": "加速查询。",
     "use": "category"
    },
    {
     "cn": "建索引",
     "en": "CREATE INDEX",
     "what": "创建索引。",
     "use": "常用列"
    },
    {
     "cn": "执行计划",
     "en": "EXPLAIN",
     "what": "看是否用索引。",
     "use": "验证"
    }
   ],
   "topic": "表设计",
   "topicKey": "db04"
  },
  {
   "id": "db05-01",
   "group": "db05",
   "lv": 4,
   "type": "choice",
   "title": "Python 连 MySQL",
   "task": "用 Python 连上 school 库查出所有学生，正确的库和写法是？",
   "options": [
    "pymysql.connect(...) 拿到连接，再 cursor.execute('SELECT * FROM student')",
    "直接 open('school')",
    "用 requests 请求数据库",
    "用 print 打开数据库"
   ],
   "correct": 0,
   "explain": "pymysql 是常用驱动：connect → cursor → execute → fetchall。",
   "hints": [
    {
     "t": "驱动",
     "where": "pip install pymysql",
     "why": "纯 Python 实现"
    },
    {
     "t": "流程",
     "where": "连接 → 游标 → 执行 → 取结果",
     "why": "四步"
    },
    {
     "t": "关闭",
     "where": "cursor.close() / conn.close()",
     "why": "或用 with"
    },
    {
     "t": "怎么自查",
     "where": "能打印出 5 行数据",
     "why": "字段也对"
    },
    {
     "t": "常见坑",
     "where": "忘了 commit",
     "why": "增删改不生效"
    }
   ],
   "terms": [
    {
     "cn": "驱动",
     "en": "pymysql",
     "what": "连 MySQL 的库。",
     "use": "Python 访问"
    },
    {
     "cn": "游标",
     "en": "cursor",
     "what": "执行 SQL 的对象。",
     "use": "execute"
    },
    {
     "cn": "取结果",
     "en": "fetchall",
     "what": "拿到所有行。",
     "use": "查询后"
    }
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  },
  {
   "id": "db05-02",
   "group": "db05",
   "lv": 4,
   "type": "fill",
   "title": "写 add_student 函数",
   "task": "写一个函数 add_student(name, score)，往 student 表插入一条记录。写出关键代码。",
   "answer": [
    "def add_student(name, score): cursor.execute('insert into student (name, score) values (%s, %s)', (name, score)) conn.commit()"
   ],
   "explain": "用参数化占位符 %s，不要拼字符串；插入后要 commit。",
   "hintTip": "关键：`cursor.execute('INSERT INTO student (name, score) VALUES (%s, %s)', (name, score)); conn.commit()`",
   "hints": [
    {
     "t": "函数签名",
     "where": "def add_student(name, score):",
     "why": "两个参数"
    },
    {
     "t": "参数化",
     "where": "占位符 %s + 元组传参",
     "why": "防注入"
    },
    {
     "t": "提交",
     "where": "conn.commit()",
     "why": "不提交不生效"
    },
    {
     "t": "怎么自查",
     "where": "调用后 SELECT 能看到新行",
     "why": "条数 +1"
    },
    {
     "t": "常见坑",
     "where": "用 f-string 拼 SQL",
     "why": "SQL 注入风险"
    }
   ],
   "terms": [
    {
     "cn": "函数",
     "en": "def",
     "what": "封装插入逻辑。",
     "use": "复用"
    },
    {
     "cn": "参数化",
     "en": "%s",
     "what": "占位符。",
     "use": "防注入"
    },
    {
     "cn": "提交",
     "en": "commit",
     "what": "确认改动。",
     "use": "写入后"
    }
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  },
  {
   "id": "db05-03",
   "group": "db05",
   "lv": 4,
   "type": "fill",
   "title": "按班级统计的函数",
   "task": "写一个函数 class_report()，按班级统计人数和平均分并打印。SQL 部分怎么写？",
   "answer": [
    "select class, count(*), avg(score) from student group by class"
   ],
   "explain": "和前面手写 SQL 一样，Python 里只是 execute + fetchall。",
   "hintTip": "SQL：`SELECT class, COUNT(*), AVG(score) FROM student GROUP BY class`",
   "hints": [
    {
     "t": "SQL 部分",
     "where": "GROUP BY class",
     "why": "按班级"
    },
    {
     "t": "Python 部分",
     "where": "fetchall 再 for 打印",
     "why": "逐行输出"
    },
    {
     "t": "格式化",
     "where": "f-string 对齐输出",
     "why": "报告更好看"
    },
    {
     "t": "怎么自查",
     "where": "每班一行，人数之和等于总数",
     "why": "对得上"
    },
    {
     "t": "常见坑",
     "where": "把 SQL 写成字符串拼接",
     "why": "没必要且有风险"
    }
   ],
   "terms": [
    {
     "cn": "分组查询",
     "en": "GROUP BY",
     "what": "按班级统计。",
     "use": "报告"
    },
    {
     "cn": "遍历结果",
     "en": "for row in rows",
     "what": "逐行处理。",
     "use": "打印"
    },
    {
     "cn": "格式化",
     "en": "f-string",
     "what": "输出整齐。",
     "use": "报告"
    }
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  },
  {
   "id": "db05-04",
   "group": "db05",
   "lv": 5,
   "type": "choice",
   "title": "事务扣库存",
   "task": "用事务实现「扣库存，库存不足就回滚」，正确顺序是？",
   "options": [
    "BEGIN → UPDATE 库存 -1 → 检查受影响行数，为 0 则 ROLLBACK，否则 COMMIT",
    "UPDATE 后直接 COMMIT",
    "先 COMMIT 再检查",
    "不用事务，出错再说"
   ],
   "correct": 0,
   "explain": "事务保证要么全成功要么全失败；受影响行数为 0 说明条件没命中，应回滚。",
   "hints": [
    {
     "t": "事务边界",
     "where": "BEGIN 开始，COMMIT 结束",
     "why": "中间出错 ROLLBACK"
    },
    {
     "t": "怎么判断库存不足",
     "where": "UPDATE ... WHERE stock > 0 的影响行数",
     "why": "0 表示没扣到"
    },
    {
     "t": "回滚",
     "where": "ROLLBACK",
     "why": "撤销这次改动"
    },
    {
     "t": "怎么自查",
     "where": "库存不足时数据没变",
     "why": "够时库存减一"
    },
    {
     "t": "常见坑",
     "where": "忘了判断影响行数",
     "why": "扣成负数"
    }
   ],
   "terms": [
    {
     "cn": "事务",
     "en": "TRANSACTION",
     "what": "全成功或全失败。",
     "use": "扣库存"
    },
    {
     "cn": "提交",
     "en": "COMMIT",
     "what": "确认。",
     "use": "成功后"
    },
    {
     "cn": "回滚",
     "en": "ROLLBACK",
     "what": "撤销。",
     "use": "失败时"
    }
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  },
  {
   "id": "db05-05",
   "group": "db05",
   "lv": 5,
   "type": "choice",
   "title": "SQL 注入演示",
   "task": "为什么「用字符串拼 SQL」很危险？",
   "options": [
    "用户输入可以改变 SQL 结构，比如输入 ' OR 1=1 -- 就能绕过条件",
    "只是慢一点",
    "会让数据库崩溃",
    "没有影响"
   ],
   "correct": 0,
   "explain": "拼接让输入变成代码的一部分；参数化把输入当纯数据，结构不会被改变。",
   "hints": [
    {
     "t": "原理",
     "where": "输入被当成 SQL 代码",
     "why": "结构可被改写"
    },
    {
     "t": "经典例子",
     "where": "' OR 1=1 --",
     "why": "条件恒真"
    },
    {
     "t": "正确做法",
     "where": "参数化查询（%s / ?）",
     "why": "输入只当数据"
    },
    {
     "t": "怎么自查",
     "where": "输入带引号的名字应原样存进去",
     "why": "不会报错也不会绕过"
    },
    {
     "t": "常见坑",
     "where": "自己写转义函数",
     "why": "不如参数化可靠"
    }
   ],
   "terms": [
    {
     "cn": "SQL 注入",
     "en": "injection",
     "what": "输入改变 SQL 结构。",
     "use": "安全风险"
    },
    {
     "cn": "参数化",
     "en": "%s",
     "what": "输入当数据。",
     "use": "防御"
    },
    {
     "cn": "注释符",
     "en": "--",
     "what": "SQL 注释。",
     "use": "注入常用"
    }
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  },
  {
   "id": "db-proj",
   "group": "db05",
   "lv": 5,
   "type": "choice",
   "title": "项目题：设计一个图书借阅库",
   "task": "要为学校图书馆做一个借阅系统，下面哪个设计方案最合理？",
   "options": [
    "books（书）、students（学生）、borrows（借阅：书 id、学生 id、借出时间、归还时间）三张表，借书时插一行 borrows，还书时更新归还时间",
    "一张大表，把书名、学生名、借书日期都放一起",
    "每本书建一张表，记录谁借过",
    "只记录当前借阅状态，不记历史"
   ],
   "correct": 0,
   "explain": "书和学生是多对多，需要借阅表做中间表；借阅记录要留历史，还书用「归还时间」标记而不是删行。",
   "hints": [
    {
     "t": "先想关系",
     "where": "书和学生是多对多",
     "why": "需要中间表"
    },
    {
     "t": "记录什么",
     "where": "谁、哪本书、什么时候借、什么时候还",
     "why": "四个关键字段"
    },
    {
     "t": "还书怎么处理",
     "where": "更新归还时间，而不是删记录",
     "why": "保留历史"
    },
    {
     "t": "怎么查",
     "where": "未还 = 归还时间为 NULL",
     "why": "设计决定查询写法"
    },
    {
     "t": "怎么自查",
     "where": "能查出「某学生借过哪些书」和「哪些书没还」",
     "why": "两个查询都成立"
    }
   ],
   "terms": [
    {
     "cn": "中间表",
     "en": "borrows",
     "what": "连接书和学生。",
     "use": "借阅记录"
    },
    {
     "cn": "外键",
     "en": "FOREIGN KEY",
     "what": "指向主表主键。",
     "use": "book_id"
    },
    {
     "cn": "空值判断",
     "en": "IS NULL",
     "what": "表示未还。",
     "use": "查在借"
    },
    {
     "cn": "多对多",
     "en": "many-to-many",
     "what": "书和学生互相多。",
     "use": "需要中间表"
    }
   ],
   "steps": [
    "画出三张表及字段（books / students / borrows）",
    "给 borrows 加两个外键（book_id、student_id）",
    "写一条借书 SQL：插入 borrows 记录",
    "写一条还书 SQL：UPDATE borrows SET returned_at = NOW() WHERE id = ?",
    "写查询：某学生当前未还的书（returned_at IS NULL）",
    "写查询：某本书被借过几次（COUNT）"
   ],
   "topic": "程序操作",
   "topicKey": "db05"
  }
 ]
};
