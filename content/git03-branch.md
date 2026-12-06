# 第 3 课：分支与合并

> 分支就是"平行世界"，**改坏了删掉就行。**

## 这一课在整条路的哪里

```
第2课 历史与回退
第3课 分支与合并 ← 你在这里
第4课 远程仓库
```

## 一、为什么需要分支

```
main：永远是能跑的版本
 ├── 做登录功能 → feature-login
 └── 修个 bug   → fix-typo
```

**每个功能一条分支，坏了不影响主干。**

## 二、分支的本质

**分支只是一个指向提交的指针。**

```
main    →  C1 ← C2 ← C3
                  ↑
feature        ← C4 ← C5
```

`git checkout -b feature` 就是"新建一个指针指向 C3"。

**所以创建分支几乎不花时间和空间。**

## 三、基本操作

```bash
git branch                  # 看所有分支（当前带 *）
git branch feature          # 新建分支
git checkout feature        # 切换
git checkout -b feature     # 新建并切换（最常用）

git switch feature          # 新写法（推荐）
git switch -c feature       # 新写法：新建并切换

git branch -d feature       # 删除已合并的分支
git branch -D feature       # 强制删除
```

::: tip checkout 有两个意思
老版本里 `git checkout` 既能切分支，又能还原文件。

**新版本拆成了 `switch`（切分支）和 `restore`（还原文件）。**
:::

## 四、一次完整的开发流程

```bash
# 1. 从 main 开新分支
git switch main
git pull
git switch -c feature-login

# 2. 改代码，提交
git add .
git commit -m "feat: 增加登录页"

# 3. 切回 main，合并
git switch main
git merge feature-login

# 4. 删掉分支
git branch -d feature-login
```

## 五、合并的两种情况

### ① 快进合并（fast-forward）

**main 在 feature 之后没有新提交** → 直接把 main 指针挪过去，一条直线。

```
之前：main ← C3 ← C4 ← C5 (feature)
之后：main ← C3 ← C4 ← C5
```

### ② 三方合并

**两边都有新提交** → Git 生成一个"合并提交"。

```
      C4 ← C5 (feature)
     /        \
C1 ← C2 ← C3 ← M (main)
```

## 六、冲突：两个人改了同一行

**合并时看到：**

```
<<<<<<< HEAD
这是 main 里的内容
=======
这是 feature 里的内容
>>>>>>> feature-login
```

**处理步骤**：

```bash
# 1. 打开文件，删掉 <<<< ==== >>>> 标记，保留你要的内容
# 2. 标记为已解决
git add 冲突文件

# 3. 完成合并
git commit
```

::: danger 别把标记提交上去
`<<<<<<<` 这些符号如果留在文件里，代码就跑不了了。

**提交前搜一遍。**
:::

### 冲突时的三个建议

| 建议 | 原因 |
|---|---|
| 先看两边都是什么 | 别一上来就删 |
| 不确定就问写另一边的人 | 可能他的改动有原因 |
| 冲突后跑一次测试 | 防止逻辑被合坏 |

## 七、合并 vs 变基

```bash
git merge feature      # 保留分叉，生成合并提交
git rebase main        # 把提交"接"到 main 后面，历史一条线
```

| | merge | rebase |
|---|---|---|
| 历史 | 有分叉 | 直线 |
| 安全 | 不改已有提交 | **改写哈希** |
| 适合 | 公共分支 | 自己的分支 |

::: danger 别对公共分支 rebase
别人基于它开发，你一 rebase，哈希全变，对方一 pull 就乱。

**自己的分支随便 rebase。**
:::

## 八、切分支时手上有改动怎么办

```bash
# 情况 1：改动还没提交
git stash
git switch other
git stash pop

# 情况 2：改动可以直接提交
git add .
git commit -m "wip"
```

## 九、查看分支关系

```bash
git log --oneline --graph --all      # 图形化看所有分支
git branch -v                        # 每个分支指向哪次提交
git branch --merged                  # 哪些分支已合并
```

## 十、常见错误

| 现象 | 原因 |
|---|---|
| 切分支失败 | 有未提交的改动（先 stash/commit） |
| 合并后代码不对 | 冲突没处理干净 |
| `branch -d` 报错 | 分支还没合并（用 `-D` 强删，慎用） |
| 分支丢了 | `git reflog` 找回 |

## 十一、课后练习

1. 建 `feature-a` 分支，改文件，提交
2. 切回 main，`git merge feature-a`（快进合并）
3. 新建两个分支分别改**同一个文件的同一行**，然后合并 → **制造冲突**
4. 手动解决冲突，提交
5. 用 `git log --graph --oneline --all` 看分叉

## 下一课

现在所有东西都在本地。**换台电脑就没了。**

[第 4 课：远程仓库与 GitHub →](git04-remote.html)

