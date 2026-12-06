# 第 2 课：看懂历史与回退

> Git 最大的价值，**是能回到任何一个时刻。**

## 这一课在整条路的哪里

```
第1课 版本管理
第2课 历史与回退 ← 你在这里
第3课 分支
```

## 一、看历史

```bash
git log                       # 详细
git log --oneline             # 一行一条（最常用）
git log --oneline --graph     # 带分支图
git log -3                    # 最近 3 条
git log --stat                # 带文件改动统计
```

输出：

```
a1b2c3d (HEAD -> main) 增加第二行
d4e5f6a 第一次提交
```

| 符号 | 意思 |
|---|---|
| `a1b2c3d` | 提交哈希（前 7 位就够用） |
| `HEAD -> main` | 当前在 main 分支的这个位置 |

## 二、看某个提交改了什么

```bash
git show a1b2c3d          # 这次提交的完整改动
git show a1b2c3d --stat   # 只看改了哪些文件
```

## 三、看"还没提交"的改动

```bash
git diff                  # 工作区 vs 暂存区
git diff --staged         # 暂存区 vs 最后一次提交
```

**这是提交前最该看的——确认自己没把调试代码提交上去。**

## 四、撤销的四种情况（按场景选）

### ① 改了文件，还没 add

```bash
git restore a.txt         # 丢弃工作区的修改
```

### ② 已经 add，还没 commit

```bash
git restore --staged a.txt    # 从暂存区撤出（改动还在）
```

### ③ 提交了，想撤销但保留改动

```bash
git reset --soft HEAD~1       # 撤销上一次提交，改动回到暂存区
git reset --mixed HEAD~1      # 撤销提交，改动回到工作区（默认）
```

### ④ 提交了，改动也不要了

```bash
git reset --hard HEAD~1       # 彻底撤销（危险）
```

::: danger --hard 会丢代码
先 `git status` 确认，不确定就 `git stash` 存一份。

**不过就算丢了，`git reflog` 通常能救回来（见下）。**
:::

## 五、已经推送到远程了怎么办

**别用 reset**，会和其他人冲突。用 **revert**：

```bash
git revert a1b2c3d
```

**它会生成一个新提交，内容是"撤销那次改动"。**

历史保留，安全。

## 六、`git reflog`：后悔药

```bash
git reflog
```

输出：

```
a1b2c3d HEAD@{0}: reset: moving to HEAD~1
d4e5f6a HEAD@{1}: commit: 增加第二行
```

**它记录了 HEAD 的每一次移动，包括你 reset 掉的。**

找回：

```bash
git reset --hard d4e5f6a
```

::: tip 什么时候用
误删分支、reset 错了、rebase 搞乱了——**第一时间 `git reflog`**。

**默认保留 30~90 天。**
:::

## 七、临时存一下：`git stash`

**场景**：改了一半，要切分支修 bug。

```bash
git stash              # 存起来
git stash list         # 看存了哪些
git stash pop          # 取出来并删除
git stash apply        # 取出来但保留
```

## 八、改最后一次提交

```bash
git add 漏掉的文件
git commit --amend --no-edit    # 补进上一次提交，不改说明
git commit --amend -m "新说明"   # 改说明
```

::: warn 已推送的别 amend
会改写哈希，导致和别人不一致。

**自己的分支随便，公共分支别动。**
:::

## 九、`.gitignore`：别提交不该提交的

新建 `.gitignore`：

```
node_modules/
dist/
.env
*.log
.DS_Store
__pycache__/
venv/
```

::: danger 密钥千万别提交
`.env`、`id_rsa`、`config.json` 里有密码/密钥。

**提交了就会被永久记录在历史里**，删文件也没用。
:::

## 十、如果已经提交了密钥

```bash
# 1. 立刻改密码 / 换密钥（最重要）
# 2. 从历史里移除（复杂，需要 filter-repo 或 BFG）
```

**第一件事永远是改密码，不是清理历史。**

## 十一、常见错误

| 现象 | 原因 |
|---|---|
| `git log` 看不到新提交 | 不在那个分支 |
| `reset` 后代码没了 | `--hard` 丢的，用 reflog 找回 |
| `restore` 报错 | 文件名写错 / 文件不在 |
| `amend` 后推不上去 | 哈希变了，要 `--force-with-lease` |

## 十二、课后练习

1. 连续提交三次，用 `git log --oneline` 看
2. 改一个文件，`git diff` 看看
3. 用 `git restore` 丢弃修改
4. 用 `git reset --soft HEAD~1` 撤销最近一次提交
5. **故意 `git reset --hard`，再用 `git reflog` 找回来**

::: tip 第 5 题一定要做
亲手"删掉再找回"，你才会真的不怕 Git。
:::

## 下一课

现在只有一条线。**想同时试两种方案怎么办？**

[第 3 课：分支与合并 →](git03-branch.html)

