# 下载：Clone、ZIP、Releases

> 「下载」在 GitHub 上有四种意思，**选错了会白忙一场。**

## 一、先看你要什么

| 你想要 | 该点哪 |
|---|---|
| **能直接用的软件/安装包** | **Releases** |
| **看代码、自己改** | Code → Download ZIP，或 git clone |
| **只是想读一读** | 直接在线看，不用下 |
| **参与开发** | git clone（后面还要 push） |

::: danger 最常见的误会
新手点 **Code → Download ZIP**，下下来发现"怎么用不了"——

**因为那是源代码，不是编译好的程序。**

要装软件，去找 **Releases**。
:::

## 二、Release：给普通用户准备的

在仓库页面右侧栏找 **Releases**（有的项目在 About 下面）。

点进最新版本，看 **Assets** 列表：

```
LumeSetup-1.1.6.exe        88.6 MB     ← Windows 安装包
source code (zip)                       ← 源码，别点
source code (tar.gz)                    ← 源码，别点
```

| 文件名特征 | 平台 |
|---|---|
| `.exe` / `.msi` | Windows |
| `.dmg` / `.pkg` | macOS |
| `.AppImage` / `.deb` | Linux |
| `.apk` | Android |
| `Source code` | 源码 |

::: tip 认准 "Latest" 标记
绿色小标签 `Latest` 表示最新稳定版。
:::

### 下载完验一下（重要）

很多 Release 会给出 **SHA-256**：

```powershell
Get-FileHash .\LumeSetup-1.1.6.exe -Algorithm SHA256
```

```bash
sha256sum LumeSetup-1.1.6.exe      # Linux / macOS
```

**两个哈希一致 = 文件完整没被改过。**

## 三、Download ZIP：看代码用

**Code** 按钮 → **Download ZIP**。

下下来解压就是一整个文件夹，**但没有 Git 历史**。

适合：临时读一读、不想装 Git。

缺点：以后想更新，得重新下一遍。

## 四、git clone：开发者用的

```bash
git clone https://github.com/用户名/仓库名.git
```

带完整历史，能切换分支、能 pull 更新。

**只下最近一次提交（体积小很多）**：

```bash
git clone --depth 1 https://github.com/用户名/仓库名.git
```

::: tip 大项目用 depth 1
有的仓库历史几个 GB，`--depth 1` 只拉最新一份，快十倍。
:::

## 五、国内下载慢 / 失败怎么办

GitHub 的 release 文件在国内经常断。三种办法：

### ① 镜像前缀（最简单）

在原始链接前面加一段：

```
https://gh-proxy.com/https://github.com/...
```

例：

```
原始：https://github.com/用户/仓库/releases/download/v1.0/app.exe
镜像：https://gh-proxy.com/https://github.com/用户/仓库/releases/download/v1.0/app.exe
```

同类站点还有 `ghfast.top`、`ghproxy.net`（可用性会变，多试几个）。

### ② git clone 走镜像

```bash
git clone https://gh-proxy.com/https://github.com/用户/仓库.git
```

### ③ 断点续传

下载断了别重下，用 curl 续传：

```bash
curl -L -C - -o app.exe https://...
```

## 六、下载时可能遇到的问题

| 现象 | 原因 | 怎么办 |
|---|---|---|
| `fatal: repository not found` | 地址错 / 私有仓库没权限 | 检查用户名和仓库名 |
| 下载到一半失败 | 网络断 | 用镜像或续传 |
| 解压后没有 `.git` | 下的是 ZIP 不是 clone | 正常，ZIP 本来就没有 |
| `Authentication failed` | 用了密码 | 改用 Token / SSH |
| 文件被拦杀软 | 未知来源 exe | 先验哈希，再决定 |

::: warn 关于 exe
从 GitHub 下 exe 要先看两件事：

① 项目有没有星标和活跃度
② 有没有 SHA-256 可以校验

**没有发布记录的陌生 exe，别双击。**
:::

## 七、想参与开发怎么下

```bash
# 1. 先 Fork（网页上点右上角 Fork）
# 2. 克隆你自己那份
git clone https://github.com/你的用户名/仓库名.git

# 3. 加原仓库为上游（方便同步更新）
git remote add upstream https://github.com/原作者/仓库名.git

# 4. 拉取原仓库最新代码
git fetch upstream
git merge upstream/main
```

## 下一步

下载会了，接下来是**提交与协作**：[分支与 Pull Request](32d-github-workflow.html)。

