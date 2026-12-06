# 第 4 课：函数

> 现在你会写的代码，**开始重复了。**

## 这一课在整条路的哪里

```
第3课 条件与循环
第4课 函数 ← 你在这里
第5课 列表与字典
```

## 一、为什么需要函数

假设你要算三次平均分：

```python
a = (85 + 92 + 78) / 3
b = (90 + 88 + 95) / 3
c = (60 + 70 + 80) / 3
```

**三次都写了同样的公式。**

如果规则变了（比如要去掉最高分再平均），三处都要改。

**函数就是：把一段代码打包，起个名字，随时调用。**

```python
def average(a, b, c):
    return (a + b + c) / 3

print(average(85, 92, 78))
print(average(90, 88, 95))
```

## 二、定义与调用

```python
def 函数名(参数):
    要做的事
    return 结果
```

```python
def greet():
    print("你好")

greet()        # 调用，输出"你好"
```

**`def` 是"定义"，调用时写 `名字()`。**

::: warn 定义了不等于执行
```python
def greet():
    print("你好")

# 到这里，屏幕上什么都没有！
greet()        # 这一行才真正执行
```
:::

## 三、参数：给函数"输入"

```python
def greet(name):
    print(f"你好，{name}")

greet("张三")     # 你好，张三
greet("李四")     # 你好，李四
```

**参数是"占位符"，调用时传什么就用什么。**

### 多个参数

```python
def add(a, b):
    return a + b

print(add(3, 5))    # 8
```

### 默认参数

```python
def greet(name, greeting="你好"):
    print(f"{greeting}，{name}")

greet("张三")              # 你好，张三
greet("张三", "早上好")     # 早上好，张三
```

::: warn 默认参数要放后面
```python
def f(a=1, b):    # ❌ 语法错误
def f(a, b=1):    # ✅
```
:::

### 关键字参数

```python
greet(greeting="晚安", name="张三")
```

**按名字传，顺序就无所谓了。**

### 可变参数（了解）

```python
def total(*nums):
    return sum(nums)

total(1, 2, 3)      # 6
total(1, 2, 3, 4)   # 10
```

`*nums` 表示"随便传几个"。

## 四、返回值：给函数"输出"

```python
def add(a, b):
    return a + b

result = add(3, 5)
print(result)          # 8
```

| 情况 | 返回什么 |
|---|---|
| 有 `return` | 返回那个值 |
| 没有 `return` | 返回 `None` |

::: danger return 之后的代码不会执行
```python
def f():
    return 1
    print("这行永远不会执行")
```
:::

**`return` 和 `print` 是两回事**：

```python
def f():
    print(5)      # 只在屏幕上显示，不返回

def g():
    return 5      # 返回一个值，可以继续用
```

```python
x = f()    # x 是 None
y = g()    # y 是 5
```

**要"能继续用"就用 return，只是想"看一眼"就用 print。**

## 五、作用域：变量在哪能看见

```python
def f():
    x = 10      # 局部变量，函数外看不到

f()
print(x)        # ❌ NameError
```

| 类型 | 在哪定义 | 在哪能用 |
|---|---|---|
| 局部变量 | 函数内 | 只在函数内 |
| 全局变量 | 函数外 | 哪都能读 |

::: warn 函数里别乱改全局变量
```python
count = 0

def add():
    count = count + 1    # ❌ UnboundLocalError

def add():
    global count
    count = count + 1    # ✅ 但最好别这么做
```

**用参数传进去，用 return 传出来，比改全局变量清楚。**
:::

## 六、一个完整的例子

```python
def is_prime(n):
    """判断是不是质数"""
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

for x in range(1, 20):
    if is_prime(x):
        print(x, end=" ")
# 2 3 5 7 11 13 17 19
```

**``...`` 是函数的说明文档（docstring），写清楚用途是好习惯。**

## 七、lambda：一行的小函数（了解）

```python
square = lambda x: x * x
print(square(5))      # 25
```

**等价于**：

```python
def square(x):
    return x * x
```

**只在"临时用一下"时用，复杂逻辑别用 lambda。**

## 八、函数怎么拆

| 原则 | 说明 |
|---|---|
| 一个函数只做一件事 | 名字能说清用途 |
| 不超过 50 行 | 超了就该拆 |
| 参数不超过 4 个 | 多了用字典 |
| 名字用动词 | `get_user`、`calc_total` |

## 九、常见错误

| 错误 | 说明 |
|---|---|
| 忘了调用 `greet` 不加 `()` | 只是引用了函数，没执行 |
| 忘写 `return` | 拿到 None |
| 参数个数不对 | TypeError |
| 函数里 print 了但没 return | 拿不到值 |

## 十、课后练习

1. 写 `max_of(a, b, c)` 返回三个数里最大的
2. 写 `count_vowels(text)` 统计元音字母个数
3. 写 `is_even(n)` 判断偶数，然后用它筛选 1~20 的偶数
4. 把上一课的"猜数字"游戏改造成函数 `guess_game()`
5. 写 `fizz_buzz(n)`：3 的倍数返回 "Fizz"，5 的倍数返回 "Buzz"，都是返回 "FizzBuzz"

## 下一课

现在能打包逻辑了，但还只能一次处理一个数据。

[第 5 课：列表与字典 →](py05-container.html)

