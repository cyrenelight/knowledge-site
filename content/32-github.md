# GitHub 入门：账号与第一个仓库

> 上一篇是速览，这一篇开始动手。**跟着做，20 分钟能有一个自己的仓库。**

## 一、注册账号

1. 打开 `github.com`，点右上角 **Sign up**
2. 填邮箱 → 密码 → 用户名
3. 用户名会成为你的主页地址：`github.com/你的用户名`

::: tip 用户名怎么取
用英文 + 数字，别用中文和特殊符号。

**以后简历上会写它**，建议用真实姓名拼音或长期用的昵称。
:::

4. 验证邮箱（注册后去邮箱点链接）
5. 建议顺手开 **两步验证（2FA）**：Settings → Password and authentication

::: warn 2FA 一定要存恢复码
开了 2FA，手机丢了没恢复码就进不去。**把恢复码打印或存到离线文件里。**
:::

## 二、界面长什么样

登录后你会看到：

```
┌──────────────────────────────────────────────┐
│ 搜索框        通知  加号  头像                 │
├──────────────────────────────────────────────┤
│ 左侧：你的仓库列表 / 关注的动态                 │
│ 中间：动态流（谁 star 了什么、谁提交了代码）     │
└──────────────────────────────────────────────┘
```

| 区域 | 用途 |
|---|---|
| **搜索框** | 找仓库、找代码、找人 |
| **+ 号** | 新建仓库 / 新建 gist / 导入仓库 |
| **头像** | 设置、你的主页、退出 |
| **Repositories 页** | 你所有的仓库 |

## 三、建第一个仓库

点右上角 **+** → **New repository**

| 字段 | 填什么 |
|---|---|
| Repository name | 英文名，比如 `my-first-repo` |
| Description | 一句话说明（可空） |
| Public / Private | **Public 免费且能被搜到；Private 只有你能看** |
| Add a README file | ✅ 勾上（省得仓库是空的） |
| Add .gitignore | 先选 None（以后再加） |
| Choose a license | 学习项目可以不选 |

点 **Create repository**。

::: tip 空仓库会卡住新手
不勾 README 的话，仓库是空的，`git clone` 下来什么都没有，会以为下载失败了。

**所以永远勾上 README。**
:::

## 四、仓库页面每一块是什么

```
仓库名 / 简介
├── Code        代码文件列表 ← 最常用
├── Issues      问题与讨论
├── Pull requests  合并请求
├── Actions     自动化任务
├── Projects    看板
├── Wiki        文档
└── Settings    设置（改名、删仓库、加协作者）
```

右侧栏：

| 模块 | 作用 |
|---|---|
| **About** | 简介、网址、标签 |
| **Releases** | 发布的版本（**下载安装包在这里**） |
| **Packages** | 发布的软件包 |
| **Languages** | 语言占比 |
| **Stars / Forks** | 收藏数 / 复制数 |

## 五、README 怎么写

README 是仓库的"门面"，别人第一眼就看它。

```markdown
# 项目名

一句话说明这是什么。

## 功能
- 功能一
- 功能二

## 安装
```bash
npm install
```

## 使用
```bash
npm run dev
```

## 截图
![截图](screenshot.png)

## 许可
MIT
```

::: tip 结构记住这五块
**是什么 → 怎么装 → 怎么跑 → 长什么样 → 许可**。
:::

## 六、把本地项目传上去（最快的方式）

```bash
cd 你的项目目录
git init
git add .
git commit -m "第一次提交"
git branch -M main
git remote add origin https://github.com/你的用户名/仓库名.git
git push -u origin main
```

第一次 push 会让你登录——**注意：不能用密码**，要用 Token 或 SSH（见第 3 篇）。

## 七、删仓库 / 改仓库

| 操作 | 路径 |
|---|---|
| 改名 | Settings → General → Repository name |
| 改可见性 | Settings → General → Danger Zone → Change visibility |
| 加协作者 | Settings → Collaborators |
| 删仓库 | Settings → 最下面 Danger Zone → Delete this repository |

::: danger 删仓库不可恢复
要输入仓库全名确认。**删了连 Issues、Releases 一起没。**
:::

## 下一步

会建仓库了，接下来最实用的：**怎么在 GitHub 上找到你想要的东西**。

