# 第 4 课：远程仓库与 GitHub

> 本地仓库只是"自己家"，**远程是"云端的备份 + 协作平台"。**

## 这一课在整条路的哪里

```
第3课 分支
第4课 远程仓库 ← 你在这里
第5课 团队协作
```

## 一、先理解两个概念

| 概念 | 说明 |
|---|---|
| **远程仓库** | 放在服务器上的仓库（GitHub/Gitee/公司 GitLab） |
| **origin** | 默认的远程名字（约定，不是必须） |

**本地和远程是两份独立的仓库**，通过 push/pull 同步。

## 二、在 GitHub 建仓库

```
1. 登录 github.com
2. 右上角 + → New repository
3. 填名字（英文），选 Public/Private
4. ✅ 勾 Add a README（不然是空仓库）
5. Create
```

**建好后页面会给一个地址：**

```
https://github.com/用户名/仓库名.git
```

## 三、关联并推送

```bash
git remote add origin https://github.com/用户名/仓库名.git
git remote -v            # 确认关联成功
git branch -M main       # 确保主分支叫 main
git push -u origin main  # 第一次推送
```

**`-u` 是"记住这个默认关系"，之后直接 `git push` 就行。**

::: warn 第一次会要认证
不能用密码！要用 **Token**（Settings → Developer settings → Personal access tokens）或 **SSH 密钥**。

**报错 `Support for password authentication was removed` 就是这个。**
:::

## 四、四个日常命令

```bash
git push            # 推上去
git pull            # 拉下来（= fetch + merge）
git fetch           # 只拉，不合并
git remote -v       # 看关联
```

::: tip pull 和 fetch 的区别
- `fetch`：把远程的东西拿下来，但**不改你的工作区**
- `pull`：拿下来并**合并到当前分支**

**不确定远程有什么改动时，先 `fetch` 看看。**
:::

## 五、clone：把别人的仓库拿下来

```bash
git clone https://github.com/用户名/仓库名.git
```

**会下载完整历史，并自动关联 origin。**

```bash
git clone --depth 1 地址    # 只要最近一次提交（大项目省时间）
```

## 六、用 SSH 免密推送

```bash
# 1. 生成密钥
ssh-keygen -t ed25519 -C "你的邮箱"

# 2. 复制公钥
cat ~/.ssh/id_ed25519.pub

# 3. 贴到 GitHub：Settings → SSH and GPG keys → New SSH key

# 4. 测试
ssh -T git@github.com

# 5. 把远程地址改成 SSH
git remote set-url origin git@github.com:用户名/仓库名.git
```

**之后 push 就不用输密码了。**

## 七、提交信息的规范

```
<类型>: <说明>

feat     新功能
fix      修 bug
docs     文档
style    格式
refactor 重构
test     测试
chore    杂项
```

```
feat(search): 增加搜索历史
fix(login): 修复回车无法提交
```

## 八、`.gitignore` 必须写

新建 `.gitignore`：

```
node_modules/
dist/
.env
*.log
__pycache__/
venv/
.DS_Store
```

::: danger 提交了密钥怎么办
**第一件事：改密码 / 换密钥。**

删文件没用——历史里还留着，别人能翻出来。
:::

## 九、常见问题

| 问题 | 解决 |
|---|---|
| `rejected - non-fast-forward` | 远程有新提交，先 `git pull` |
| `Authentication failed` | 用 Token 或 SSH，别用密码 |
| `fatal: remote origin already exists` | `git remote set-url origin 新地址` |
| 推送后发现提交了不该提交的 | 改密码 + 清理历史 |
| 网速慢 | 换镜像或配代理 |

## 十、国内加速

```bash
# 用镜像克隆
git clone https://gh-proxy.com/https://github.com/用户名/仓库.git

# 或者配置代理（如果已有）
git config --global http.proxy http://127.0.0.1:7890
```

## 十一、课后练习

1. 建一个 GitHub 仓库，把本地项目推上去
2. 用 SSH 方式再推一次（改 remote 地址）
3. 在网页上改 README，然后 `git pull` 拉到本地
4. 再建一个本地仓库，`git clone` 下来看看
5. 故意提交一个 `node_modules/`，然后加 `.gitignore` 并清理

## 下一课

一个人用 Git 和一群人用 Git，**是两回事。**

[第 5 课：团队协作流程 →](git05-workflow.html)

