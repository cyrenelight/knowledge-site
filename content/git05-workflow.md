# 第 5 课：团队协作流程

> 一个人用 Git 是备份，**一群人用 Git 是工程。**

## 这一课在整条路的哪里

```
第4课 远程仓库
第5课 团队协作 ← 终点
```

## 一、最常见的工作流：GitHub Flow

```
1. 从 main 开分支
2. 改代码、提交
3. 推上去、开 Pull Request
4. 别人 review
5. 合并到 main
6. 删掉分支
```

**分支活不过几天。**

## 二、Pull Request 是什么

**PR = "我改好了，请把我的分支合并进主干"。**

```
① 推分支到 GitHub
② 网页上点 "Compare & pull request"
③ 写清楚：改了什么、为什么改
④ 作者 review（提意见 / 要求改）
⑤ 改进 → 再 push（PR 自动更新）
⑥ 点 "Merge pull request"
```

### PR 描述模板

```markdown
## 改了什么
修复了搜索框输入中文时闪退

## 为什么
输入法组合期间触发了 input 事件，v-model 拿到空值

## 怎么测的
Chrome 120 + 微软拼音，输入"测试"不再闪退

## 关联 issue
Closes #42
```

**写上 `Closes #42`，合并后会自动关闭那个 issue。**

## 三、先同步再开发（每天第一件事）

```bash
git switch main
git pull                 # 拿到别人的改动
git switch -c feature-x  # 再开分支
```

::: danger 直接在新分支上改，会基于过时代码
最后合并时一堆冲突。

**每天开工先 pull。**
:::

## 四、提交规范

```
feat     新功能
fix      修 bug
docs     文档
style    格式（不影响功能）
refactor 重构
test     测试
chore    杂项
```

**格式**：`类型(范围): 说明`

```
feat(auth): 增加手机号登录
fix(cart): 修复数量为 0 时价格错误
docs(readme): 补充部署说明
```

## 五、代码评审（Code Review）

**评审看什么**：

| 关注点 | 说明 |
|---|---|
| 逻辑对不对 | 边界条件、异常 |
| 有没有安全问题 | 注入、权限 |
| 可读性 | 命名、结构 |
| 有没有重复 | 该抽函数 |
| 测试够不够 | 核心逻辑 |

**被评审的人**：

- 别把意见当人身攻击
- 不确定就问"为什么"
- 改完回复"已改"或"我保留意见，因为…"

## 六、保护主干

GitHub 上设置（Settings → Branches）：

```
☑ 禁止直接 push 到 main
☑ 合并前必须通过 CI
☑ 至少 1 人 review
☑ 合并后自动删除分支
```

**这是"主干永远能跑"的保障。**

## 七、合并冲突多怎么办

| 原因 | 做法 |
|---|---|
| 分支活太久 | 小步快跑，早合并 |
| 几个人改同一个文件 | 提前分工 |
| 格式差异（换行、缩进） | 统一格式化工具 |
| 大重构 | 提前打招呼，别人暂停改那块 |

**定期 `git pull` 是最有效的预防。**

## 八、用 AI 之前的检查清单

提交前跑一遍：

```
□ git status        确认没多提交别的文件
□ git diff          看一眼改动了什么
□ 没有 .env / 密钥
□ 没有调试用的 console.log
□ 没有注释掉的大段代码
□ 提交信息说得清
```

## 九、紧急修复（hotfix）

```
main 出了 bug，线上等着修
```

```bash
git switch main
git pull
git switch -c hotfix/pay-error
# 改代码
git commit -m "fix: 修复支付回调失败"
git push -u origin hotfix/pay-error
# 开 PR，快速评审，合并，重新部署
```

## 十、回滚线上版本

```bash
git revert 出问题的提交哈希
git push
```

**用 revert 不用 reset**——不会改写历史，别人不会乱。

## 十一、常见协作问题

| 问题 | 解决 |
|---|---|
| 推不上去 | 先 `git pull --rebase` |
| 别人改了我正在改的文件 | 沟通 + 分开提交 |
| 合并后主干坏了 | 立刻 revert，别在主干上"边修边发" |
| 不知道谁改的 | `git blame 文件` |

## 十二、课后练习

1. 在 GitHub 上给仓库建一个分支保护规则
2. 开一个 PR，自己 review 一遍再合并
3. 用 `git blame` 看某一行是谁写的
4. 模拟一次"合并后发现问题"，用 `git revert` 撤销

## 你毕业了

五课走完，你已经能：

```
建仓库 → 提交 → 看历史 → 回退 → 开分支 → 合并
→ 推送 → 开 PR → 协作 → 回滚
```

**接下来可以：**

- [Git 深入](113-git-deep.html)：rebase、stash、cherry-pick
- [分支模型与工作流](114-git-model.html)：Git Flow
- [Git Hooks 与 CI/CD](165-cicd.html)：提交前自动检查

