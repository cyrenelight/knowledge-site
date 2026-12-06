# 第 1 课：装好环境，跑起第一个程序

> 这一课结束时，**你的屏幕上会打出你自己写的字。**

## 这一课在整条路的哪里

```
第1课 ← 你在这里
第2课 变量
第3课 条件和循环
...
```

**这是唯一一课只讲"装东西"的。装好就再也不用了。**

## 一、Python 是什么（一句话）

**一个能让电脑听你指挥的工具。**

你写一行字，它照做。比如：

```python
print("你好")
```

电脑就会在屏幕上显示"你好"。

**就这么简单。** 后面所有复杂的东西，都是这句话的叠加。

## 二、装 Python

### Windows

1. 打开 `python.org/downloads`
2. 点黄色的 **Download Python 3.x**
3. 运行下载的 exe
4. **关键一步**：安装第一屏，**勾选 `Add Python to PATH`**
5. 点 Install Now

::: danger 忘了勾 PATH 怎么办
那你在命令行里敲 `python` 会提示"不是内部或外部命令"。

**解决**：重新运行安装包 → Modify → 勾上 PATH。

或者卸载重装，这次记得勾。
:::

### 验证装好了

打开命令行：

- Windows：按 `Win + R`，输入 `cmd`，回车
- Mac：打开"终端"
- Linux：`Ctrl + Alt + T`

敲：

```bash
python --version
```

看到 `Python 3.12.x` 之类，就成功了。

::: warn Windows 上可能要敲 python 而不是 python3
有些系统 `python` 是微软商店的占位程序。

**如果弹商店，改用 `py --version` 试试。**
:::

## 三、写第一个程序

### 方法一：交互模式（试一下就好）

```bash
python
```

出现 `>>>` 提示符，输入：

```python
>>> print("你好")
你好
>>> 1 + 2
3
```

**这就是 Python 在跟你对话。** 输入 `exit()` 退出。

### 方法二：写文件（正经方式）

1. 新建一个文件夹，比如 `D:\python学习`
2. 在里面新建文件 `hello.py`
3. 用记事本或 VS Code 打开，写：

```python
print("你好，我是张三")
print("这是我第一个程序")
```

4. 在这个文件夹打开命令行，运行：

```bash
python hello.py
```

**屏幕上会打出两行字。**

::: warn 后缀必须是 .py
`hello.txt` 不是 Python 程序。

**文件名要改成 `hello.py`。**
:::

::: danger 中文乱码
如果显示乱码，在文件第一行加：

```python
# -*- coding: utf-8 -*-
```

或者确认保存时用的是 UTF-8 编码。
:::

## 四、print：让你看见结果

`print` 是本课唯一要记的东西。

```python
print("文字要加引号")
print(123)            # 数字不用加
print("结果是", 5)     # 多个用逗号隔开，中间会自动加空格
print()               # 空一行
```

**`print` 的作用：把括号里的东西显示在屏幕上。**

## 五、input：让程序问你话

```python
name = input("你叫什么名字？")
print("你好，" + name)
```

运行：

```
你叫什么名字？张三
你好，张三
```

**`input` 会停下来等你打字，打完回车才继续。**

::: warn input 拿到的永远是文字
```python
age = input("你几岁？")     # 输入 18
print(age + 1)              # ❌ 报错！因为 age 是 "18" 不是 18
```

**怎么转成数字？下一课讲。**
:::

## 六、报错怎么读（重要）

第一次运行大概率会遇到红字。**别慌，报错是在帮你。**

```
Traceback (most recent call last):
  File "hello.py", line 2, in <module>
    print("你好)
         ^
SyntaxError: unterminated string literal
```

读懂它的三步：

| 看哪里 | 信息 |
|---|---|
| `line 2` | 第 2 行出问题 |
| `SyntaxError` | **语法错误**（写错了） |
| `unterminated string literal` | 字符串没有闭合 |

**这个例子里，是少了右边的引号。**

常见报错本课只记三个：

| 报错 | 意思 |
|---|---|
| `SyntaxError` | 语法写错（少括号、少引号） |
| `NameError` | 用了一个没定义的变量 |
| `IndentationError` | 缩进不对（后面会讲） |

## 七、注释：写给人的话

```python
# 这行以 # 开头，Python 会忽略它
print("这行会执行")   # 行尾也可以写注释
```

**注释是给你自己（和以后的你）看的。**

## 八、常见错误清单

| 错误写法 | 结果 | 正确 |
|---|---|---|
| `print(你好)` | NameError | `print("你好")` |
| `print("你好)` | SyntaxError | 补上右引号 |
| `Print("你好")` | NameError | 小写 `print` |
| 文件名是 `hello.txt` | 找不到 | 改成 `hello.py` |
| 存成 `GBK` 编码 | 中文乱码 | 存成 UTF-8 |

## 九、课后练习

1. 让程序打印三行字，最后一行是你自己的名字
2. 用 `input` 问用户的名字，然后打印"你好，XXX"
3. **故意写错**：删掉一个引号，跑一次，**看清报错说了什么**

::: tip 第 3 题最重要
**学会读报错，比学会语法重要。**

以后你 80% 的时间都在读报错。
:::

## 下一课

现在你能打印和输入了。但数据还不能存起来——

[第 2 课：变量与数据类型 →](py02-types.html)

