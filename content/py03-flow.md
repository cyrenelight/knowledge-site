# 第 3 课：条件与循环

> 到目前为止，程序只会**从上往下一行行执行**。

## 这一课在整条路的哪里

```
第2课 变量与类型
第3课 条件与循环 ← 你在这里
第4课 函数
```

**这一课之后，程序才会有"判断"和"重复"。**

## 一、为什么需要判断

原始程序：

```python
score = 75
print("及格")
```

**不管 75 还是 15，都打印"及格"。**

现实里要"看情况"：

```
如果 分数 >= 60，输出及格
否则，输出不及格
```

## 二、if 的基本写法

```python
score = 75

if score >= 60:
    print("及格")
```

**三个要素**：

```
if 条件:
    要做的事（前面缩进 4 个空格）
```

::: danger 冒号和缩进
```python
if score >= 60        # ❌ 少了冒号
    print("及格")

if score >= 60:
print("及格")          # ❌ 没有缩进
```

**冒号 + 缩进，是 Python 的语法，不是建议。**
:::

## 三、if / elif / else

```python
score = 75

if score >= 90:
    print("优秀")
elif score >= 60:
    print("及格")
else:
    print("不及格")
```

**执行逻辑**：

```
从上往下判断，命中一个就跳过剩下的
全都不中 → 执行 else
```

| 关键字 | 意思 |
|---|---|
| `if` | 如果 |
| `elif` | 否则如果（可以有很多个） |
| `else` | 否则（最多一个，放最后） |

## 四、比较运算符

```python
a == b     # 等于（注意是两个等号！）
a != b     # 不等于
a > b      # 大于
a >= b     # 大于等于
a < b      # 小于
a <= b     # 小于等于
```

::: warn = 和 == 是两回事
```python
a = 5      # 赋值：把 5 存进 a
a == 5     # 比较：a 是不是等于 5
```

**`if a = 5:` 是语法错误。**
:::

## 五、组合条件

```python
age = 20
has_card = True

if age >= 18 and has_card:
    print("可以办理")
```

| 运算符 | 意思 |
|---|---|
| `and` | 两个都真才真 |
| `or` | 有一个真就真 |
| `not` | 取反 |

```python
if score < 0 or score > 100:
    print("分数不合法")
```

**`and` 的优先级比 `or` 高**，复杂时加括号更清楚：

```python
if (age >= 18) and (has_card or is_student):
```

## 六、嵌套（别太深）

```python
if score >= 60:
    if score >= 90:
        print("优秀")
    else:
        print("及格")
```

**能写成 elif 就别嵌套**——嵌套三层以上很难读。

## 七、为什么需要循环

```python
print(1)
print(2)
print(3)
...
print(100)
```

**写 100 行？**

```python
for i in range(1, 101):
    print(i)
```

**三行搞定。**

## 八、for 循环

```python
for i in range(1, 101):
    print(i)
```

拆开读：

```
for  变量  in  可循环的东西:
    要做的事
```

### range 的三种写法

```python
range(5)          # 0,1,2,3,4     （从 0 开始，不含 5）
range(1, 6)       # 1,2,3,4,5     （含头不含尾）
range(0, 10, 2)   # 0,2,4,6,8     （步长 2）
```

::: warn range 不含结尾
`range(1, 101)` 才是 1 到 100。

**这是最常错的地方。**
:::

### 遍历字符串、列表

```python
for ch in "abc":
    print(ch)          # a b c

for x in [10, 20, 30]:
    print(x)
```

## 九、while 循环

**条件为真就一直转。**

```python
count = 0
while count < 5:
    print(count)
    count = count + 1
```

::: danger 死循环
```python
while True:
    print("hi")     # 永远停不下来，Ctrl+C 中断
```

**while 一定要有"让条件变假"的语句。**
:::

**什么时候用 while**：不知道要循环几次，只知道"直到某条件"。

```python
password = ""
while password != "123456":
    password = input("请输入密码：")
```

## 十、break 与 continue

```python
for i in range(10):
    if i == 5:
        break        # 直接跳出整个循环
    print(i)         # 输出 0~4
```

```python
for i in range(5):
    if i == 2:
        continue     # 跳过这一次，继续下一次
    print(i)         # 输出 0,1,3,4
```

| 关键字 | 作用 |
|---|---|
| `break` | 结束整个循环 |
| `continue` | 跳过本次，进入下一次 |

## 十一、累加与计数（最常用套路）

```python
# 求和
total = 0
for i in range(1, 101):
    total = total + i
print(total)          # 5050

# 计数
count = 0
for score in [85, 45, 92, 30]:
    if score >= 60:
        count = count + 1
print(f"及格 {count} 人")
```

**这两个模板，几乎每个程序里都有。**

## 十二、常见错误

| 错误 | 说明 |
|---|---|
| `if x = 5:` | 用了赋值号 |
| 忘了缩进 | IndentationError |
| `range(1,100)` 以为到 100 | 实际到 99 |
| while 没有终止条件 | 死循环 |
| 把 `==` 写成 `is` | 语义不同 |

## 十三、课后练习

1. 输入一个分数，输出"优秀/良好/及格/不及格"
2. 打印 1~100 之间所有偶数
3. 输入一个数，判断是不是质数
4. 猜数字游戏：程序想一个 1~100 的数，用户猜，提示"大了/小了"，直到猜对
5. 求 1~100 的累加和

::: tip 第 4 题是综合题
需要：`while` 循环 + `input` + `int` 转换 + `if` 判断 + `break`。

**能独立写出来，说明前三课真的学会了。**
:::

## 下一课

现在代码开始变长了，同一个计算要写好几遍。

[第 4 课：函数 →](py04-function.html)

