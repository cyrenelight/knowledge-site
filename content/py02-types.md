# 第 2 课：变量与数据类型

> 上一课的程序是"一次性"的：**算完就没了。**

## 这一课在整条路的哪里

```
第1课 环境与打印
第2课 变量与类型 ← 你在这里
第3课 条件与循环
```

## 一、为什么需要"变量"

假设你要算平均分：

```python
print((85 + 92 + 78) / 3)
```

**能算，但有问题**：这个结果没被存下来，后面想再用一次，就得重算。

**变量就是"给数据起个名字，存起来"。**

```python
score1 = 85
score2 = 92
score3 = 78
average = (score1 + score2 + score3) / 3
print(average)
```

**现在 `average` 这个名字里存着 85.0。**

## 二、变量的规则

```python
age = 18
```

读作："把 18 存到 age 这个名字里"。

| 规则 | 例子 |
|---|---|
| 等号右边算出来，存到左边 | `x = 1 + 2` → x 是 3 |
| 名字用字母、数字、下划线 | `user_name` ✅ |
| 不能以数字开头 | `1name` ❌ |
| 区分大小写 | `age` 和 `Age` 是两个 |
| 不能用关键字 | `if`、`for`、`class` ❌ |

::: warn 名字起清楚
```python
a = 85          # ❌ 一周后不知道 a 是什么
math_score = 85 # ✅
```
**代码是写给人看的。**
:::

## 三、五种基本类型

### ① 整数 int

```python
age = 18
count = -3
```

### ② 小数 float

```python
price = 9.9
rate = 0.05
```

::: warn 小数的精度问题
```python
print(0.1 + 0.2)     # 0.30000000000000004
```

这是计算机存小数的固有误差，**不是 Python 的 bug**。

要精确计算（比如钱），用 `round(0.1+0.2, 2)` 或者整数存"分"。
:::

### ③ 字符串 str

**用引号包起来的文字。**

```python
name = "张三"
msg = '你好'
multi = '''可以
跨多行'''
```

**单引号双引号都行，但要配对。**

常用操作：

```python
s = "Hello Python"

len(s)              # 12，长度
s.upper()           # "HELLO PYTHON"
s.lower()           # "hello python"
s.replace("Hello", "你好")   # "你好 Python"
s.split(" ")        # ['Hello', 'Python']
"  abc  ".strip()   # "abc"，去首尾空格
s[0]                # "H"，第一个字符
s[0:5]              # "Hello"，切片
```

::: tip 字符串不能改
```python
s = "abc"
s[0] = "x"      # ❌ 报错
s = "x" + s[1:] # ✅ 生成新字符串
```
:::

### ④ 布尔 bool

**只有两个值：`True` 和 `False`。**

```python
is_login = True
is_empty = False
```

**注意大写开头。** `true` 会报错。

### ⑤ 空值 None

**表示"什么都没有"。**

```python
result = None
```

**它不等于 0，也不等于空字符串**——是"还没有值"。

## 四、怎么看类型

```python
print(type(18))       # <class 'int'>
print(type("abc"))    # <class 'str'>
print(type(3.14))     # <class 'float'>
```

## 五、类型转换（最常用）

**`input` 拿到的永远是字符串**，所以必须转：

```python
age = int(input("你几岁？"))      # 转整数
height = float(input("身高？"))    # 转小数
text = str(123)                   # 转文字
```

| 函数 | 转成 |
|---|---|
| `int()` | 整数 |
| `float()` | 小数 |
| `str()` | 字符串 |
| `bool()` | 布尔 |

::: danger 转换会失败
```python
int("abc")      # ValueError: invalid literal for int()
```

**只能转能转的。** 用户输入"abc"当年龄，程序就会崩。

下一课学怎么处理这种情况。
:::

## 六、运算

```python
1 + 2       # 3      加
5 - 3       # 2      减
3 * 4       # 12     乘
7 / 2       # 3.5    除（结果总是小数）
7 // 2      # 3      整除（只要整数部分）
7 % 2       # 1      取余
2 ** 3      # 8      幂
```

::: warn / 和 // 的区别
```python
7 / 2    # 3.5
7 // 2   # 3
```
**要整数用 `//`。**
:::

**字符串也能加**：

```python
"你好" + "世界"     # "你好世界"
"哈" * 3           # "哈哈哈"
```

## 七、f-string：拼字符串最好的方式

```python
name = "张三"
age = 18

# 老写法（麻烦）
print("我叫" + name + "，今年" + str(age) + "岁")

# f-string（推荐）
print(f"我叫{name}，今年{age}岁")
```

**在引号前加 `f`，里面用 `{}` 放变量。**

还能直接算：

```python
print(f"明年我{age + 1}岁")
print(f"平均分{total / 3:.1f}")    # 保留一位小数
```

## 八、常见错误

| 写法 | 错误 |
|---|---|
| `print("我" + 18)` | TypeError：文字不能加数字 |
| `int("18.5")` | ValueError：不能直接转带小数点的 |
| `true` | NameError：要大写 `True` |
| `x = 1` 然后 `print(X)` | NameError：大小写不同 |

## 九、课后练习

1. 让用户输入姓名和年龄，输出"张三，你明年 19 岁"
2. 输入两个数，输出它们的和、差、积、商
3. 输入圆的半径，算面积（`3.14 * r ** 2`），保留两位小数
4. 输入一个三位数，输出各位数字之和（提示：用 `//` 和 `%`）

::: tip 第 4 题有点难
`123` 拆成 `1 + 2 + 3`。

想想：`123 // 100` 是多少？`123 % 10` 是多少？
:::

## 下一课

现在数据能存了，但程序还是"一条直线"往下走。

[第 3 课：条件与循环 →](py03-flow.html)

