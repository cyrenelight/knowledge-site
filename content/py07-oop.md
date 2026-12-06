# 第 7 课：类与对象

> 函数把"动作"打包了，**类把"数据 + 动作"一起打包。**

## 这一课在整条路的哪里

```
第6课 文件与异常
第7课 类与对象 ← 你在这里
第8课 模块与包
```

**这一课是 Python 基础里最"抽象"的，慢一点没关系。**

## 一、先看问题

管理一个学生的信息，用字典：

```python
student = {"name": "张三", "scores": [85, 92]}

def average(s):
    return sum(s["scores"]) / len(s["scores"])

print(average(student))
```

**问题**：数据和操作是分开的。别人拿到 `student` 不知道应该调哪个函数。

**类就是：把"数据"和"操作这些数据的函数"绑在一起。**

## 二、定义类

```python
class Student:
    def __init__(self, name, scores):
        self.name = name
        self.scores = scores

    def average(self):
        return sum(self.scores) / len(self.scores)
```

用：

```python
s = Student("张三", [85, 92])
print(s.name)        # 张三
print(s.average())   # 88.5
```

**`Student` 是类（模板），`s` 是对象（具体的一个）。**

## 三、__init__ 和 self 是什么

### `__init__`

**创建对象时自动执行**，用来"初始化属性"。

```python
s = Student("张三", [85, 92])
#      ↑ 这里自动调用 __init__，把参数传进去
```

### `self`

**代表"当前这个对象自己"。**

```python
def average(self):
    return sum(self.scores) / len(self.scores)
#              ↑ 这个对象的 scores
```

**调用 `s.average()` 时，Python 自动把 `s` 传给 `self`。**

::: warn self 不能省
```python
def average():              # ❌ 调用时少一个参数
def average(self):          # ✅
```
**定义方法时第一个参数永远是 self（名字可改但不建议）。**
:::

## 四、类比：类 vs 对象

| 概念 | 类比 |
|---|---|
| **类** | 饼干模具 |
| **对象** | 用模具压出来的饼干 |
| **属性** | 饼干的特征（大小、颜色） |
| **方法** | 饼干能做的事（被吃掉） |

**一个类可以创建无数个对象，互不影响。**

## 五、完整例子

```python
class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("金额必须大于 0")
        self.balance += amount
        return self.balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("余额不足")
        self.balance -= amount
        return self.balance

    def __str__(self):
        return f"{self.owner} 的账户，余额 {self.balance}"
```

```python
acc = BankAccount("张三", 100)
acc.deposit(50)
print(acc.balance)     # 150
acc.withdraw(200)      # 抛异常：余额不足
print(acc)             # 张三 的账户，余额 150
```

::: tip __str__ 是特殊的
定义了它，`print(对象)` 就会显示你写的内容，而不是 `<object at 0x...>`。
:::

## 六、继承：复用已有的类

**场景**：学生和老师都有"姓名、年龄"，但学生有"学号"，老师有"工号"。

```python
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def introduce(self):
        return f"我叫{self.name}，{self.age}岁"

class Student(Person):
    def __init__(self, name, age, student_id):
        super().__init__(name, age)      # 调用父类的初始化
        self.student_id = student_id

    def introduce(self):
        return super().introduce() + f"，学号{self.student_id}"
```

```python
s = Student("张三", 18, "202301")
print(s.introduce())    # 我叫张三，18岁，学号202301
```

| 概念 | 说明 |
|---|---|
| 父类（基类） | `Person` |
| 子类 | `Student(Person)` |
| `super()` | 调用父类的方法 |

::: warn 别为了继承而继承
**"is-a"关系才用继承**：学生**是**一个人。

"has-a"（车**有**引擎）用组合，不是继承。
:::

## 七、属性与方法的区别

```python
class Circle:
    def __init__(self, r):
        self.r = r            # 属性：数据

    @property
    def area(self):           # 方法，但能像属性一样用
        return 3.14 * self.r ** 2

c = Circle(2)
print(c.area)      # 12.56（不用写括号）
```

`@property` 让"计算出来的值"看起来像属性。

## 八、什么时候该用类

| 适合 | 不适合 |
|---|---|
| 数据和操作密切相关 | 只是一堆独立函数 |
| 需要创建多个相似对象 | 只用一个 |
| 有状态要维护 | 纯计算 |

::: tip 一个判断
**"这个东西有状态吗？"**

有（账户余额会变）→ 用类。
没有（算个加法）→ 用函数。
:::

## 九、面向对象的三个词

| 术语 | 意思 | 例子 |
|---|---|---|
| **封装** | 数据和方法放一起，对外只暴露必要接口 | `acc.deposit()` 不用关心内部怎么加 |
| **继承** | 子类复用父类 | `Student` 复用 `Person` |
| **多态** | 同一个方法，不同对象有不同表现 | 都调 `introduce()`，学生和老师输出不同 |

**先理解封装就够，另外两个慢慢体会。**

## 十、常见错误

| 错误 | 说明 |
|---|---|
| 忘了写 `self` | 调用时报参数错误 |
| `__init__` 前后各两个下划线 | 少一个就不是构造方法 |
| 在类里直接用变量名 | 要 `self.变量名` |
| 把类当函数调用 | `Student()` 才创建对象 |

## 十一、课后练习

1. 写一个 `Rectangle` 类，有宽高，能算面积和周长
2. 写一个 `Student` 类，有姓名和成绩列表，能算平均分、判断是否及格
3. 写一个 `Book` 类和 `Library` 类，Library 能加书、借书、列出所有书
4. 给第 2 题的 Student 加 `__str__`，打印时显示"张三：平均 88.5"

::: tip 第 3 题接近真实项目
`Library` 里要维护一个"书的列表"——这就是"对象里装对象"。
:::

## 下一课

现在代码都在一个文件里，越来越长了。

[第 8 课：模块、包与第三方库 →](py08-module.html)

## 回头看

- 走到这儿，你已经会：变量 → 流程控制 → 函数 → 数据结构 → 文件 → 类
- **这已经是"能写程序"的水平了**
- 剩下的方向（爬虫、数据分析、Web）都是在这个基础上加东西

## 相关页面

- 语法速查：[Python 基础语法](155-python-basic.html)
- 文件专题：[Python 文件与异常](156-python-file.html)
- 数据处理：[pandas](158-python-data.html)

