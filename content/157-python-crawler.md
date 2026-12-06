# 爬虫入门

> 自动把网页上的信息收集下来。**先学规则，再学技术。**

::: tip 前置知识
先看 [Python 基础语法](155-python-basic.html)、[一次网页访问的完整过程](31-http.html)。
:::

## 一、先看 robots.txt

```
https://网站.com/robots.txt
```

它写明哪些路径不允许爬。

::: danger 爬虫的三条底线
① 遵守 `robots.txt`
② 别高频请求（加延时，别把人家服务器打挂）
③ **别爬个人隐私、付费内容、明确禁止的数据**
:::

## 二、最简单的：requests

```bash
pip install requests
```

```python
import requests

r = requests.get("https://example.com", timeout=10)
print(r.status_code)      # 200
print(r.text[:200])       # 前 200 个字符
```

### 带请求头（伪装成浏览器）

```python
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                  "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
}
r = requests.get(url, headers=headers, timeout=10)
```

::: warn 加 UA
不加的话，很多网站会直接拒绝（返回 403）。
:::

## 三、解析 HTML：BeautifulSoup

```bash
pip install beautifulsoup4 lxml
```

```python
from bs4 import BeautifulSoup

soup = BeautifulSoup(r.text, "lxml")

# 找元素
title = soup.find("h1").text
items = soup.find_all("a", class_="item")

for a in items:
    print(a.get("href"), a.text.strip())
```

| 方法 | 作用 |
|---|---|
| `find` | 找第一个 |
| `find_all` | 找所有 |
| `select` | CSS 选择器 |
| `.text` | 文本内容 |
| `.get("href")` | 属性 |

```python
# CSS 选择器（更灵活）
soup.select("div.card > h3")
soup.select("a[href^='https']")
```

## 四、找规律的技巧

```
1. 浏览器打开目标页
2. F12 → 检查元素
3. 看它的 class / id / 结构
4. 写选择器
5. 打印验证
```

::: tip 先在小范围试
**只抓一个元素，确认能拿到，再扩展。**

直接写一大段，出错了不知道错在哪。
:::

## 五、分页

```python
for page in range(1, 11):
    url = f"https://example.com/list?page={page}"
    r = requests.get(url, headers=headers)
    parse(r.text)
    time.sleep(1)          # 礼貌延时
```

## 六、保存数据

```python
import csv

with open("out.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["标题", "链接"])
    for item in data:
        w.writerow([item["title"], item["url"]])
```

## 七、常见问题

| 现象 | 原因 | 解决 |
|---|---|---|
| 403 | 没加 UA / 被拦 | 加 UA、换 IP |
| 拿到的是空壳 | 内容由 JS 渲染 | 用 Selenium/Playwright |
| 中文乱码 | 编码不对 | `r.encoding = r.apparent_encoding` |
| 数据少一半 | 分页没抓全 | 检查总页数 |
| 被限流 | 请求太快 | `time.sleep()` |

## 八、动态页面

**如果 HTML 里没有数据**，说明是 JS 渲染的。

三个办法：

| 方法 | 难度 |
|---|---|
| 找接口（F12 Network 里看 XHR） | 中，**最优** |
| Selenium / Playwright 模拟浏览器 | 中，慢 |
| 用官方 API | 低，如果有 |

```python
# 优先找接口：直接请求 JSON
r = requests.get("https://api.example.com/list?page=1")
data = r.json()
```

::: tip 八成情况下有接口
页面上的数据总得从某处来。

**F12 → Network → Fetch/XHR，找那个返回 JSON 的请求。**
:::

## 九、更进一步

| 库 | 用途 |
|---|---|
| Scrapy | 大型爬虫框架 |
| Playwright | 现代浏览器自动化 |
| aiohttp | 异步并发请求 |

## 十、一个完整例子

```python
import requests, time, csv
from bs4 import BeautifulSoup

headers = {"User-Agent": "Mozilla/5.0 ..."}
rows = []

for p in range(1, 4):
    r = requests.get(f"https://example.com/list?page={p}", headers=headers, timeout=10)
    soup = BeautifulSoup(r.text, "lxml")

    for a in soup.select("h2.title > a"):
        rows.append({"title": a.text.strip(), "url": a["href"]})

    time.sleep(1)

with open("result.csv", "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=["title", "url"])
    w.writeheader()
    w.writerows(rows)

print("共", len(rows), "条")
```

## 下一步

数据怎么分析：[数据处理 pandas](158-python-data.html)。

