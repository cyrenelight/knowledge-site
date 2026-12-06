# 第 5 课：列表与字典

> 到现在为止，一个变量只能存**一个值**。

## 这一课在整条路的哪里

```
第4课 函数
第5课 列表与字典 ← 你在这里
第6课 文件与异常
```

**这一课之后，你就能"一次处理一批数据"了。**

## 一、为什么需要列表

存 5 个学生的分数：

```python
s1 = 85
s2 = 92
s3 = 78
s4 = 60
s5 = 95
```

**要存 500 个呢？**

```python
scores = [85, 92, 78, 60, 95]
```

**一个变量，装一串数据。**

## 二、列表的基本操作

```python
scores = [85, 92, 78]

scores[0]          # 85   （从 0 开始！）
scores[-1]         # 78   最后一个
len(scores)        # 3    长度
scores[0:2]        # [85, 92]  切片（不含结尾）
```

::: warn 索引从 0 开始
`[85, 92, 78]` 里：

```
索引 0 → 85
索引 1 → 92
索引 2 → 78
```

**取 `scores[3]` 会 IndexError。**
:::

### 增删改

```python
scores = [85, 92]

scores.append(78)      # 末尾加 → [85, 92, 78]
scores.insert(0, 100)  # 插到开头 → [100, 85, 92, 78]
scores[0] = 99         # 改 → [99, 85, 92, 78]
scores.remove(92)      # 删掉值 92
scores.pop()           # 删最后一个
del scores[0]          # 按索引删
```

### 排序与查找

```python
nums = [3, 1, 4, 1, 5]

nums.sort()               # 原地排序 → [1,1,3,4,5]
sorted(nums)              # 返回新列表，不改原列表
nums.sort(reverse=True)   # 倒序
nums.reverse()            # 反转
nums.count(1)             # 统计 1 出现几次
nums.index(4)             # 4 的索引
sum(nums)                 # 求和
max(nums) / min(nums)     # 最大/最小
```

::: warn sort 和 sorted 的区别
```python
a = [3, 1]
b = sorted(a)     # a 不变，b 是新列表
a.sort()          # a 自己被改了
```
:::

## 三、遍历列表

```python
scores = [85, 92, 78]

for s in scores:
    print(s)

# 需要索引时
for i, s in enumerate(scores):
    print(i, s)          # 0 85 / 1 92 / 2 78
```

## 四、列表推导式（Python 特色）

```python
nums = [1, 2, 3, 4, 5]

# 普通写法
result = []
for n in nums:
    if n % 2 == 0:
        result.append(n * 10)

# 推导式
result = [n * 10 for n in nums if n % 2 == 0]
```

**读法：`[要对每个元素做什么 for 元素 in 列表 if 条件]`**

**更短、更快、更 Python。**

## 五、字典：按"名字"取值

列表靠**位置**取值（第 0 个、第 1 个）。

字典靠**键**取值。

```python
student = {
    "name": "张三",
    "age": 18,
    "score": 92
}

student["name"]      # 张三
student["age"]       # 18
```

**键值对：`键: 值`。**

### 常用操作

```python
student["email"] = "a@b.com"      # 新增/修改
del student["age"]                # 删除
"name" in student                 # 判断键存在 → True
student.get("phone", "无")        # 取不到时返回默认值
student.keys()                    # 所有键
student.values()                  # 所有值
student.items()                   # 所有键值对
```

### 遍历

```python
for k, v in student.items():
    print(k, v)
```

::: tip 为什么 get 比 [] 安全
```python
student["phone"]          # 不存在 → KeyError，程序崩
student.get("phone")      # 不存在 → None，不崩
student.get("phone", "")  # 不存在 → 返回 ""
```
:::

## 六、什么时候用列表，什么时候用字典

| 场景 | 用哪个 |
|---|---|
| 一批同类东西（学生成绩） | 列表 |
| 一个东西的多个属性（一个学生的信息） | 字典 |
| 多个东西，每个都有属性 | 列表里装字典 |

**最常用的结构：**

```python
students = [
    {"name": "张三", "score": 92},
    {"name": "李四", "score": 78}
]

for s in students:
    print(f"{s['name']}: {s['score']}")
```

**这个结构几乎每个真实程序里都有。**

## 七、元组与集合（了解）

```python
point = (3, 4)        # 元组：不能改
point[0]              # 3
point[0] = 5          # ❌ 报错

tags = {"python", "vue"}   # 集合：自动去重
nums = [1, 2, 2, 3]
set(nums)             # {1, 2, 3}
```

| 类型 | 特点 | 用在哪 |
|---|---|---|
| 列表 `[]` | 有序、可改 | 大多数场景 |
| 字典 `{}` | 键值对 | 有名字的数据 |
| 元组 `()` | 有序、不可改 | 固定不变的组合（坐标） |
| 集合 `{}` | 无序、不重复 | 去重、判断存在 |

## 八、一个完整例子

```python
students = [
    {"name": "张三", "score": 92},
    {"name": "李四", "score": 58},
    {"name": "王五", "score": 75}
]

# 平均分
total = sum(s["score"] for s in students)
print(f"平均分：{total / len(students):.1f}")

# 及格的人
passed = [s["name"] for s in students if s["score"] >= 60]
print("及格：", passed)

# 排名
ranked = sorted(students, key=lambda s: s["score"], reverse=True)
for i, s in enumerate(ranked, 1):
    print(f"第{i}名 {s['name']} {s['score']}分")
```

**这段代码已经能解决真实的成绩统计需求了。**

## 九、常见错误

| 错误 | 说明 |
|---|---|
| `scores[3]` 越界 | 索引从 0 开始 |
| 遍历列表时删除元素 | 会跳元素，先复制一份 |
| 字典用 `.name` 取值 | 要用 `["name"]` |
| 把列表当字典用 | 结构选错了 |

::: danger 遍历时删除
```python
for s in scores:
    if s < 60:
        scores.remove(s)    # ❌ 会漏掉元素
```

**正确做法**：
```python
scores = [s for s in scores if s >= 60]
```
:::

## 十、课后练习

1. 输入 5 个分数存进列表，输出最高、最低、平均
2. 把列表里的重复元素去掉
3. 统计一段文字里每个字出现的次数（提示：字典）
4. 有一个学生列表（字典组成），按分数从高到低排序输出
5. 找出两个列表的共同元素

## 下一课

数据现在能存在内存里了，但程序一关就没了。

[第 6 课：文件与异常 →](py06-file.html)

