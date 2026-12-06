# 第 2 篇：安装 Kali（VirtualBox 实录）

> 本篇记录的是**真实装一遍的过程**，包括踩过的两个坑。

## 一、先看配置要求

| 项 | 最低 | 建议 |
|---|---|---|
| 内存 | 2 GB | **8 GB** |
| CPU | 1 核 | 4 核 |
| 磁盘 | 20 GB | **60 GB**（动态分配） |
| 显卡 | 默认 | VBoxSVGA + 128 MB |

::: tip 磁盘放哪
**别放 C 盘**。装完工具集大概占 20 GB，放 D 盘更宽裕。
:::

## 二、下载镜像

官方地址：`https://www.kali.org/get-kali/`

选 **Installer Images**（不要 Live 版，Live 不能持久保存）。

国内建议用镜像站，速度快十倍：

```
https://mirrors.tuna.tsinghua.edu.cn/kali-images/current/
https://mirrors.bfsu.edu.cn/kali-images/current/
```

下载完**一定校验 SHA256**：

```bash
# Windows PowerShell
Get-FileHash kali-linux-2026.3-installer-amd64.iso -Algorithm SHA256
```

和同目录 `SHA256SUMS` 里的值对比，一致才用。

## 三、创建虚拟机（命令行最快）

```powershell
$vb = "C:\Program Files\Oracle\VirtualBox\VBoxManage.exe"

& $vb createvm --name "Kali" --ostype Debian_64 --register --basefolder "D:\VMs"
& $vb modifyvm "Kali" --memory 8192 --cpus 4 --vram 128 --graphicscontroller vboxsvga --nic1 nat
& $vb createmedium disk --filename "D:\VMs\Kali\Kali.vdi" --size 61440 --format VDI
& $vb storagectl "Kali" --name SATA --add sata --controller IntelAhci --portcount 4 --bootable on
& $vb storageattach "Kali" --storagectl SATA --port 0 --device 0 --type hdd --medium "D:\VMs\Kali\Kali.vdi"
& $vb storageattach "Kali" --storagectl SATA --port 1 --device 0 --type dvddrive --medium "D:\ISO\kali.iso"
```

图形界面也行：新建 → 类型选 **Linux / Debian (64-bit)** → 内存 8G → 磁盘 60G → 设置里挂 ISO。

## 四、装机时的选择

| 屏幕 | 选什么 | 为什么 |
|---|---|---|
| Language | **English** | 报错信息能和教程、搜索结果对上 |
| Location | China | 时区和源 |
| Keyboard | American English | 默认 |
| Hostname | kali | |
| Domain | **留空** | 学习环境不需要 |
| Username | `kali`（小写） | 不要用 root 登录 |
| 分区 | Guided - use entire disk → 单分区 | 简单够用 |
| 软件选择 | 默认（Kali default） | 全都要 |

## 五、装完立刻做四件事

```bash
# 1. 换国内源（不换的话装工具会很慢）
sudo tee /etc/apt/sources.list <<'EOF'
deb https://mirrors.tuna.tsinghua.edu.cn/kali kali-rolling main contrib non-free non-free-firmware
EOF
sudo apt update

# 2. 升级
sudo apt full-upgrade -y

# 3. 装增强工具（剪贴板、分辨率）
sudo apt install -y virtualbox-guest-x11   # 装不上就用增强功能光盘

# 4. 打快照（最重要的一步）
```

```powershell
& $vb snapshot "Kali" take "干净可用" --description "刚装完，未改配置"
```

::: danger 快照不是备份
快照是"能回滚到某个时刻"，不是"文件副本"。
**但玩坏了能 30 秒恢复，这已经救命了。**
:::

## 六、我踩过的两个坑

| 坑 | 现象 | 原因 | 解法 |
|---|---|---|---|
| 无人值守安装 | 内核 panic，`Unable to mount root fs` | VirtualBox 把 Kali 认成 Ubuntu，套错了模板 | 手动装，别用 unattended |
| 自定义分区 | 卡在 "Starting up the partitioner" | preseed 的 `expert_recipe` 写错，partman 静默等待 | 用 `atomic` 单分区 |

::: tip 卡住时怎么办
图形安装器不动了，按 **Ctrl+Alt+F2** 进控制台，`tail /var/log/syslog` 看它到底在干什么。

**很多时候不是卡死，是在装基础系统（10 分钟）。**
:::

## 相关

- [Kali 学习路线](kali00-track.html)
- [第 3 篇：基本使用](kali02-basics.html)
