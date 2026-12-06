# 周边：Actions、Pages、协议、Markdown

> GitHub 不只是代码仓库，它还有一整套"配套服务"。

## 一、Issues：问题与需求

**Issue = 一条待办 / 一个 bug / 一个需求。**

```
标题：搜索框在 Safari 下不显示
正文：步骤、期望结果、实际结果、截图、环境
标签：bug / enhancement / question
```

::: tip 提 Issue 的正确姿势
带上：**环境（系统/浏览器版本）、复现步骤、期望结果、实际结果**。

只说「不能用了」，别人没法帮你。
:::

## 二、Actions：自动化流水线

**提交代码后自动跑一系列任务。** 比如：

- 自动测试
- 自动打包
- 自动部署到服务器
- 自动发布 Release

配置文件放在 `.github/workflows/` 下，YAML 格式：

```yaml
name: build
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
```

**意思是**：每次 push → 起一台 Ubuntu → 装 Node → 装依赖 → 构建。

::: tip 免费额度
公开仓库基本免费用；私有仓库每月有免费分钟数。
:::

## 三、Pages：免费静态网站

**把你的仓库变成一个网站**，不用买服务器。

步骤：

1. 仓库 → **Settings** → 左侧 **Pages**
2. Source 选 `Deploy from a branch`
3. 分支选 `main`，目录选 `/ (root)`
4. Save

等 1~2 分钟，访问：

```
https://你的用户名.github.io/仓库名/
```

::: tip 这个学习网站也能这么发
纯 HTML/CSS/JS 的站点，整个文件夹推上去就能有网址。

**注意**：Pages 只能放静态文件，不能跑后端。
:::

## 四、Gist：临时分享代码

`gist.github.com` —— 不用建仓库，直接贴一段代码分享。

适合：贴报错、分享小脚本、记录命令。

**Gist 也能设置私密（不公开但可分享链接）。**

## 五、开源协议（License）

别人用你的代码，受什么约束？看协议。

| 协议 | 能商用吗 | 改了要开源吗 | 特点 |
|---|---|---|---|
| **MIT** | ✅ | ❌ | 最宽松，最常见 |
| **Apache 2.0** | ✅ | ❌ | 宽松 + 专利保护 |
| **BSD** | ✅ | ❌ | 类似 MIT |
| **GPL** | ✅ | ✅ **必须** | 强传染性 |
| **AGPL** | ✅ | ✅ 连网络服务也要 | 更严格 |
| **无协议** | ❌ | — | 默认保留所有权利，**不能随便用** |

::: warn 没有协议 ≠ 免费
「没有 License」在法律上意味着「保留所有权利」。

**想用别人的代码，先看有没有协议。**
:::

## 六、Markdown 速查

GitHub 上到处都用它。

```markdown
# 一级标题
## 二级标题

**加粗**  *斜体*  ~~删除线~~  `行内代码`

- 无序列表
- 第二项

1. 有序列表
2. 第二项

[链接文字](https://example.com)
![图片说明](image.png)

> 引用

| 表头 | 表头 |
|------|------|
| 内容 | 内容 |

- [ ] 未完成的待办
- [x] 已完成的待办
```

::: tip 待办清单
`- [ ]` 和 `- [x]` 会在 Issue 里变成**可勾选的复选框**，很适合做任务清单。
:::

## 七、仓库美化小技巧

| 技巧 | 做法 |
|---|---|
| 加徽章 | shields.io 生成状态徽章 |
| 加目录 | README 里写 `- [安装](#安装)` |
| 加截图 | 直接拖图片到 Issue/README 编辑框 |
| 加标签 | 仓库 Settings → Topics 填关键词 |
| 固定仓库 | 个人主页 → Customize → Pinned |

## 八、常见"衍生"玩法

| 玩法 | 说明 |
|---|---|
| **GitHub Profile README** | 建一个和你用户名同名的仓库，README 会显示在主页 |
| **GitHub Copilot** | AI 补全代码（付费） |
| **GitHub Codespaces** | 云端 VS Code，打开就能写 |
| **Dependabot** | 自动提醒依赖有安全更新 |
| **GitHub Sponsors** | 给开源作者打钱 |

## 九、账号安全清单

- [ ] 开了 2FA
- [ ] 恢复码离线保存
- [ ] 不用密码推代码（用 Token / SSH）
- [ ] 检查 Settings → Sessions，踢掉陌生设备
- [ ] 提交前确认没把 `.env`、密钥传上去

::: danger 提交了密码怎么办
**改密码 + 重新生成 Token**。

删掉文件没用——Git 历史里还留着，别人能翻出来。
:::

## 回到主线

GitHub 这一组到这就讲完了。接下来看看别的：[效率工具与技巧](37-tools.html)。

