# 自己造一个

> 我没亲手做出来的东西，我其实并没有理解。—— 理查德·费曼

这一页整理自 [codecrafters-io/build-your-own-x](https://github.com/codecrafters-io/build-your-own-x)（CC0，可自由使用）。
原仓库是英文的「教程索引」——**只有链接，没有代码**，点进去是别人写的分步教程。

我按「语言 + 难度」重新排了一遍，每条加了一句说明，方便你挑。

::: tip
**怎么用**：一个月挑一个，跟着敲，跑通，改坏，再修好。
不是读教程，是**写代码**。
:::

::: quick
- [⭐ 值得先学的 10 条](byox01.html) 只留真正能长本事的，附学习顺序
:::

## 先看这几条（最适合现在）

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [迷你 Redis](http://charlesleifer.com/blog/building-a-simple-redis-server-with-python/) | Python | ⭐⭐ | 200 行写个内存数据库，懂「存和取」怎么实现 |
| [TF-IDF 找关键词](https://stevenloria.com/tf-idf/) | Python | ⭐⭐ | 搜索引擎的核心算法，你那个问答系统就在用 |
| [RAG from scratch](https://github.com/langchain-ai/rag-from-scratch) | Python | ⭐⭐⭐ | 检索增强生成的原理，一步步手写 |
| [DBDB 数据库](http://aosabook.org/en/500L/dbdb-dog-bed-database.html) | Python | ⭐⭐⭐ | 一个能存盘的键值数据库，带 B 树 |
| [Write yourself a Git](https://wyag.thb.lt/) | Python | ⭐⭐⭐ | 手写 git 的 add/commit/log，彻底懂 git |
| [简易 Web 服务器](https://ruslanspivak.com/lsbaws-part1/) | Python | ⭐⭐ | 从 socket 开始写一个 HTTP 服务器 |

## 人工智能 / 大模型

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [LLMs from scratch](https://github.com/rasbt/LLMs-from-scratch) | Python | ⭐⭐⭐⭐ | 从零实现一个 GPT，最正统的「造 AI」入门 |
| [Reasoning Model from scratch](https://github.com/rasbt/reasoning-from-scratch) | Python | ⭐⭐⭐⭐⭐ | 实现推理模型（GRPO、蒸馏），进阶 |
| [Diffusion 图像生成](https://huggingface.co/learn/diffusion-course/en/unit1/3) | Python | ⭐⭐⭐⭐ | 扩散模型怎么从噪声里生成图 |
| [RAG 文档检索](https://github.com/langchain-ai/rag-from-scratch) | Python | ⭐⭐⭐ | 检索 + 生成的完整流程 |
| [写一个编程 Agent](https://github.com/decodingai-magazine/building-a-coding-agent-from-scratch-course) | Python | ⭐⭐⭐⭐ | 从零做一个会自己改代码的智能体 |
| [LLM 评测工具](https://machinelearningmastery.com/building-a-custom-llm-evaluation-harness-in-python-from-scratch/) | Python | ⭐⭐⭐ | 给模型打分：测试用例 + 裁判 |
| [神经网络 from scratch](https://victorzhou.com/blog/intro-to-neural-networks/) | Python | ⭐⭐ | 不用框架，纯 Python 写反向传播 |
| [Neural Networks: Zero to Hero](https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ) | Python | ⭐⭐⭐⭐ | Karpathy 的视频课，跟着写 micrograd |
| [slowtorch](https://github.com/xames3/slowtorch) | Python | ⭐⭐⭐⭐ | 纯 Python 实现一个 PyTorch |
| [手写深度学习框架](https://github.com/roiamiel1/Build-Deep-Learning-From-Scratch) | Python | ⭐⭐⭐⭐ | 34 个阶段造一个迷你框架 |

## 数据库 / 存储

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [迷你 Redis](http://charlesleifer.com/blog/building-a-simple-redis-server-with-python/) | Python | ⭐⭐ | 内存键值库，学协议和存储 |
| [DBDB](http://aosabook.org/en/500L/dbdb-dog-bed-database.html) | Python | ⭐⭐⭐ | 带 B 树索引的简易数据库 |
| [从零写 Redis](https://build-your-own.org/redis) | C++ | ⭐⭐⭐⭐ | 完整的 Redis 实现教学 |
| [B+ 树到 SQL（3000 行）](https://build-your-own.org/database/) | Go | ⭐⭐⭐⭐ | 从存储引擎写到 SQL 解析 |
| [Mini-LSM](https://skyzh.github.io/mini-lsm/) | Rust | ⭐⭐⭐⭐⭐ | 存储引擎（LSM 树） |
| [向量数据库 from scratch](https://skyzh.github.io/vector-db-from-scratch/) | Rust | ⭐⭐⭐⭐⭐ | 做 AI 检索用的向量库 |
| [简单数据库（C）](https://cstack.github.io/db_tutorial/) | C | ⭐⭐⭐⭐ | 最经典的数据库入门教程 |

## 搜索引擎 / 文本

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [TF-IDF 关键词](https://stevenloria.com/tf-idf/) | Python | ⭐⭐ | 判断哪些词最重要 |
| [向量空间索引](https://boyter.org/2010/08/build-vector-space-search-engine-python/) | Python | ⭐⭐⭐ | 用向量算相似度 |
| [正则引擎（回溯/NFA/DFA）](https://build-your-own.org/b2a/r0_intro) | Python | ⭐⭐⭐ | 正则表达式到底怎么匹配 |
| [模板引擎](http://alexmic.net/building-a-template-engine/) | Python | ⭐⭐ | `{{ 变量 }}` 是怎么被替换的 |
| [JSON 解析器](https://github.com/cheery/json-algorithm) | Python | ⭐⭐ | 手写一个 JSON 解析 |
| [拼写检查器](https://bernhardwenzel.com/articles/clojure-spellchecker/) | Clojure | ⭐⭐⭐ | 编辑距离的实战 |

## 系统 / 底层（硬核，C 为主）

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [写个 Shell](https://brennan.io/2015/01/16/write-a-shell-in-c/) | C | ⭐⭐⭐ | 理解 fork/exec/管道 |
| [写个文本编辑器](https://viewsourcecode.org/snaptoken/kilo/) | C | ⭐⭐⭐ | kilo 编辑器，1000 行 |
| [写个虚拟机](https://justinmeiners.github.io/lc3-vm/) | C | ⭐⭐⭐⭐ | LC-3 虚拟机，理解指令执行 |
| [Game Boy 模拟器](https://cturt.github.io/cinoop.html) | C | ⭐⭐⭐⭐⭐ | 模拟一台掌机 |
| [操作系统（1000 行）](https://operating-system-in-1000-lines.vercel.app/en/) | C | ⭐⭐⭐⭐⭐ | 最精简的 OS |
| [写个 OS（Rust）](https://os.phil-opp.com/) | Rust | ⭐⭐⭐⭐⭐ | 系列长文，很扎实 |
| [TCP/IP 协议栈](http://www.saminiir.com/lets-code-tcp-ip-stack-1-ethernet-arp/) | C | ⭐⭐⭐⭐⭐ | 从网卡驱动写到 TCP |
| [Linux 容器（500 行）](https://blog.lizzie.io/linux-containers-in-500-loc.html) | C | ⭐⭐⭐⭐ | Docker 的底层原理 |
| 用 Python 仿 Docker：[rubber-docker](https://github.com/Fewbytes/rubber-docker) | Python | ⭐⭐⭐ | 更好上手 |
| [写个 Git（C）](https://github.com/lotabout/write-a-C-interpreter) | C | ⭐⭐⭐⭐ | 解释器自举 |

## 语言 / 编译器

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [Crafting Interpreters](http://craftinginterpreters.com/a-tree-walk-interpreter.html) | Java/C | ⭐⭐⭐⭐ | 编译器领域最著名的书 |
| [Build Your Own Lisp](http://www.buildyourownlisp.com/) | C | ⭐⭐⭐ | 1000 行写个 Lisp |
| [Super Tiny Compiler](https://github.com/jamiebuilds/the-super-tiny-compiler) | JavaScript | ⭐⭐ | 200 行看懂编译器三段式 |
| [写个简单解释器](https://ruslanspivak.com/lsbasi-part1/) | Python | ⭐⭐⭐ | 分词 → 语法树 → 求值 |
| [用 Python 写 Python 解释器](http://aosabook.org/en/500L/a-python-interpreter-written-in-python.html) | Python | ⭐⭐⭐ | 500 Lines 系列 |
| [写个 WebAssembly 编译器](https://blog.scottlogic.com/2019/05/17/webassembly-compiler.html) | TypeScript | ⭐⭐⭐⭐ | 输出 wasm |

## 网络 / 服务端

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [简易 Web 服务器](https://ruslanspivak.com/lsbaws-part1/) | Python | ⭐⭐ | socket 到 HTTP |
| [Web 框架 from scratch](https://defn.io/2018/02/25/web-app-from-scratch-01/) | Python | ⭐⭐⭐ | 路由、中间件怎么写 |
| [WebSocket 服务器](http://blog.honeybadger.io/building-a-simple-websockets-server-from-scratch-in-ruby/) | Ruby | ⭐⭐⭐ | 握手 + 帧协议 |
| [DNS 服务器](https://github.com/EmilHernvall/dnsguide/blob/master/README.md) | Rust | ⭐⭐⭐ | 域名解析怎么工作 |
| [负载均衡器](https://kasvith.me/posts/lets-create-a-simple-lb-go/) | Go | ⭐⭐⭐ | 反向代理与轮询 |
| [BitTorrent 客户端](http://markuseliasson.se/article/bittorrent-in-python/) | Python | ⭐⭐⭐ | P2P 下载原理 |
| [Kafka 风格消息系统](https://github.com/buildthingsuseful/build-your-own-kafka) | Java | ⭐⭐⭐⭐ | 日志式消息队列 |

## 前端 / 浏览器

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [Build your own React](https://pomb.us/build-your-own-react/) | JavaScript | ⭐⭐⭐ | 虚拟 DOM + 调和 |
| [didact（迷你 React）](https://github.com/pomber/didact) | JavaScript | ⭐⭐⭐ | 分步实现 |
| [Build your own Redux](https://zapier.com/engineering/how-to-build-redux/) | JavaScript | ⭐⭐ | 状态管理不过如此 |
| [手写虚拟 DOM](https://medium.com/@deathmood/how-to-write-your-own-virtual-dom-ee74acc13060) | JavaScript | ⭐⭐⭐ | diff 算法 |
| [Browser Engineering](https://browser.engineering) | Python | ⭐⭐⭐⭐ | 浏览器是怎么渲染页面的 |
| [写个模块打包器（minipack）](https://github.com/ronami/minipack) | JavaScript | ⭐⭐⭐ | webpack 的核心逻辑 |

## 有趣但冷门

| 项目 | 语言 | 难度 | 一句话 |
|---|---|---|---|
| [区块链（Python）](https://hackernoon.com/learn-blockchains-by-building-one-117428612f46) | Python | ⭐⭐⭐ | 区块、哈希、共识 |
| [贪吃蛇 / Roguelike](http://rogueliketutorials.com/) | Python | ⭐⭐ | pygame 做游戏 |
| [视频播放器（1000 行）](http://dranger.com/ffmpeg/ffmpeg.html) | C | ⭐⭐⭐⭐ | 解码、音画同步 |
| [哈希表](https://github.com/jamesroutley/write-a-hash-table) | C | ⭐⭐ | 最基础的数据结构 |
| [命令行工具（cowsay 等）](https://flaviocopes.com/go-tutorial-cowsay/) | Go | ⭐⭐ | CLI 入门 |
| [写个 Telegram Bot](https://www.freecodecamp.org/news/how-to-create-a-telegram-bot-using-python/) | Python | ⭐⭐ | 机器人接入 |
| [写个 adblocker](https://levelup.gitconnected.com/building-your-own-adblocker-in-literally-10-minutes-1eec093b04cd) | JavaScript | ⭐⭐ | 拦截规则 |
| [NAND to Tetris](http://nand2tetris.org/) | 任意 | ⭐⭐⭐⭐⭐ | 从逻辑门造到计算机，最完整的一门课 |

## 挑哪一个

```
想懂「数据怎么存」      → 迷你 Redis（Python，2 个周末）
想懂「搜索怎么排」      → TF-IDF（Python，1 个周末）
想懂「AI 怎么跑」       → LLMs from scratch（Python，1~2 个月）
想懂「Git 怎么工作」    → Write yourself a Git（Python，1 个月）
想懂「程序怎么执行」    → 虚拟机 / 解释器（Python 或 C）
想挑战自己的下限        → NAND to Tetris（半年）
```

::: warn
**几条提醒**：
- 大部分教程是**英文**，遇到看不懂的直接翻译，代码能跑就行
- 每条都不是「读一遍」，是「跟着写一遍」，通常 5～20 小时
- 别一次开三个，**一个月一个**就够了
- 卡住了就来问我，我可以陪你逐行看代码
:::
