# Git 深入：rebase、stash、reflog

> 除了 add/commit/push，**还有几个能救命的东西。**

::: tip 前置知识
先看 [Git 入门](25-git.html)、[分支与 Pull Request](32d-github-workflow.html)。
:::

## 一、stash：临时存一下

**场景**：改了一半，要切分支修 bug。

```bash
git stash                存起来
git stash list           看存了哪些
git stash pop            取出来（并从栈里删掉）
git stash apply          取出来（保留栈）
git stash drop           删掉最近一个
```

::: tip 常用组合
```bash
git stash -u     连未跟踪的文件一起存
git stash show -p  看存了什么改动
```
:::

## 二、reflog：后悔药

**误删分支、reset 错了？reflog 能救回来。**

```bash
git reflog
```

输出：

```
a1b2c3d HEAD@{0}: reset: moving to HEAD~1
d4e5f6a HEAD@{1}: commit: 修复登录
```

**找到那个 commit 的哈希，然后：**

```bash
git reset --hard d4e5f6a
```

::: warn reflog 有时限
默认保留 30~90 天，过期就没了。

**而且它只在本地，别指望远程有。**
:::

## 三、rebase：变基

**把当前分支的提交，"接"到另一个分支后面。**

```bash
git checkout feature
git rebase main
```

效果：

```
之前：main ──A──B        feature ──C──D
之后：main ──A──B──C'──D'
```

**历史变成一条直线，更干净。**

### merge vs rebase

| | merge | rebase |
|---|---|---|
| 历史 | 有合并节点（分叉） | 一条直线 |
| 安全性 | 不动已有提交 | **改写提交哈希** |
| 适合 | 公共分支 | 自己的分支 |

::: danger 别对公共分支 rebase
已经推送、别人在用的分支，rebase 后哈希全变，别人一 pull 就冲突。

**"自己的分支随便 rebase，公共分支别动。"**
:::

## 四、cherry-pick：摘一个提交

**只把某个提交搬到当前分支。**

```bash
git cherry-pick a1b2c3d
```

**场景**：在 test 分支修了个 bug，想同步到 main。

## 五、reset 三种模式

```bash
git reset --soft HEAD~1    撤销提交，改动留在暂存区
git reset --mixed HEAD~1   撤销提交，改动留在工作区（默认）
git reset --hard HEAD~1    撤销提交，改动直接丢掉
```

| 模式 | 提交 | 暂存区 | 文件 |
|---|---|---|---|
| soft | 撤销 | 保留 | 保留 |
| mixed | 撤销 | 清空 | 保留 |
| hard | 撤销 | 清空 | **丢弃** |

::: danger hard 会丢代码
执行前先 `git status` 看清楚。

**不确定的时候先 `git stash` 存一份。**
:::

## 六、撤销已推送的提交

**别用 reset**（会影响别人），用 **revert**：

```bash
git revert a1b2c3d
```

它会**生成一个新提交**，内容是"撤销那个提交的改动"。

**历史保留，安全。**

## 七、commit --amend：改最后一次提交

```bash
git add 漏掉的文件
git commit --amend --no-edit    只加文件，不改说明
git commit --amend -m "新说明"   改提交信息
```

::: warn 已推送的别 amend
会改写哈希，导致远端和本地不一致。

**要用就 `git push --force-with-lease`（比 force 安全）。**
:::

## 八、查看差异

```bash
git diff                 工作区 vs 暂存区
git diff --staged        暂存区 vs 最后一次提交
git diff main..feature   两个分支的差异
git log --oneline --graph --all   图形化历史
```

## 九、常见"救火"场景

| 场景 | 命令 |
|---|---|
| 提交信息写错了 | `git commit --amend` |
| 提交到错的分支 | `git cherry-pick` 到对的分支 + reset |
| 误删分支 | `git reflog` 找回 |
| 改乱了想全丢 | `git checkout -- .` |
| 想暂存一半改动 | `git add -p` |

## 下一步

分支怎么组织：[分支模型与工作流](114-git-model.html)。

