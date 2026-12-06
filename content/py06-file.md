# 第 6 课：文件与异常

> 程序关掉，**变量里的数据就没了。**

## 这一课在整条路的哪里

```
第5课 列表与字典
第6课 文件与异常 ← 你在这里
第7课 类与对象
```

## 一、为什么需要文件

```python
scores = [85, 92, 78]
# 关掉程序，这个列表就消失了
```

**要"下次还能看到"，就得写到文件里。**

## 二、读文件

```python
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()
    print(content)
```

**拆开看**：

| 部分 | 意思 |
|---|---|
| `open(...)` | 打开文件 |
| `"r"` | 读模式 |
| `encoding="utf-8"` | 用 UTF-8 编码（中文必须） |
| `as f` | 给文件对象起名 f |
| `with` | 用完自动关闭 |

::: warn 一定要写 encoding
不写的话，Windows 默认用 GBK，中文会乱码。

**养成习惯：所有文本文件都写 `encoding="utf-8"`。**
:::

### 三种读法

```python
# 1. 全部读成一个字符串
content = f.read()

# 2. 读成列表，每行一个元素
lines = f.readlines()

# 3. 逐行读（大文件推荐）
for line in f:
    print(line.strip())
```

**文件很大时用第 3 种**，不会一次占满内存。

## 三、写文件

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("第一行\n")
    f.write("第二行\n")
```

| 模式 | 含义 | 注意 |
|---|---|---|
| `"r"` | 读 | 文件不存在会报错 |
| `"w"` | 写 | **会清空原内容** |
| `"a"` | 追加 | 在后面加 |
| `"x"` | 新建 | 存在就报错 |

::: danger "w" 会清空文件
```python
open("important.txt", "w")    # 内容全没了
```

**想追加用 "a"。**
:::

## 四、路径

```python
from pathlib import Path

p = Path("data.txt")
p.exists()          # 文件在吗
p.suffix            # ".txt"
p.stem              # "data"
p.parent            # 上级目录

# 拼路径（跨平台）
Path("data") / "out.txt"      # data/out.txt
```

**用 pathlib，别用字符串拼 `"data/" + name`。**

## 五、为什么需要异常处理

```python
age = int(input("年龄："))
```

用户输入 "abc" → 程序崩溃，红字一片。

**"异常处理"就是：出错时不崩，而是做点别的。**

## 六、try / except

```python
try:
    age = int(input("年龄："))
    print(f"明年 {age + 1} 岁")
except ValueError:
    print("请输入数字")
```

**执行逻辑**：

```
try 里的代码正常 → 跳过 except
try 里出错 → 跳到 except 匹配
```

### 常见的异常类型

| 异常 | 什么时候 |
|---|---|
| `ValueError` | 值不对（`int("abc")`） |
| `FileNotFoundError` | 文件不存在 |
| `KeyError` | 字典没这个键 |
| `IndexError` | 列表越界 |
| `ZeroDivisionError` | 除以 0 |
| `TypeError` | 类型不对 |

### 多个 except

```python
try:
    with open("data.txt", encoding="utf-8") as f:
        content = f.read()
    num = int(content)
except FileNotFoundError:
    print("文件不存在")
except ValueError:
    print("文件内容不是数字")
except Exception as e:
    print(f"其他错误：{e}")
```

::: warn 别写裸 except
```python
try:
    ...
except:        # ❌ 会吞掉所有错误，包括 Ctrl+C
    pass
```

**至少写 `except Exception as e` 并把 e 打印出来。**
:::

## 七、else 和 finally

```python
try:
    f = open("data.txt")
except FileNotFoundError:
    print("打不开")
else:
    print("打开了")        # 没出错才执行
    f.close()
finally:
    print("总会执行")      # 不管出没出错
```

| 关键字 | 什么时候执行 |
|---|---|
| `try` | 总是 |
| `except` | 出错且匹配 |
| `else` | 没出错 |
| `finally` | 总是（收尾用） |

## 八、自己抛异常

```python
def set_age(age):
    if age < 0 or age > 150:
        raise ValueError("年龄不合法")
    return age
```

**`raise` 主动报错，让调用方知道"你给的数据不对"。**

## 九、一个完整例子：成绩单

```python
def load_scores(path):
    scores = []
    try:
        with open(path, encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line:
                    scores.append(int(line))
    except FileNotFoundError:
        print(f"没找到 {path}，按空成绩处理")
    except ValueError:
        print("文件里有不是数字的内容，已跳过")
    return scores

def save_report(path, scores):
    with open(path, "w", encoding="utf-8") as f:
        f.write(f"人数：{len(scores)}\n")
        f.write(f"平均：{sum(scores)/len(scores):.1f}\n")
    print(f"已写入 {path}")

scores = load_scores("scores.txt")
save_report("report.txt", scores)
```

**这段代码已经能处理"文件不存在""内容有脏数据"两种情况了。**

## 十、CSV 和 JSON（了解）

```python
import csv, json

# 读 CSV
with open("data.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"])

# 读 JSON
with open("data.json", encoding="utf-8") as f:
    data = json.load(f)
```

**这两种格式以后一定会遇到，先知道有这么个东西。**

## 十一、常见错误

| 错误 | 说明 |
|---|---|
| 忘了 encoding | 中文乱码 |
| `"w"` 想追加 | 用 `"a"` |
| 忘了 `with` | 文件没关闭，可能丢数据 |
| `except` 里什么都不做 | 出错也不知道 |
| 用相对路径但工作目录不对 | 用绝对路径更稳 |

## 十二、课后练习

1. 写一个程序，把用户输入的三行文字存到 `note.txt`
2. 读 `note.txt`，统计有多少行、多少字
3. 让程序计算 `10 / 用户输入的数`，输入 0 时不能崩
4. 做一个"成绩文件 → 统计报告"的小工具

## 下一课

现在程序能存数据了，但代码一多，就变成一堆函数摊在那儿。

[第 7 课：类与对象 →](py07-oop.html)

