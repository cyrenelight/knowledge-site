# 第 8 课：模块、包与第三方库

> 你的代码开始变长了，**一个文件装不下。**

## 这一课在整条路的哪里

```
第6课 文件与异常
第7课 类与对象
第8课 模块与包 ← 你在这里
第9课 实战项目
```

## 一、为什么要把代码拆开

假设你的项目长到 800 行：

```python
# main.py
def 登录(): ...
def 记账(): ...
def 统计(): ...
def 存文件(): ...
...
```

**问题**：

| 问题 | 后果 |
|---|---|
| 太长 | 找一段代码要翻很久 |
| 功能混在一起 | 改一处可能影响别处 |
| 没法复用 | 换个项目要复制粘贴 |
| 多人协作 | 都改同一个文件，冲突不断 |

**拆成多个文件，就是"模块化"。**

## 二、模块是什么

**一个 `.py` 文件，就是一个模块。**

```
项目/
├── main.py
├── math_tools.py      ← 一个模块
└── file_tools.py      ← 另一个模块
```

`math_tools.py`：

```python
def average(nums):
    return sum(nums) / len(nums)

PI = 3.14159
```

`main.py` 里怎么用？

## 三、import 的四种写法

### ① 导入整个模块

```python
import math_tools

print(math_tools.average([1, 2, 3]))
print(math_tools.PI)
```

**调用时要带模块名前缀。**

### ② 导入并起别名

```python
import math_tools as mt

print(mt.average([1, 2, 3]))
```

**名字太长时用。**

### ③ 只导入某个函数

```python
from math_tools import average

print(average([1, 2, 3]))
```

**不用前缀，直接调。**

### ④ 导入全部（不推荐）

```python
from math_tools import *
```

::: warn 别用 import *
你不知道导入了什么，容易和已有名字冲突。

**而且别人读代码时，看不出某个函数是哪来的。**
:::

## 四、`if __name__ == "__main__"` 是什么

你可能在很多文件末尾看到这句：

```python
if __name__ == "__main__":
    main()
```

**它的意思：只有"直接运行这个文件"时才执行，被别人 import 时不执行。**

举个例子：

```python
# math_tools.py
def average(nums):
    return sum(nums) / len(nums)

print("模块被加载了")          # ← 每次 import 都会执行

if __name__ == "__main__":
    print(average([1, 2, 3]))   # ← 只有直接运行才执行
```

```bash
python math_tools.py     # 输出：模块被加载了 / 2.0

python main.py           # main 里 import 它 → 只输出"模块被加载了"
```

::: tip 为什么要这个
模块里的"测试代码"不该在别人 import 时运行。

**用这个判断包起来，两头都满足。**
:::

## 五、包：把多个模块装进文件夹

模块多了，用文件夹分类：

```
项目/
├── main.py
└── tools/
    ├── __init__.py
    ├── math_tools.py
    └── file_tools.py
```

`__init__.py` 告诉 Python："这个文件夹是一个包"。

用的时候：

```python
from tools.math_tools import average
from tools import file_tools

file_tools.save("a.txt", "内容")
```

::: tip __init__.py 可以留空
但它必须存在（Python 3.3 之后技术上可以没有，但**有它更清楚，也更兼容**）。
:::

## 六、用别人写好的：pip

**pip 是 Python 的包管理器**，能从网上下载别人写好的库。

```bash
pip install requests          # 安装
pip install requests==2.31.0  # 指定版本
pip uninstall requests        # 卸载
pip list                      # 看装了哪些
pip show requests             # 看某个包的信息
```

装完之后就能 import：

```python
import requests
r = requests.get("https://example.com")
print(r.status_code)
```

::: tip 国内下载慢
```bash
pip config set global.index-url https://pypi.tuna.tsinghua.edu.cn/simple
```
换成清华源，快很多。
:::

## 七、虚拟环境：为什么每个项目要一个

**问题**：项目 A 需要 `requests 2.0`，项目 B 需要 `requests 2.31`。

全局只能装一个版本 → **某个项目必然跑不起来**。

**虚拟环境**：每个项目一套独立的包。

### 创建与使用

```bash
# 1. 在项目目录里创建
python -m venv venv

# 2. 激活（Windows）
venv\Scripts\activate

# 3. 激活（Mac / Linux）
source venv/bin/activate

# 激活后命令行前面会出现 (venv)
(venv) C:\项目>
```

```bash
# 退出
deactivate
```

::: warn 别把 venv 提交到 Git
它里面是几百 MB 的包。

```gitignore
venv/
__pycache__/
```
:::

## 八、requirements.txt：把依赖写下来

**别人拿到你的项目，怎么知道要装什么？**

```bash
pip freeze > requirements.txt
```

生成：

```
requests==2.31.0
flask==3.0.0
```

别人：

```bash
pip install -r requirements.txt
```

**一次装齐。**

## 九、常见报错

| 报错 | 原因 | 解决 |
|---|---|---|
| `ModuleNotFoundError: No module named 'xxx'` | 没装 / 名字拼错 / 不在当前目录 | `pip install xxx` |
| `ImportError: cannot import name` | 想导入的东西不存在 | 检查拼写 |
| `ImportError: attempted relative import with no known parent package` | 包的导入写法不对 | 用绝对导入 |
| 循环导入 | A 导入 B，B 又导入 A | 把公共部分抽出去 |
| 装完还是找不到 | 装的不是当前 venv | 确认 `(venv)` 前缀 |

## 十、标准库其实很多

**不用装就能用**：

| 模块 | 用途 |
|---|---|
| `os` / `pathlib` | 路径与文件 |
| `json` | JSON 读写 |
| `datetime` | 日期时间 |
| `random` | 随机数 |
| `math` | 数学 |
| `re` | 正则 |
| `csv` | CSV |
| `sys` | 解释器相关 |

```python
import random, datetime

print(random.randint(1, 10))
print(datetime.date.today())
```

**遇到需求先查标准库，没有再 pip。**

## 十一、课后练习

1. 把你之前写的"成绩统计"代码拆成两个文件：`tools.py`（函数）+ `main.py`（调用）
2. 在 `tools.py` 里加 `if __name__ == "__main__"` 写测试代码，验证 import 时不执行
3. 建一个虚拟环境，装 `requests`，写出 `requirements.txt`
4. 用 `random` + `datetime` 写一个"今天吃什么"的小程序

## 下一课

基础全齐了。**最后一课，做一个真正能用的东西。**

[第 9 课：实战——命令行记账工具 →](py09-project.html)

