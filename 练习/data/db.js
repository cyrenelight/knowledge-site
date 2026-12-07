window.EXERCISES = window.EXERCISES || {};
window.EXERCISES['db'] = {
 "title": "数据库与 SQL",
 "sub": "20 题 · 查询 / 条件 / 分组 / 连接",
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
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
   ]
  }
 ]
};
