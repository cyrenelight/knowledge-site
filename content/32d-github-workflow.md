# 分支与 Pull Request

> 一个人写代码也要用分支；多人协作更离不开 PR。

## 一、为什么要分支

```
main（主分支）—— 永远是能跑的版本
 ├── feature-login   做登录功能
 ├── fix-typo        修个错别字
 └── test-api        试试新接口
```

**每个功能一条分支，坏了不影响主干。**

::: tip 一句话理解
分支 = **给你的改动开一个平行世界**。

改好了合并回来，改砸了直接删掉。
:::

## 二、分支的基本操作

```bash
git branch                  # 看所有分支
git branch feature-login    # 新建分支
git checkout feature-login  # 切换过去
git checkout -b feature-x   # 新建并切换（一步到位）

git merge feature-login     # 在当前分支上合并 feature-login
git branch -d feature-login # 删除已合并的分支
```

## 三、一次完整的开发流程

```bash
# 1. 从最新的 main 开分支
git checkout main
git pull
git checkout -b feature-search

# 2. 写代码，随时提交
git add .
git commit -m "feat: 增加搜索框"

# 3. 推送分支到远程
git push -u origin feature-search

# 4. 在 GitHub 上开 Pull Request

# 5. 合并后，删掉本地分支
git checkout main
git pull
git branch -d feature-search
```

## 四、Pull Request 是什么

**PR = 「我改好了，请把我的分支合并进主分支」。**

完整流程：

```
① Fork 别人的仓库（或在自己仓库开分支）
② 改代码 → 提交 → push
③ 网页上点 "Compare & pull request"
④ 写清楚：改了什么、为什么改
⑤ 作者 review（提意见 / 要求修改）
⑥ 改进 → 再次 push（PR 会自动更新）
⑦ 点 "Merge pull request"
```

### PR 描述怎么写

```markdown
## 改了什么
修复了搜索框输入中文时闪退的问题

## 为什么
输入法组合期间触发了 input 事件，
导致 v-model 拿到空值

## 怎么测的
Chrome 120 + 微软拼音，输入「测试」不再闪退

## 关联 issue
Closes #42
```

::: tip `Closes #42`
写上这句，PR 合并后会自动关闭对应的 Issue。
:::

## 五、代码合并的三种方式

| 方式 | 结果 | 适合 |
|---|---|---|
| **Merge commit** | 保留所有提交 + 一个合并节点 | 团队协作，保留历史 |
| **Squash and merge** | 把多个提交压成一个 | 功能分支，历史干净 |
| **Rebase and merge** | 把提交接在主干后面 | 单线历史，无合并节点 |

新手用 **Squash** 最省心。

## 六、冲突（Conflict）怎么处理

**冲突 = 两个人改了同一行。**

```
<<<<<<< HEAD
你的改动
=======
别人的改动
>>>>>>> feature-x
```

处理：

1. 手动删掉 `<<<<`、`====`、`>>>>` 标记
2. 保留你想要的内容
3. `git add 文件` → `git commit`

::: warn 别慌
冲突不是错误，是 Git 在说「这里我拿不准，你来定」。

**逐处看完再决定保留哪个。**
:::

## 七、提交信息怎么写

```
<类型>: <简短说明>

类型：
feat     新功能
fix      修 bug
docs     文档
style    格式（不影响功能）
refactor 重构
test     测试
chore    杂项
```

例：

```
feat: 增加夜间模式
fix: 修复登录页输入框丢失焦点
docs: 补充安装说明
```

::: tip 为什么讲究格式
半年后你回头看 `git log`，**一眼能看出每次改了什么**。

乱写「update」「修改」这种，等于没写。
:::

## 八、协作时的几条规矩

| 规矩 | 原因 |
|---|---|
| 动手前先 `git pull` | 避免基于过时代码开发 |
| 一个 PR 只做一件事 | 太大没人愿意 review |
| 别直接推 main | 主干必须随时能跑 |
| 提交前跑一遍测试 | 别让别人替你发现错误 |
| 改完回头看 diff | 常能发现自己忘了删调试代码 |

## 九、撤销操作速查

```bash
git status                      看现在什么状态
git diff                        看改了什么还没提交
git restore 文件                 放弃某个文件的修改
git reset --soft HEAD~1         撤销上一次提交（保留改动）
git reset --hard HEAD~1         撤销上一次提交（丢弃改动，慎用）
git log --oneline               看提交历史
```

::: danger reset --hard
会**真的丢掉**未提交的改动。用之前想三秒。
:::

## 下一步

还有一堆周边知识：[Actions、Pages、协议、Markdown](32e-github-extra.html)。

