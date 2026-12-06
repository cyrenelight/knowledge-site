# Git：为什么必须有版本管理

> 你肯定做过这种事：`论文_最终版.docx`、`论文_真的最终版.docx`……

## 一、没有版本管理的痛

| 场景 | 后果 |
|---|---|
| 改崩了想退回去 | 找不回上一版 |
| 两个人同时改 | 谁的覆盖谁的说不清 |
| 想知道"这行是谁改的" | 查不到 |
| 想同时试两种方案 | 只能复制文件夹 |
| 线上出问题要回滚 | 手忙脚乱 |

**Git 就是来解决这五件事的。**

## 二、Git 的核心：快照，不是差异

很多人以为 Git 存的是"每次改了什么"。

**其实 Git 存的是"每次提交时，整个项目的样子"**（快照）。

```
提交1：A(a) B(b)
提交2：A(a) B(b2) C(c)   ← 完整保存
```

没变的文件不重复存，只是指向同一个对象。**所以又快又省空间。**

::: tip 为什么分支这么便宜
因为"一个分支"只是一个指针，指向某个提交。

**创建分支 ≈ 写一个 41 字节的文件。**
:::

## 三、三个区域

```
工作区（你改的文件）
   ↓ git add
暂存区（准备提交的内容）
   ↓ git commit
版本库（历史记录）
   ↓ git push
远程仓库
```

| 区域 | 命令 | 说明 |
|---|---|---|
| 工作区 | 直接改文件 | 还没被 Git 记录 |
| 暂存区 | `git add` | 挑选要提交的改动 |
| 版本库 | `git commit` | 生成一个快照 |
| 远程 | `git push` | 同步给别人 |

::: warn 为什么要"暂存区"这个中间层
因为它让你**挑选**要提交哪些改动。

改了两个功能，可以只提交其中一个。
:::

## 四、四个对象

| 对象 | 存什么 |
|---|---|
| **blob** | 文件内容 |
| **tree** | 目录结构（哪些文件） |
| **commit** | 一次快照（指向 tree + 父提交 + 作者 + 说明） |
| **tag** | 给某个提交起的名字 |

`git log` 看到的那串 `a1b2c3d`，就是 commit 的哈希。

## 五、最小工作流

```bash
git init                     # 1. 建仓库
git add .                    # 2. 加入暂存区
git commit -m "第一次提交"    # 3. 提交
git remote add origin 地址    # 4. 关联远程
git push -u origin main      # 5. 推送
```

之后每天：

```bash
git status      # 看改了什么
git add .
git commit -m "说明"
git push
```

## 六、分支的本质

```
main    →  C1 ← C2 ← C3
                  ↑
feature        ← C4 ← C5
```

- `main` 只是"指向 C3 的指针"
- `git checkout -b feature` = 新建一个指针，指向 C3
- 在 feature 上提交，main 不动

**合并**（merge）就是把两条线接起来。

## 七、远程仓库

| 名字 | 含义 |
|---|---|
| `origin` | 你 clone 的那个仓库（默认名） |
| `upstream` | 上游（fork 时指原仓库） |

```bash
git remote -v                 # 看远程
git fetch                     # 拉取但不合并
git pull                      # 拉取并合并
git push                      # 推送
```

::: tip pull = fetch + merge
`git pull` 会可能产生合并提交。

想保持线性，用 `git pull --rebase`。
:::

## 八、提交信息为什么重要

```bash
# ❌ 半年后你自己也看不懂
git commit -m "update"
git commit -m "修改"

# ✅ 一眼知道改了什么
git commit -m "feat: 增加搜索框"
git commit -m "fix: 修复登录页输入框丢失焦点"
```

**规范写法见 [分支与 Pull Request](32d-github-workflow.html)。**

## 九、五个救命命令

| 场景 | 命令 |
|---|---|
| 改了想撤销 | `git restore 文件` |
| 想看差异 | `git diff` |
| 想暂存一半 | `git add -p` |
| 想撤销提交 | `git reset --soft HEAD~1` |
| 想找回丢失的 | `git reflog` |

## 十、新手常犯的错

| 错 | 说明 |
|---|---|
| 提交了 `node_modules` | 几万个文件，仓库炸了 |
| 提交了密码/密钥 | 历史里永久留存 |
| 从来不 pull | 一推就冲突 |
| 直接改 main | 主干随时可能坏 |
| 不敢提交 | 一天不提交，改崩了没救 |

::: danger .gitignore 要先写
```
node_modules/
dist/
.env
*.log
```

**先加这个，再 add。**
:::

## 延伸阅读

| 想深入 | 看这篇 |
|---|---|
| 分支、rebase、救火 | [Git 深入](113-git-deep.html) |
| 团队工作流 | [分支模型与工作流](114-git-model.html) |
| 提交与 PR | [分支与 Pull Request](32d-github-workflow.html) |
| 托管到网上 | [GitHub 入门](32-github.html) |

## 下一步

托管到 GitHub：[GitHub 入门](32-github.html)。

