# 第 5 课：装软件

> Linux 里装软件**不是下载 exe 双击**，而是从"软件仓库"装。

## 这一课在整条路的哪里

```
第3课 常用命令
第4课 权限与用户
第5课 装软件 ← 你在这里
第6课 进程与服务
```

## 一、为什么不是"下载安装包"

Windows：浏览器下载 exe → 双击 → 下一步。

**Linux：告诉系统"我要装 xxx"，它自己从仓库下载并装好。**

| 好处 | 说明 |
|---|---|
| 自动处理依赖 | 不用一个个装 |
| 统一升级 | 一条命令全更新 |
| 来源可信 | 官方仓库有签名 |

**这套机制叫"包管理器"。**

## 二、apt：Ubuntu 用的

```bash
sudo apt update            # 更新"有哪些软件可装"的清单
sudo apt install nginx     # 安装
sudo apt remove nginx      # 卸载
sudo apt purge nginx       # 卸载 + 删配置
sudo apt search 关键词      # 搜
sudo apt show nginx        # 看详情
sudo apt upgrade           # 升级已装的
```

::: warn update 和 upgrade 不一样
- `apt update`：更新**清单**（不装任何东西）
- `apt upgrade`：**真的升级**已装的软件

**装东西前先 update，不然可能装到旧版本。**
:::

## 三、换国内源（很重要）

默认源在国外，下载慢。

```bash
# 先备份
sudo cp /etc/apt/sources.list.d/ubuntu.sources \
        /etc/apt/sources.list.d/ubuntu.sources.bak
```

把里面的 `archive.ubuntu.com` 换成清华源：

```bash
sudo sed -i 's|http://archive.ubuntu.com|https://mirrors.tuna.tsinghua.edu.cn|g' \
  /etc/apt/sources.list.d/ubuntu.sources

sudo apt update
```

**常用镜像**：

| 镜像 | 地址 |
|---|---|
| 清华 | mirrors.tuna.tsinghua.edu.cn |
| 阿里云 | mirrors.aliyun.com |
| 中科大 | mirrors.ustc.edu.cn |

## 四、装完怎么用

```bash
which nginx           # 看装到哪了
nginx -v              # 看版本
systemctl status nginx  # 看服务状态（下一课讲）
```

## 五、deb 包：离线安装

有时候只有一个 `.deb` 文件：

```bash
sudo dpkg -i 包名.deb     # 装
sudo apt install -f       # 补齐依赖（关键）
```

::: tip 为什么要 install -f
`dpkg` 只管装，不会自动装依赖。

**`apt install -f` 会自动补上缺的。**
:::

## 六、第三方源（以 VS Code 为例）

```bash
# 1. 导入公钥
wget -qO- https://packages.microsoft.com/keys/microsoft.asc | \
  sudo gpg --dearmor > /etc/apt/keyrings/microsoft.gpg

# 2. 加源
echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/microsoft.gpg] \
https://packages.microsoft.com/repos/code stable main" | \
  sudo tee /etc/apt/sources.list.d/vscode.list

# 3. 安装
sudo apt update
sudo apt install code
```

::: warn 公钥不能省
它防止别人伪造软件源给你装假软件。

**不加签名，apt 会拒绝。**
:::

## 七、snap 与 flatpak

| 方式 | 特点 |
|---|---|
| **apt** | 系统级，传统，启动快 |
| snap | 沙箱，自带依赖，启动慢 |
| flatpak | 类似 snap，桌面软件多 |
| AppImage | 单个文件，免安装 |

::: danger WSL 里 snap 常失败
WSL 缺某些内核特性，snap 经常起不来。

**WSL 里优先用 apt。**
:::

## 八、源码编译（了解）

```bash
./configure
make
sudo make install
```

**优点**：能定制。
**缺点**：慢、难卸载、要自己解决依赖。

**除非仓库里没有，否则别用。**

## 九、清理

```bash
sudo apt autoremove      # 删不再需要的依赖
sudo apt clean           # 清安装包缓存
```

装软件时下载的包都在 `/var/cache/apt/archives/`，**占空间**。

## 十、几个常用软件

```bash
sudo apt install vim           # 编辑器
sudo apt install git           # 版本管理
sudo apt install curl wget     # 下载工具
sudo apt install htop          # 进程管理
sudo apt install tree          # 树状目录
sudo apt install nginx         # web 服务器
sudo apt install mysql-server  # 数据库
sudo apt install docker.io     # 容器
```

## 十一、常见错误

| 报错 | 原因 | 解决 |
|---|---|---|
| `Unable to locate package` | 清单没更新 / 名字错 | `apt update`、`apt search` |
| `Could not get lock` | 另一个 apt 在跑 | 等它结束 |
| `unmet dependencies` | 依赖冲突 | `apt install -f` |
| `Permission denied` | 忘了 sudo | 加 `sudo` |
| `Hash Sum mismatch` | 源不稳定 | 换源或重试 |
| `GPG error` | 密钥过期 | 重新导入 |

## 十二、课后练习

1. 换清华源，`apt update` 看速度变化
2. 装 `tree`，用 `tree -L 2` 看你的家目录
3. 装 `htop`，看看和 `top` 的区别
4. 用 `apt show` 看某个包的详情
5. 卸载一个你装的包，再 `autoremove` 清干净

## 下一课

软件装了，**但它有没有在跑？**

[第 6 课：进程与服务 →](linux06-process.html)

