# 技术栈是什么

## 一句话

**技术栈 = 做一件事用到的整套技术组合。**

「栈」（stack）是**叠起来的一摞**——这些技术一层压一层，共同撑起一个产品。

```
就像开奶茶店的"技术栈"：
封口机 + 制冰机 + 收银系统 + 外卖平台 + 供货渠道
```

## 一个网站通常分四层

| 层 | 干什么 | 常见技术 | 出问题时 |
|---|---|---|---|
| **前端** | 你看到、点击的界面 | HTML / CSS / JS、Vue、React | 页面白屏、按钮没反应 |
| **后端** | 处理逻辑、提供接口 | Python、Node、Java、Go | 接口 500、登录失败 |
| **数据** | 存数据、查数据 | MySQL、PostgreSQL、Redis | 数据丢失、查询很慢 |
| **部署** | 怎么让外面访问到 | Nginx、Docker、云服务器 | 网站打不开、502 |

**四层合起来，就是这家产品的技术栈。**

## 常见的技术栈组合

| 名字 | 组成 | 特点 | 常见于 |
|---|---|---|---|
| **LAMP** | Linux + Apache + MySQL + PHP | 老牌标配 | 十年前的大部分网站 |
| **MERN** | MongoDB + Express + React + Node | 全 JS 一套 | 创业公司前端项目 |
| **JAMstack** | JavaScript + API + Markup | 静态页面 + 接口 | **知识站、博客** |
| **Django 栈** | Python + Django + PostgreSQL | 一体式后端 | 内部系统、数据类应用 |
| **Vue + Spring** | Vue + Java + MySQL | 前后端分离 | 国内公司常见 |
| **Go + Vue** | Go + Vue + MySQL | 性能好、部署轻 | 中小型服务 |

## 你自己的项目，技术栈是什么

### 拾页知识库

```
内容：   Markdown（自写解析器支持 ::: 提示块、表格、代码块）
生成：   Python（build_site.py 把 md 转成 327 个静态页面）
前端：   原生 HTML / CSS / JS（没用框架）
数据：   JSON（题库 data/*.js）
部署：   GitHub + 静态文件（双击 index.html 也能离线看）
AI：     Ollama（qwen2.5:7b）+ 自写检索脚本
练习：   自写播放器 + Vue 运行时 + Skulpt（网页里跑 Python）
```

### 本地小助手

```
界面：   原生 JS 页面（http.server 提供）
决策：   规则匹配优先（打开应用 / 搜索 / 计算），兜底交给模型
模型：   本地 Ollama
能力：   打开程序、开网站、浏览器搜索、聊天
```

## 别人问你时怎么说

::: tip
**模板：`前端 + 后端 + 数据 + 部署`，一句话说完。**

例：
> "前端是原生 JS，后端用 Python，数据存在 SQLite 和 JSON 文件里，部署在 GitHub Pages，AI 部分用本地 Ollama。"

**这句话完整、诚实、专业**，比说"我用了很厉害的技术"有用得多。
:::

## 怎么选技术栈

| 你在做什么 | 建议 |
|---|---|
| 个人博客 / 知识库 | Markdown + 静态生成（**你现在这套就很好**） |
| 要做后台管理 | Vue/React + 任意后端 + MySQL |
| 数据/爬虫/脚本 | Python + requests/pandas |
| 要部署给别人用 | 加一层 Nginx / Docker |
| 学习练手 | 哪个简单用哪个，别一上来就上微服务 |

::: warn
**几个常见误区：**
- **栈越新越好？** 不是。能跑、能维护、你会修才重要。
- **技术栈 = 水平？** 不是。用 LAMP 也能做百万用户的产品。
- **听说很多名词就必须都会？** 不是。你只需要**每层会用一样**就够起步了。
:::

## 一个页面的技术栈怎么看

按 F12 → Network 面板，能看到：

```
· 请求地址（后端在哪）
· 响应头里的 Server（Nginx / Apache）
· 有没有 __NEXT_DATA__ / vue 之类特征（前端框架）
```

**这就是"看别人的技术栈"最简单的方法。**

## 相关

- [计算机术语大全](28-glossary.html) —— 各个名词的意思
- [术语怎么读](ref07-pronounce.html) —— Nginx、Kubernetes 怎么念
- [HTML 与 CSS 入门](11-web-basic.html)
- [Vue 基础](12-vue.html)
- [网络基础](17-network.html)
- [PyCharm 解释器怎么选](ref06-pycharm-interpreter.html)
