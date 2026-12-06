# 分支模型与工作流

> 团队协作，**先说清楚"代码怎么流"。**

::: tip 前置知识
先看 [分支与 Pull Request](32d-github-workflow.html)。
:::

## 一、三种常见模型

| 模型 | 适合 | 复杂度 |
|---|---|---|
| **主干开发** | 小团队、持续集成 | 低 |
| **Git Flow** | 版本化发布（如客户端） | 高 |
| **GitHub Flow** | Web 项目、快速迭代 | 中 |

## 二、主干开发（最简单）

```
main ──●──●──●──●──●──
        ↑ 每次提交都是可发布的
```

**做法**：直接在小分支上改，改完立刻合并到 main。

**要求**：自动化测试要够（否则 main 容易坏）。

## 三、GitHub Flow（推荐）

```
1. 从 main 开分支
2. 改代码、提交
3. 推上去、开 PR
4. review + 自动化测试
5. 合并到 main
6. 自动部署
```

**分支活不过几天。**

## 四、Git Flow（重）

```
main        发布版本（只打 tag）
hotfix/*    紧急修复
release/*   发布准备
develop     开发主线
feature/*   功能
```

**适合有明确版本号的软件**（客户端、SDK）。

**Web 项目用它太重了。**

## 五、分支命名

```
feature/user-login        新功能
fix/login-crash           修 bug
hotfix/payment-error      紧急修复
refactor/api-layer        重构
docs/readme-update        文档
chore/upgrade-deps        杂项
```

**一眼看出这条分支干什么。**

## 六、提交信息规范

```
<类型>(<范围>): <说明>

类型：feat / fix / docs / style / refactor / test / chore
```

```
feat(auth): 增加手机号登录
fix(cart): 修复数量为 0 时价格计算错误
docs(readme): 补充部署说明
```

**好处**：能自动生成 CHANGELOG，也能按类型筛选。

## 七、PR 的大小

::: warn 一个 PR 改 50 个文件
没人愿意 review，而且出问题很难定位。

**目标是 400 行以内**，超过就拆。
:::

| 行数 | 评价 |
|---|---|
| < 200 | 很好 |
| 200~400 | 可以 |
| 400~800 | 偏大 |
| > 800 | 该拆了 |

## 八、保护主干

在 GitHub 上设置（Settings → Branches）：

```
☑ 禁止直接 push 到 main
☑ 合并前必须通过 CI
☑ 至少 1 人 review
☑ 合并后自动删除分支
```

**这是"主干永远能跑"的保障。**

## 九、发布节奏

| 方式 | 说明 |
|---|---|
| 持续部署 | 合并即上线（有完善测试） |
| 定期发布 | 每周/每两周一次 |
| 版本发布 | 打 tag + 发 Release |

**小团队建议：合并即部署，但要能一键回滚。**

## 十、一张决策图

```
你们是 Web 项目吗？
├─ 是 → GitHub Flow
└─ 否（客户端/SDK）
   └─ 需要维护多个版本吗？
      ├─ 是 → Git Flow
      └─ 否 → 主干开发 + tag
```

## 下一步

回到网络，把子网划分彻底搞懂：[子网划分详解](115-subnet.html)。

