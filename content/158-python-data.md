# 数据处理：pandas

> 几千行 Excel，**用 Python 处理比手点快一百倍。**

## 一、先搞清 pandas 是什么

它是"**能装进内存的表格 + 能编程操作**"。

| Excel | pandas |
|---|---|
| 工作簿 | `DataFrame` |
| 一行 | `Series`（一行或一列） |
| 筛选 | `df[条件]` |
| 透视表 | `groupby` |
| VLOOKUP | `merge` |

**会 Excel，就理解了一半。**

## 二、装

```bash
pip install pandas openpyxl
```

## 三、读数据

```python
import pandas as pd

df = pd.read_excel("成绩.xlsx")
df = pd.read_csv("data.csv", encoding="utf-8")
df = pd.read_csv("data.csv", encoding="gbk")     # 中文 CSV
```

::: warn encoding 一定要试
Windows 导出的 CSV 常是 GBK。

**报 `UnicodeDecodeError` 就换编码试。**
:::

## 四、先"看"再"改"

```python
df.head()        # 前 5 行
df.tail(3)       # 后 3 行
df.shape         # (行数, 列数)
df.columns       # 列名
df.dtypes        # 每列类型
df.info()        # 概况 + 缺失情况
df.describe()    # 数值列的统计（均值/最值/分位）
```

**不了解数据就动手，是最容易出错的地方。**

## 五、选数据

```python
df["name"]                  # 一列
df[["name", "score"]]       # 多列

df[df["score"] > 80]        # 按条件筛行
df[(df["score"] > 80) & (df["class"] == "一班")]

df.loc[0:4, ["name"]]       # 按标签
df.iloc[0:5, 0:2]           # 按位置
```

::: danger 用 & 不用 and
```python
df[(a > 1) and (b < 2)]    # ❌ 报错
df[(a > 1) & (b < 2)]      # ✅ 每个条件加括号
```
:::

## 六、改数据

```python
df["pass"] = df["score"] >= 60          # 新增列
df["name"] = df["name"].str.strip()     # 字符串处理
df["score"] = df["score"].fillna(0)     # 填空值

df.rename(columns={"old": "new"}, inplace=True)
df.drop(columns=["无用列"], inplace=True)
df.drop_duplicates(inplace=True)
```

::: warn 改了没生效
两种原因：`inplace=True` 忘了，或者没写 `df = df.xxx()`。

**选一种方式，别混用。**
:::

## 七、分组统计（最像透视表）

```python
df.groupby("class")["score"].mean()

df.groupby("class")["score"].agg(["mean", "max", "count"])

df.groupby("class").agg(
    人数=("name", "count"),
    平均分=("score", "mean")
).round(1)
```

**这就是 Excel 的"数据透视表"。**

## 八、合并表（相当于 VLOOKUP / JOIN）

```python
pd.merge(students, scores, on="id", how="left")
pd.concat([df1, df2])          # 上下拼
```

## 九、清洗的常规顺序

```
1. 列名去空格
2. 删全空行
3. 类型转换（文字型数字 → 数字）
4. 去重
5. 处理缺失值
6. 统一格式（日期、单位）
```

```python
df.columns = df.columns.str.strip()
df = df.dropna(how="all")
df["score"] = pd.to_numeric(df["score"], errors="coerce")
df = df.drop_duplicates()
```

## 十、保存

```python
df.to_excel("result.xlsx", index=False)
df.to_csv("result.csv", index=False, encoding="utf-8-sig")
```

::: tip utf-8-sig
Excel 打开 CSV 时，`utf-8` 会中文乱码。

**用 `utf-8-sig`（带 BOM）就没问题。**
:::

## 十一、一个完整例子

**需求**：把成绩表按班级统计，输出 Excel。

```python
import pandas as pd

df = pd.read_excel("成绩.xlsx")
df.columns = df.columns.str.strip()
df["score"] = pd.to_numeric(df["score"], errors="coerce")
df = df.dropna(subset=["score"])

result = df.groupby("class").agg(
    人数=("name", "count"),
    平均分=("score", "mean"),
    最高分=("score", "max"),
    及格人数=("score", lambda s: (s >= 60).sum())
).round(1).reset_index()

result.to_excel("统计结果.xlsx", index=False)
print(result)
```

**十几行，替代一下午。**

## 十二、什么时候别用 pandas

| 场景 | 更合适 |
|---|---|
| 几十行数据 | 直接用 Excel |
| 上亿行 | 数据库 / Spark |
| 要共享给人看 | 导出 Excel |
| 只是简单加减 | 纯 Python 就够 |

## 十三、常见报错

| 报错 | 原因 |
|---|---|
| `UnicodeDecodeError` | 编码不对，试 gbk |
| `KeyError` | 列名拼错/有空格 |
| `SettingWithCopyWarning` | 用 `.loc` 赋值 |
| 数字变成 NaN | 有非数字字符，用 `to_numeric(errors="coerce")` |

## 相关

- [Python 文件与异常](156-python-file.html)
- [Excel 进阶](60-excel.html)
- [Excel 数据清洗](180-excel-clean.html)

