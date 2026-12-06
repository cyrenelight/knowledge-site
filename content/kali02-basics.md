# 第 3 篇：Kali 基本使用

> 装好之后最该熟悉的不是工具，是**这个系统怎么用**。

## 一、桌面与终端

| 位置 | 用途 |
|---|---|
| Applications 菜单 | 工具按分类列好了（01 信息收集、03 Web…） |
| **终端 `Ctrl+Alt+T`** | 你 90% 的时间在这 |
| 文件管理器 | 和 Windows 差不多 |
| 右侧工作区 | 可以开多个虚拟桌面 |

## 二、四个必须记住的命令

```bash
sudo apt update              # 刷新软件列表（装东西前必做）
sudo apt install 包名         # 装软件
ls / cd / cat                # 看、进、读
man 命令                      # 看手册（按 q 退出）
```

## 三、权限：为什么老要 sudo

```bash
whoami        # 我是谁 → kali
sudo 命令      # 临时用管理员权限
sudo -i       # 直接变成 root（危险，少用）
```

::: warn Kali 默认不用 root 登录
这是好事。**权限越高，手滑的破坏力越大。**

用 `sudo` 相当于"这一步我需要权限"，系统会给你一次机会想清楚。
:::

### 让 sudo 免密（可选）

```bash
echo "kali ALL=(ALL) NOPASSWD: ALL" | sudo tee /etc/sudoers.d/kali
sudo chmod 440 /etc/sudoers.d/kali
```

自己的虚拟机里方便；**真实服务器别这么干**。

## 四、换源（国内必做）

Kali 2026 用的是新格式：

```bash
# 看当前源
cat /etc/apt/sources.list.d/kali.sources

# 换成清华
sudo sed -i 's|http://http.kali.org/kali|https://mirrors.tuna.tsinghua.edu.cn/kali|' \
  /etc/apt/sources.list.d/kali.sources
sudo apt update
```

## 五、快照：虚拟机的后悔药

```powershell
# 宿主机 PowerShell
$vb = "C:\Program Files\Oracle\VirtualBox\VBoxManage.exe"

& $vb snapshot "Kali" take "装好工具" --description "装了默认工具集"
& $vb snapshot "Kali" list
& $vb snapshot "Kali" delete "装好工具"    # 合并回去
```

::: danger 合并快照不可逆
删掉快照 = 失去回到那个时刻的能力。
**合并前想清楚：现在这个状态，以后还需要回滚吗？**
:::

## 六、文件系统快速认路

| 路径 | 放什么 |
|---|---|
| `/etc` | 配置文件 |
| `/var/log` | 日志（排错先看这） |
| `/usr/bin` | 命令本体 |
| `/opt` | 第三方软件 |
| `/root` | root 的家目录 |
| `~` | 你自己的家目录（`/home/kali`） |
| `/tmp` | 临时文件，重启清空 |

## 七、常用小操作

```bash
# 看 IP
ip -br a

# 看谁在监听端口
ss -tlnp

# 看系统版本
cat /etc/os-release
uname -r

# 装个编辑器（默认有 nano/vim）
sudo apt install -y nano

# 清理下载缓存（装完工具省几个 G）
sudo apt clean
```

## 八、关机别直接点叉

虚拟机窗口右上角的 × 是**强制关机**，容易弄脏文件系统。

正确姿势：

```
虚拟机内：右上角菜单 → Log Out → Shut Down
```

或者命令行：`sudo shutdown -h now`

## 相关

- [第 2 篇：安装](kali01-install.html)
- [第 4 篇：信息收集](kali03-info.html)
- [Linux 第 3 课：常用命令](linux03-commands.html)
