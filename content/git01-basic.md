# 第 1 课：为什么需要版本管理

> 这一课结束时，**你会做出第一个提交。**

## 这一课在整条路的哪里

```
第1课 版本管理 ← 你在这里
第2课 历史与回退
第3课 分支
```

## 一、没有版本管理的痛

```
论文_初稿.docx
论文_修改版.docx
论文_最终版.docx
论文_真的最终版.docx
论文_老师看完版.docx
```

**问题**：

| 问题 | 后果 |
|---|---|
| 不知道哪版是最新 | 发错文件 |
| 改崩了想退回 | 找不回 |
| 想知道"这段是谁写的" | 查不到 |
| 两个人同时改 | 覆盖 |

## 二、Git 存的是什么

**Git 每次提交，存的是"项目这一刻的完整样子"（快照）。**

```
提交1：a.txt(b) b.txt(c)
提交2：a.txt(b2) b.txt(c) c.txt(d)   ← 完整快照
```

没变的文件不重复存，只指向同一个对象——**所以又快又省空间。**

::: tip 为什么分支很便宜
分支只是一个"指向某次提交的指针"。

**建一个分支 ≈ 写一个 41 字节的文件。**
:::

## 三、装 Git

官网 `git-scm.com` 下载，一路下一步。

验证：

```bash
git --version
```

**看到版本号就成了。**

### 配身份（只做一次）

```bash
git config --global user.name "张三"
git config --global user.email "zhangsan@example.com"
```

**这是每笔提交的作者信息。**

```bash
git config --list        # 看当前配置
```

## 四、建第一个仓库

```bash
mkdir git练习
cd git练习
git init
```

输出：

```
Initialized empty Git repository in .../.git/
```

**`git init` 会建一个隐藏的 `.git` 文件夹，所有历史都在里面。**

::: danger 别删 .git
删了它，这个文件夹就变回普通文件夹，**历史全没了。**

（反过来说，别人给你一个带 .git 的项目，删掉它就成了"干净快照"。）
:::

## 五、三个区域（核心概念）

```
工作区（你改的文件）
   ↓ git add
暂存区（准备提交的内容）
   ↓ git commit
版本库（历史记录）
   ↓ git push
远程仓库（GitHub）
```

| 区域 | 命令 | 比喻 |
|---|---|---|
| 工作区 | 直接改文件 | 桌上摊开的稿子 |
| 暂存区 | `git add` | 挑出来要装订的页 |
| 版本库 | `git commit` | 装订成册存档 |

::: tip 为什么要"暂存"这一步
**因为它让你挑选要提交哪些改动。**

改了两个功能，可以只提交其中一个。
:::

## 六、第一次提交

```bash
# 1. 建个文件
echo "你好" > a.txt

# 2. 看状态
git status
```

输出：

```
Untracked files:
    a.txt
```

**`Untracked` = Git 还没管这个文件。**

```bash
# 3. 加入暂存区
git add a.txt        # 或 git add .

# 4. 再查状态
git status
```

```
Changes to be committed:
    new file:   a.txt
```

```bash
# 5. 提交
git commit -m "第一次提交"
```

**完成，历史里有一条记录了。**

## 七、`git status` 是最常用的命令

| 输出 | 意思 |
|---|---|
| `Untracked` | 新文件，还没被跟踪 |
| `Changes not staged` | 改了但没 add |
| `Changes to be committed` | 已 add，等提交 |
| `nothing to commit` | 干净 |

**养成习惯：动手前、提交前都敲一次。**

## 八、一次完整的循环

```bash
# 改文件
echo "第二行" >> a.txt

git status           # 看改了啥
git add a.txt        # 加入暂存
git commit -m "增加第二行"   # 提交
git log --oneline    # 看历史
```

输出：

```
a1b2c3d 增加第二行
d4e5f6a 第一次提交
```

**每次提交都有一个哈希（`a1b2c3d`）。**

## 九、提交信息怎么写

```bash
❌ git commit -m "update"
❌ git commit -m "修改"
✅ git commit -m "feat: 增加搜索框"
✅ git commit -m "fix: 修复登录页输入框丢焦点"
```

**半年后你回头看 `git log`，会感谢现在的自己。**

## 十、常见错误

| 报错 | 原因 |
|---|---|
| `not a git repository` | 没在仓库里（先 `git init`） |
| `Please tell me who you are` | 没配 `user.name/email` |
| `nothing to commit` | 没改东西，或忘了 `git add` |
| `pathspec did not match` | 文件名写错 |

## 十一、课后练习

1. 建一个空文件夹，`git init`
2. 建 `README.md`，写一行内容，提交
3. 再改一次，提交，`git log --oneline` 看两条记录
4. 把 `git status` 的三种输出都制造一遍
5. 试着不 `add` 直接 `commit`，看报错

## 下一课

提交了两次，**怎么回到第一次的样子？**

[第 2 课：看懂历史与回退 →](git02-history.html)

