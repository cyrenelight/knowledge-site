# 第 9 课：实战——命令行记账工具

> 把前八课全部用上，**做一个你自己会用的东西。**

## 这一课在整条路的哪里

```
第7课 类与对象
第8课 模块与包
第9课 实战项目 ← 终点
```

**这一课不再教新语法，只教"怎么把学过的东西拼起来"。**

## 一、先想清楚要做什么

**需求**（用大白话写）：

```
1. 我能记一笔账：花在什么上、多少钱、什么时候
2. 我能看到所有记录
3. 我能按分类看总共花了多少
4. 关掉程序再打开，记录还在
5. 我能删掉记错的
```

::: tip 先写需求，再写代码
新手常犯的错：一上来就打开编辑器敲代码。

**先把"要做什么"写成 5 条，后面每一行代码都有依据。**
:::

## 二、设计：数据结构

一条记录需要什么？

| 字段 | 例子 |
|---|---|
| 类别 | 吃饭 |
| 金额 | 25.5 |
| 备注 | 午饭 |
| 时间 | 2026-12-05 |

**用字典表示一条记录：**

```python
{"category": "吃饭", "amount": 25.5, "note": "午饭", "time": "2026-12-05"}
```

**整个账本 = 字典的列表：**

```python
records = [ {...}, {...} ]
```

**存文件用 JSON**（第 6 课学过）。

## 三、设计：函数怎么分

| 功能 | 函数 |
|---|---|
| 读账本 | `load()` |
| 存账本 | `save(records)` |
| 加一笔 | `add(records, category, amount, note)` |
| 列出来 | `show(records)` |
| 分类统计 | `summary(records)` |
| 删一笔 | `remove(records, index)` |

**每个函数只做一件事。**

## 四、第一步：读写文件（先让数据能存）

```python
import json
from pathlib import Path

DATA = Path("records.json")

def load():
    if not DATA.exists():
        return []
    with open(DATA, encoding="utf-8") as f:
        return json.load(f)

def save(records):
    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2)
```

**先测一下：**

```python
records = []
records.append({"category": "测试", "amount": 1, "note": "", "time": "2026-12-05"})
save(records)
print(load())
```

**能存能读，地基就有了。**

## 五、第二步：加一笔

```python
from datetime import date

def add(records, category, amount, note=""):
    records.append({
        "category": category,
        "amount": float(amount),
        "note": note,
        "time": str(date.today())
    })
    save(records)
    print(f"已记：{category} {amount} 元")
```

## 六、第三步：列出来

```python
def show(records):
    if not records:
        print("还没有记录")
        return
    print(f"{'序号':<4}{'日期':<12}{'类别':<8}{'金额':>8}  备注")
    for i, r in enumerate(records, 1):
        print(f"{i:<4}{r['time']:<12}{r['category']:<8}{r['amount']:>8.2f}  {r['note']}")
    print(f"\n共 {len(records)} 笔，合计 {sum(r['amount'] for r in records):.2f} 元")
```

**`:<4` 和 `:>8` 是"对齐宽度"的格式化，让输出像表格。**

## 七、第四步：分类统计

```python
def summary(records):
    if not records:
        print("还没有记录")
        return

    stat = {}
    for r in records:
        stat[r["category"]] = stat.get(r["category"], 0) + r["amount"]

    for cat, total in sorted(stat.items(), key=lambda x: -x[1]):
        print(f"{cat:<8} {total:>8.2f} 元")

    print(f"{'合计':<8} {sum(stat.values()):>8.2f} 元")
```

**`stat.get(键, 0)` 是第 5 课的知识：取不到就当 0。**

## 八、第五步：删一笔

```python
def remove(records, index):
    if index < 1 or index > len(records):
        print("序号不存在")
        return
    r = records.pop(index - 1)
    save(records)
    print(f"已删除：{r['category']} {r['amount']} 元")
```

## 九、第六步：主程序（菜单）

```python
def main():
    records = load()

    while True:
        print("\n=== 记账本 ===")
        print("1. 记一笔  2. 查看  3. 分类统计  4. 删除  0. 退出")
        choice = input("请选择：").strip()

        if choice == "1":
            cat = input("类别（吃饭/交通/购物）：").strip()
            try:
                amt = float(input("金额："))
            except ValueError:
                print("金额必须是数字")
                continue
            note = input("备注（可空）：").strip()
            add(records, cat, amt, note)

        elif choice == "2":
            show(records)

        elif choice == "3":
            summary(records)

        elif choice == "4":
            show(records)
            try:
                idx = int(input("要删第几笔："))
                remove(records, idx)
            except ValueError:
                print("请输入数字")

        elif choice == "0":
            print("再见")
            break

        else:
            print("没有这个选项")

if __name__ == "__main__":
    main()
```

## 十、完整跑一遍

```
=== 记账本 ===
1. 记一笔  2. 查看  3. 分类统计  4. 删除  0. 退出
请选择：1
类别（吃饭/交通/购物）：吃饭
金额：25.5
备注（可空）：午饭
已记：吃饭 25.5 元

请选择：2
序号  日期        类别          金额  备注
1     2026-12-05  吃饭         25.50  午饭

共 1 笔，合计 25.50 元
```

**关掉程序，再开一次，记录还在。**

## 十一、这一课用到了什么

| 用到的 | 来自 |
|---|---|
| 变量、字典、列表 | 第 2、5 课 |
| `while` 循环、`if` 判断 | 第 3 课 |
| 函数、参数、返回值 | 第 4 课 |
| 文件读写、`try/except` | 第 6 课 |
| `if __name__ == "__main__"` | 第 8 课 |
| JSON、格式化输出 | 第 6 课 |

**没有一行新东西——只是把它们拼起来了。**

::: tip 这就是"会写程序"
不是背了多少语法，而是**遇到需求时，知道该用哪些零件、怎么拼。**
:::

## 十二、怎么继续加功能

| 想法 | 需要学的 |
|---|---|
| 按月份筛选 | 日期处理、列表推导 |
| 导出成 Excel | `pandas` 或 `openpyxl` |
| 用命令行参数（`-a 25.5 -c 吃饭`） | `argparse` |
| 变成带界面的程序 | `tkinter` 或 Web |
| 多用户 | 数据库 |

**每加一个，就是一次真实的进步。**

## 十三、课后练习

1. 给 `show()` 加"按金额排序"的选项
2. 加一个"本月统计"
3. 把记录按类别分别存到不同文件
4. 把整个程序拆成 `storage.py` + `logic.py` + `main.py` 三个模块

## 你毕业了

**走完这九课，你已经能独立写程序了。**

接下来方向任选：

- [爬虫入门](157-python-crawler.html)
- [数据处理 pandas](158-python-data.html)
- [后端入门](76-backend.html)
- 或者回去看 [路线图](py00-track.html) 复习

