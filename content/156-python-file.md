# Python 文件与异常

::: tip 这一篇是速查
想系统学，走课程：**[Python 第 6 课：文件与异常](py06-file.html)**。

本篇适合「已经会写、忘了某个细节」时来翻。
:::

> 读写文件、处理错误，**实际项目天天用。**

::: tip 前置知识
先看 [Python 基础语法](155-python-basic.html)。
:::

## 一、读文件

```python
# 推荐：with 会自动关闭
with open("data.txt", "r", encoding="utf-8") as f:
    content = f.read()            # 全部读成一个字符串

with open("data.txt", "r", encoding="utf-8") as f:
    lines = f.readlines()          # 读成列表，每行一个元素

with open("data.txt", "r", encoding="utf-8") as f:
    for line in f:                 # 逐行（大文件推荐）
        print(line.strip())
```

::: warn 一定要指定 encoding
不写的话，Windows 默认 GBK，中文会乱码。

**统一写 `encoding="utf-8"`。**
:::

## 二、写文件

```python
with open("out.txt", "w", encoding="utf-8") as f:
    f.write("第一行\n")
    f.write("第二行\n")

# 追加
with open("out.txt", "a", encoding="utf-8") as f:
    f.write("新增一行\n")
```

| 模式 | 含义 |
|---|---|
| `r` | 读（默认，文件不存在报错） |
| `w` | 写（**清空原内容**） |
| `a` | 追加 |
| `x` | 新建（存在则报错） |
| `b` | 二进制（`rb` / `wb`） |
| `+` | 读写 |

## 三、路径

```python
from pathlib import Path

p = Path("D:/学习电脑/网站/content")
p.exists()
p.is_dir()
p.glob("*.md")                # 找文件
p.parent                      # 上级
p.name                        # 文件名
p.stem                        # 不含扩展名
p.suffix                      # 扩展名
```

::: tip 用 pathlib，别拼字符串
```python
"data/" + name + ".txt"        # 容易出错
Path("data") / f"{name}.txt"   # 推荐
```
**跨平台也不用改。**
:::

## 四、CSV 与 JSON

```python
import csv, json

# CSV 读
with open("data.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"])

# CSV 写
with open("out.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["name", "age"])
    w.writeheader()
    w.writerow({"name": "张三", "age": 18})

# JSON
with open("data.json", encoding="utf-8") as f:
    data = json.load(f)

with open("out.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=2)
```

::: tip ensure_ascii=False
不写的话中文会变成 `\u5f20\u4e09`。

**`indent=2` 让输出可读。**
:::

## 五、异常处理

```python
try:
    with open("data.txt", encoding="utf-8") as f:
        content = f.read()
except FileNotFoundError:
    print("文件不存在")
except PermissionError:
    print("没有权限")
except Exception as e:
    print(f"其他错误：{e}")
else:
    print("没出错才执行")
finally:
    print("无论怎样都执行")
```

| 关键字 | 作用 |
|---|---|
| `try` | 可能出错的代码 |
| `except` | 捕获 |
| `else` | 没出错时执行 |
| `finally` | 一定执行（清理） |

::: danger 别裸 except
```python
except:            # ❌ 吞掉所有错误，包括 Ctrl+C
    pass
```
**至少写 `except Exception as e` 并记录。**
:::

## 六、主动抛异常

```python
def divide(a, b):
    if b == 0:
        raise ValueError("除数不能为 0")
    return a / b
```

## 七、批量处理文件

```python
from pathlib import Path

src = Path("D:/资料")
for f in src.glob("*.txt"):
    text = f.read_text(encoding="utf-8")
    new = text.replace("旧词", "新词")
    f.write_text(new, encoding="utf-8")
    print("处理:", f.name)
```

**这是最实用的写法：遍历 + 读 + 改 + 写。**

## 八、常见坑

| 坑 | 说明 |
|---|---|
| 忘了 close | 用 `with` 就没事 |
| 中文乱码 | 指定 encoding |
| `w` 模式清空文件 | 想追加用 `a` |
| 路径含反斜杠 | 用 `r"D:\a\b"` 或 `/` |
| 大文件 `read()` | 内存爆，用逐行 |

## 下一步

抓网页数据：[爬虫入门](157-python-crawler.html)。

