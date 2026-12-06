# Linux 软件包管理

> 在 Linux 里装软件，不是"下载 exe 双击"，而是**从软件源里装**。

## 一、apt 是什么

Ubuntu/Debian 的包管理器。

```
软件源（服务器上的软件仓库）
      ↓ apt 下载并安装
你的电脑
```

| 命令 | 作用 |
|---|---|
| `apt update` | **更新软件清单**（不是升级软件！） |
| `apt upgrade` | 升级已装的软件 |
| `apt install 包名` | 安装 |
| `apt remove 包名` | 卸载 |
| `apt purge 包名` | 卸载 + 删配置 |
| `apt search 关键词` | 搜索 |
| `apt show 包名` | 看详情 |

::: warn update 和 upgrade 的区别
- `update`：去服务器**核对**有哪些新版本（改的是清单）
- `upgrade`：**真的升级**已装的软件

**装东西前先 update，不然可能装到旧版本。**
:::

## 二、完整的安装流程

```bash
sudo apt update              # 1. 更新清单
sudo apt install nginx       # 2. 安装
systemctl status nginx       # 3. 确认服务起来了
```

## 三、软件源在哪

```
/etc/apt/sources.list
/etc/apt/sources.list.d/*.sources
```

Ubuntu 24.04+ 用新格式（`.sources`）：

```
Types: deb
URIs: http://archive.ubuntu.com/ubuntu/
Suites: noble noble-updates
Components: main restricted universe multiverse
```

| 组件 | 内容 |
|---|---|
| `main` | 官方支持的自由软件 |
| `universe` | 社区维护 |
| `restricted` | 官方支持的专有驱动 |
| `multiverse` | 有版权限制的 |

## 四、换国内源（提速关键）

先备份：

```bash
sudo cp /etc/apt/sources.list.d/ubuntu.sources \
        /etc/apt/sources.list.d/ubuntu.sources.bak
```

把 `archive.ubuntu.com` 和 `security.ubuntu.com` 换成国内镜像：

```bash
sudo sed -i 's|http://archive.ubuntu.com|https://mirrors.tuna.tsinghua.edu.cn|g; \
             s|http://security.ubuntu.com|https://mirrors.tuna.tsinghua.edu.cn|g' \
        /etc/apt/sources.list.d/ubuntu.sources
sudo apt update
```

常用镜像：

| 镜像 | 地址 |
|---|---|
| 清华 | `mirrors.tuna.tsinghua.edu.cn` |
| 阿里云 | `mirrors.aliyun.com` |
| 中科大 | `mirrors.ustc.edu.cn` |

## 五、加第三方源（以 VS Code 为例）

```bash
# 1. 下载 GPG 公钥
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | \
  sudo gpg --dearmor > /etc/apt/keyrings/microsoft.gpg

# 2. 添加源
echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/microsoft.gpg] \
https://packages.microsoft.com/repos/code stable main" | \
  sudo tee /etc/apt/sources.list.d/vscode.list

# 3. 更新并安装
sudo apt update
sudo apt install code
```

::: tip 为什么需要 GPG 公钥
防止别人伪造软件源，塞给你一个"假的 VS Code"。

**不加签名的源，apt 会拒绝。**
:::

## 六、deb 包：本地安装

有 `.deb` 文件时：

```bash
sudo dpkg -i 包名.deb        # 安装
sudo apt install -f          # 修复依赖（关键！）
```

`dpkg` 不会自动装依赖，`apt install -f` 会补齐。

## 七、其他包管理方式

| 方式 | 例子 | 特点 |
|---|---|---|
| **apt** | `apt install nginx` | 系统级，传统 |
| **snap** | `snap install code` | 沙箱，自带依赖，启动慢 |
| **flatpak** | `flatpak install xxx` | 类似 snap |
| **源码编译** | `./configure && make` | 灵活但麻烦 |
| **AppImage** | 直接运行的单个文件 | 免安装 |

::: warn snap 在 WSL 里常失败
WSL 缺少某些内核特性，snap 经常起不来。

**WSL 里优先用 apt 版。**
:::

## 八、常用排查

| 报错 | 原因 | 解决 |
|---|---|---|
| `Could not get lock` | 另一个 apt 在跑 | 等它结束，或重启 |
| `Unable to locate package` | 清单没更新 / 名字错 | `apt update`，`apt search` |
| `unmet dependencies` | 依赖冲突 | `apt install -f` |
| `GPG error` | 密钥过期/缺失 | 重新导入公钥 |
| `Hash Sum mismatch` | 源不稳定 | 换源或重试 |

## 九、清理磁盘

```bash
sudo apt autoremove     删除不再需要的依赖
sudo apt clean          清空安装包缓存
```

装软件时下载的 `.deb` 都存在 `/var/cache/apt/archives/`，占空间。

## 十、apt 之外要知道的

```bash
dpkg -l                  列出所有已装包
dpkg -L 包名             看这个包装了哪些文件
apt list --installed     同上，更简洁
which 命令               这个命令来自哪里
```

## 下一步

数据怎么存、怎么查：[数据库进阶](48-db-advanced.html)。

