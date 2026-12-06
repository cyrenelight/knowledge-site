# Python 语法速查

> 这一篇是**查语法用的**，不是用来入门的。

::: tip 想系统学 Python
从零开始请走课程：**[Python 学习路线](py00-track.html)**（八课，从装环境到会写类）。

本篇适合"已经会写，忘了某个语法"时来翻。
:::

::: tip 前置知识
先看 [编程语言地图](38-languages.html)。
:::

## 一、变量与类型

```python
name = "张三"          # str
age = 18              # int
score = 92.5          # float
ok = True             # bool
nothing = None        # NoneType

print(type(age))      # <class 'int'>
```

**Python 是动态类型**：变量不声明类型，值有类型。

## 二、字符串

```python
s = "Hello"

s.upper()              # 大写
s.lower()              # 小写
s.strip()              # 去首尾空白
s.replace("l", "L")    # 替换
s.split(",")           # 分割成列表
"-".join(["a","b"])    # 拼接
len(s)                 # 长度

# f-string（最常用）
name = "张三"
f"你好，{name}，明年 {18+1} 岁"
```

::: tip 用 f-string，别用 + 拼接
```python
"你好，" + name        # 容易漏空格
f"你好，{name}"        # 推荐
```
:::

## 三、列表

```python
nums = [3, 1, 4, 1, 5]

nums.append(9)         # 末尾加
nums.insert(0, 0)      # 指定位置插入
nums.remove(1)         # 删除第一个 1
nums.sort()            # 排序（原地）
sorted(nums)           # 返回新列表
nums[::-1]             # 反转
nums[1:3]              # 切片

# 推导式（Python 特色）
squares = [x*x for x in range(10) if x % 2 == 0]
```

::: tip 列表推导式
```python
# 普通写法
result = []
for x in nums:
    if x > 2:
        result.append(x * 2)

# 推导式
result = [x * 2 for x in nums if x > 2]
```
**更短、更快、更 Python。**
:::

## 四、字典

```python
user = {"name": "张三", "age": 18}

user["name"]              # 取值（不存在会报错）
user.get("email", "")     # 取值（不存在返回默认）
user["email"] = "a@b.com" # 赋值
"name" in user            # 判断键存在

for k, v in user.items():
    print(k, v)
```

## 五、条件与循环

```python
if score >= 90:
    level = "优秀"
elif score >= 60:
    level = "及格"
else:
    level = "不及格"

for i in range(5):        # 0~4
    print(i)

for item in nums:
    print(item)

while n > 0:
    n -= 1
```

::: warn 缩进就是语法
Python 用缩进表示代码块，**不能用 Tab 和空格混用**。

报错 `IndentationError` 就是这个问题。
:::

## 六、函数

```python
def add(a, b=0):          # 默认参数
    return a + b

def greet(name, *, upper=False):    # * 之后必须用关键字
    return name.upper() if upper else name

# 可变参数
def total(*args, **kwargs):
    return sum(args)
```

## 七、常用内置函数

| 函数 | 作用 |
|---|---|
| `len()` | 长度 |
| `max()` / `min()` | 最大/最小 |
| `sum()` | 求和 |
| `sorted()` | 排序 |
| `enumerate()` | 带下标遍历 |
| `zip()` | 并行遍历 |
| `any()` / `all()` | 任一/全部 |

```python
for i, name in enumerate(["a", "b"]):
    print(i, name)

for a, b in zip([1,2], ["x","y"]):
    print(a, b)
```

## 八、虚拟环境（必学）

```bash
python -m venv venv          # 创建
source venv/bin/activate     # Linux/Mac 激活
venv\Scripts\activate        # Windows

pip install requests         # 装包
pip freeze > requirements.txt  # 导出依赖
pip install -r requirements.txt  # 安装依赖
deactivate                   # 退出
```

::: warn 别全局装包
所有项目共用一个环境，版本会打架。

**一个项目一个 venv。**
:::

## 九、常见坑

| 坑 | 说明 |
|---|---|
| 可变默认参数 | `def f(a=[])` 会共用同一个列表 |
| 修改列表时遍历 | 会跳过元素 |
| `is` 和 `==` | `is` 比较身份，`==` 比较值 |
| 整数除法 | `/` 得 float，`//` 才是整除 |

```python
# 可变默认参数的坑
def add(item, lst=[]):     # ❌ 每次调用共用
    lst.append(item)
    return lst

def add(item, lst=None):   # ✅
    lst = lst or []
    lst.append(item)
    return lst
```

## 下一步

文件怎么读写：[文件与异常](156-python-file.html)。

